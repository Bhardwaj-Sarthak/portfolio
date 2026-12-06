"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { introLines } from "@/data/portfolio";

type Connector = {
  width: number;
  height: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

export function HeroIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const introLineRef = useRef<HTMLSpanElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const [connector, setConnector] = useState<Connector | null>(null);
  const markerId = useId().replace(/:/g, "");

  useEffect(() => {
    let active = true;
    const section = sectionRef.current;
    const introLine = introLineRef.current;
    const photo = photoRef.current;

    if (!section || !introLine || !photo) return;

    const updateConnector = () => {
      if (!active) return;

      const sectionBox = section.getBoundingClientRect();
      const lineBox = introLine.getBoundingClientRect();
      const photoBox = photo.getBoundingClientRect();

      setConnector({
        width: sectionBox.width,
        height: sectionBox.height,
        x1: lineBox.right - sectionBox.left + 15,
        y1: lineBox.top - sectionBox.top + lineBox.height / 2,
        x2: photoBox.left - sectionBox.left + photoBox.width * 0.25,
        y2: photoBox.top - sectionBox.top + photoBox.height * 0.06,
      });
    };

    const observer = new ResizeObserver(updateConnector);
    observer.observe(section);
    observer.observe(introLine);
    observer.observe(photo);
    window.addEventListener("resize", updateConnector);
    document.fonts.ready.then(updateConnector);
    updateConnector();

    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener("resize", updateConnector);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_280px]"
    >
      {connector ? (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 hidden overflow-visible md:block"
          viewBox={`0 0 ${connector.width} ${connector.height}`}
          preserveAspectRatio="none"
        >
          <defs>
            <marker
              id={markerId}
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="5"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#b91c1c" />
            </marker>
          </defs>
          <line
            x1={connector.x1}
            y1={connector.y1}
            x2={connector.x2}
            y2={connector.y2}
            stroke="#b91c1c"
            strokeWidth="3"
            strokeDasharray="3 7"
            strokeLinecap="round"
            markerEnd={`url(#${markerId})`}
          />
        </svg>
      ) : null}

      <div className="space-y-4">
        {introLines.map((line, index) => (
          <p
            key={line}
            className="intro-script animate-fade-in-up text-3xl font-bold leading-snug sm:text-4xl"
            style={{ animationDelay: `${index * 180}ms` }}
          >
            {index === 1 ? (
              <span ref={introLineRef} className="relative z-10 inline-block">
                {line}
              </span>
            ) : (
              line
            )}
          </p>
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[280px]">
        <div
          ref={photoRef}
          className="relative aspect-square bg-red-700 p-[6px] shadow-lg"
          style={{
            clipPath:
              "polygon(25% 6%, 75% 6%, 96% 50%, 75% 94%, 25% 94%, 4% 50%)",
          }}
        >
          <div
            className="relative h-full w-full overflow-hidden bg-slate-200"
            style={{
              clipPath:
                "polygon(25% 6%, 75% 6%, 96% 50%, 75% 94%, 25% 94%, 4% 50%)",
            }}
          >
            <Image
              src="/profile.jpg"
              alt="Sarthak Bhardwaj"
              fill
              priority
              sizes="(max-width: 768px) 240px, 280px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
