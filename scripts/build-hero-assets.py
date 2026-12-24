"""Turn an intro video into a seamless looping hero clip.

Usage:  python scripts/build-hero-assets.py intro.mp4 --crop 800:1000:560:80 [--photo me.jpg]
Needs ffmpeg on PATH and numpy. Writes public/hero/hero.{mp4,webm}, public/portrait-bust.webp, public/og.jpg.
"""
import argparse, subprocess, tempfile, wave
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
SR, FADE, LEN = 48000, 0.5, 10.0


def ff(*args):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *map(str, args)], check=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--crop", required=True, help="w:h:x:y around the person, head to toe")
    ap.add_argument("--photo", help="optional photo for portrait-bust.webp")
    ap.add_argument("--still", type=float, default=2.0, help="timestamp for the portrait still")
    a = ap.parse_args()
    (PUB / "hero").mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp())
    vf = f"crop={a.crop},scale=768:-2,colorlevels=rimax=0.98:gimax=0.98:bimax=0.98,fps=30"

    # 1. Video: body = [FADE, LEN), last FADE seconds cross-fade into [0, FADE) -> loop point is invisible.
    ff("-t", LEN, "-i", a.video, "-filter_complex",
       f"[0:v]{vf},split[a][b];[a]trim={FADE}:{LEN},setpts=PTS-STARTPTS[body];"
       f"[b]trim=0:{FADE},setpts=PTS-STARTPTS[head];"
       f"[body][head]xfade=transition=fade:duration={FADE}:offset={LEN - 2 * FADE}[v]",
       "-map", "[v]", "-an", "-c:v", "libx264", "-crf", 12, tmp / "loop.mp4")

    # 2. Audio: same cross-fade, sample-accurate in numpy (acrossfade can drop audio).
    pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-t", str(LEN), "-i", a.video, "-vn", "-ac", "1",
                          "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, np.float32)
    x = np.pad(x, (0, max(0, int(LEN * SR) - len(x))))[: int(LEN * SR)]
    n = int(FADE * SR)
    out = x[n:].copy()
    ramp = np.linspace(0, 1, n, dtype=np.float32)
    out[-n:] = out[-n:] * (1 - ramp) + x[:n] * ramp
    with wave.open(str(tmp / "loop.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(out, -1, 1) * 32767).astype("<i2").tobytes())

    # 3. Export.
    ff("-i", tmp / "loop.mp4", "-i", tmp / "loop.wav", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", 24,
       "-preset", "slow", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", "-shortest", PUB / "hero" / "hero.mp4")
    ff("-i", tmp / "loop.mp4", "-i", tmp / "loop.wav", "-c:v", "libvpx-vp9", "-crf", 36, "-b:v", 0,
       "-c:a", "libopus", "-b:a", "80k", "-shortest", PUB / "hero" / "hero.webm")

    # 4. Stills.
    src = ["-i", a.photo] if a.photo else ["-ss", a.still, "-i", a.video, "-frames:v", 1]
    ff(*src, "-vf", "scale=480:600:force_original_aspect_ratio=increase,crop=480:600", PUB / "portrait-bust.webp")
    ff(*src, "-vf", "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630", PUB / "og.jpg")
    print("Done. Set HERO_VIDEO = true in src/lib/data.ts")


if __name__ == "__main__":
    main()
