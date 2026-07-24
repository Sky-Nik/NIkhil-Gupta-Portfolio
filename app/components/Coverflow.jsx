"use client";

import { useRef, useState } from "react";

const OFFSET_X = 58;
const ROTATE_DEG = 30;
const MAX_VISIBLE_OFFSET = 2;

export default function Coverflow({ items, getKey, renderItem, className }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const wheelLock = useRef(false);

  const go = (direction) => {
    setActiveIndex((current) =>
      Math.min(Math.max(current + direction, 0), items.length - 1),
    );
  };

  const onWheel = (event) => {
    const delta =
      Math.abs(event.deltaY) > Math.abs(event.deltaX)
        ? event.deltaY
        : event.deltaX;
    if (Math.abs(delta) < 12 || wheelLock.current) return;
    wheelLock.current = true;
    go(delta > 0 ? 1 : -1);
    setTimeout(() => {
      wheelLock.current = false;
    }, 500);
  };

  return (
    <div className={`coverflow${className ? ` ${className}` : ""}`}>
      <div className="coverflow-stage" onWheel={onWheel}>
        {items.map((item, index) => {
          const rawOffset = index - activeIndex;
          const offset = Math.max(
            Math.min(rawOffset, MAX_VISIBLE_OFFSET + 1),
            -(MAX_VISIBLE_OFFSET + 1),
          );
          const isActive = offset === 0;
          const hidden = Math.abs(offset) > MAX_VISIBLE_OFFSET;
          const style = {
            transform: `translate(-50%, -50%) translateX(${offset * OFFSET_X}%) scale(${isActive ? 1 : 0.78}) rotateY(${offset * -ROTATE_DEG}deg)`,
            zIndex: 10 - Math.abs(offset),
            opacity: hidden ? 0 : isActive ? 1 : 0.5,
            pointerEvents: hidden ? "none" : "auto",
          };
          return (
            <div
              className={`coverflow-item${isActive ? " active" : ""}`}
              style={style}
              key={getKey(item)}
              onClickCapture={(event) => {
                if (!isActive) {
                  event.preventDefault();
                  setActiveIndex(index);
                }
              }}
            >
              {renderItem(item, isActive)}
            </div>
          );
        })}
      </div>
      <div className="coverflow-nav">
        <button
          type="button"
          className="blog-nav-btn"
          aria-label="Previous"
          onClick={() => go(-1)}
          disabled={activeIndex === 0}
        >
          ←
        </button>
        <button
          type="button"
          className="blog-nav-btn"
          aria-label="Next"
          onClick={() => go(1)}
          disabled={activeIndex === items.length - 1}
        >
          →
        </button>
      </div>
    </div>
  );
}
