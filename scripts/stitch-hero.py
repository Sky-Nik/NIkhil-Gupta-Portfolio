"""Stitch the Higgsfield clips into the hero's two files.

  idle   = clipA (seated typing, silent, loops forever)
  intro  = clipB (stand up + wave) → clipT (talks, ElevenLabs voice) → clipD (walks back, sits)  — plays once

Usage: python scripts/stitch-hero.py   (reads gen/, writes public/hero/)
"""
import json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GEN, OUT = ROOT / "gen", ROOT / "public" / "hero"
VOICE = GEN / "voice" / "voice-final.mp3"

# (clip, trim_start_s, audio) — audio: "mute" | "keep" | "voice" (replace with the clean ElevenLabs take)
INTRO = [
    ("clipB", 0.0, "mute"),   # its built-in "Hi!" was the robotic voice
    ("clipT", 0.0, "voice"),
    ("clipD", 1.6, "mute"),   # skip its old "Welcome to my portfolio" line; keep the walk back to the desk
]
XF = 0.25  # cross-fade at each join; every clip starts/ends on the same standing pose
# Where the clean voice lines up with clipT's lips (envelope cross-correlation against clipT's own audio).
VOICE_DELAY = 0.37
NATIVE = "--native" in sys.argv  # keep clipT's own (Seedance) audio instead, for A/B listening


def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *map(str, a)], check=True)


def dur(p):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", str(p)],
                         capture_output=True, text=True, check=True).stdout
    return float(json.loads(out)["format"]["duration"])


def normalise(name, trim, audio):
    """Same size/fps/sample-rate for every piece so xfade/acrossfade can chain them."""
    src, out = GEN / f"{name}.mp4", GEN / f"_{name}.mp4"
    v = ["-ss", trim, "-i", src]
    if audio == "keep":
        ff(*v, "-map", "0:v", "-map", "0:a", "-vf", "scale=1280:720,fps=24", "-ar", 48000, "-ac", 2,
           "-c:v", "libx264", "-crf", 14, "-c:a", "aac", "-b:a", "192k", out)
    elif audio == "voice":
        delay = int(VOICE_DELAY * 1000)
        ff(*v, "-i", VOICE, "-map", "0:v", "-map", "1:a", "-vf", "scale=1280:720,fps=24",
           "-af", f"adelay={delay}|{delay},apad", "-ar", 48000, "-ac", 2, "-shortest",
           "-c:v", "libx264", "-crf", 14, "-c:a", "aac", "-b:a", "192k", out)
        print(f"{name}: voice placed at {delay} ms")
    else:
        ff(*v, "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-map", "0:v", "-map", "1:a",
           "-vf", "scale=1280:720,fps=24", "-shortest", "-c:v", "libx264", "-crf", 14, "-c:a", "aac", out)
    return out


def encode(src, name, audio=True):
    a = ["-c:a", "aac", "-b:a", "96k"] if audio else ["-an"]
    ff("-i", src, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", 24, "-preset", "slow", *a,
       "-movflags", "+faststart", OUT / f"{name}.mp4")
    a = ["-c:a", "libopus", "-b:a", "80k"] if audio else ["-an"]
    ff("-i", src, "-c:v", "libvpx-vp9", "-crf", 36, "-b:v", 0, *a, OUT / f"{name}.webm")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    parts = [normalise(n, t, "keep" if NATIVE and a == "voice" else a) for n, t, a in INTRO]
    lens = [dur(p) for p in parts]

    inp, vf, af, off = [], [], [], 0.0
    for p in parts:
        inp += ["-i", p]
    v, a = "[0:v]", "[0:a]"
    for i in range(1, len(parts)):
        off += lens[i - 1] - XF
        vf.append(f"{v}[{i}:v]xfade=transition=fade:duration={XF}:offset={off:.3f}[v{i}]")
        af.append(f"{a}[{i}:a]acrossfade=d={XF}[a{i}]")
        v, a = f"[v{i}]", f"[a{i}]"
    tmp = GEN / "_intro.mp4"
    ff(*inp, "-filter_complex", ";".join(vf + af), "-map", v, "-map", a,
       "-c:v", "libx264", "-crf", 14, "-c:a", "aac", "-b:a", "192k", tmp)
    if NATIVE:  # comparison copy only; the site keeps the clean-voice version
        ff("-i", tmp, "-c:v", "libx264", "-crf", 24, "-c:a", "aac", "-b:a", "128k", GEN / "intro-native-audio.mp4")
        return
    encode(tmp, "intro")
    encode(GEN / "clipA.mp4", "idle", audio=False)
    ff("-i", GEN / "seated.png", "-vf", "scale=1600:-2", "-quality", 82, OUT / "poster.webp")

    starts, t = [], 0.0
    for L in lens:
        starts.append(round(t, 2)); t += L - XF
    print("intro length", round(t + XF, 2), "s; clip starts", dict(zip([p[0] for p in INTRO], starts)))


if __name__ == "__main__":
    main()
