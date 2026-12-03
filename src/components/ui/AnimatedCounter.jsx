"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Animates a numeric counter from 0 to `target` when the element enters the viewport.
 * @param {string} target - e.g. "97,000+" or "65%"
 */
export default function AnimatedCounter({ target }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const numeric = parseInt(target.replace(/[^0-9]/g, ""), 10);
          let current = 0;
          const increment = numeric / 60;
          const timer = setInterval(() => {
            current += increment;
            if (current >= numeric) {
              setCount(numeric);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 20);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {target.includes("+") ? "+" : ""}
      {target.includes("%") ? "%" : ""}
    </span>
  );
}
