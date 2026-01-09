"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger);

export default function Copy({
  children,
  animationOnScroll = true,
  delay = 0,
  blockColor = "#000",
  stagger = 0.15,
  duration = 0.75,
}) {
  const containerRef = useRef(null);
  const splitRef = useRef([]);
  const lines = useRef([]);
  const blocks = useRef([]);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      splitRef.current = [];
      lines.current = [];
      blocks.current = [];

      const elements = containerRef.current.hasAttribute("wrapper")
        ? Array.from(containerRef.current.children)
        : [containerRef.current];

      elements.forEach((element) => {
        const split = SplitText.create(element, {
          type: "lines",
          linesClass: "block-line",
        });

        splitRef.current.push(split);

        split.lines.forEach((line) => {
          const wrapper = document.createElement("div");
          wrapper.className = "block-line-wrapper";
          line.parentNode.insertBefore(wrapper, line);
          wrapper.appendChild(line);

          const block = document.createElement("div");
          block.className = "block-reveal";
          block.style.backgroundColor = blockColor;
          wrapper.appendChild(block);

          lines.current.push(line);
          blocks.current.push(block);
        });
      });

      gsap.set(lines.current, { opacity: 0 });
      gsap.set(blocks.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      const createAnimation = (block, line, i) =>
        gsap
          .timeline({ delay: delay + i * stagger })
          .to(block, { scaleX: 1, duration, ease: "power4.inOut" })
          .set(line, { opacity: 1 })
          .set(block, { transformOrigin: "right center" })
          .to(block, { scaleX: 0, duration, ease: "power4.inOut" });

      blocks.current.forEach((block, i) => {
        const tl = createAnimation(block, lines.current[i], i);
        tl.pause();

        if (animationOnScroll) {
          ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top 90%",
            once: true,
            onEnter: () => tl.play(),
          });
        } else {
          tl.play();
        }
      });

      return () => {
        splitRef.current.forEach((s) => s?.revert());

        containerRef.current
          ?.querySelectorAll(".block-line-wrapper")
          .forEach((wrapper) => {
            const line = wrapper.firstChild;
            if (line && wrapper.parentNode) {
              wrapper.parentNode.insertBefore(line, wrapper);
              wrapper.remove();
            }
          });
      };
    },
    {
      scope: containerRef,
      dependencies: [animationOnScroll, delay, blockColor, stagger, duration],
    }
  );

  return (
    <div ref={containerRef} wrapper="true">
      {children}
    </div>
  );
}
