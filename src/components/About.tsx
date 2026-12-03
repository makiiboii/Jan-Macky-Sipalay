"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function About() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLDivElement>(null);
  const backdropText = useRef<HTMLDivElement>(null);
  const eyebrow = useRef<HTMLParagraphElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const stageEl = stage.current;
        if (!stageEl) return;

        gsap.set(eyebrow.current, { autoAlpha: 0, y: 18 });
        gsap.set(heading.current, { autoAlpha: 0, y: 24 });
        gsap.set(copy.current, { autoAlpha: 0, y: 24 });
        gsap.set(backdropText.current, { autoAlpha: 0.35, scale: 0.86 });

        const canPinSafely = () =>
          stageEl.scrollHeight <= window.innerHeight + 12;

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            pin: canPinSafely() ? stageEl : false,
            start: canPinSafely() ? "top top" : "top 78%",
            end: () =>
              canPinSafely()
                ? `+=${Math.round(window.innerHeight * 0.65)}`
                : "bottom 70%",
            scrub: 0.45,
            anticipatePin: canPinSafely() ? 1 : 0,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(
            backdropText.current,
            { scale: 0.86, autoAlpha: 0.35 },
            {
              scale: 1.18,
              autoAlpha: 0.95,
              duration: 0.7,
              ease: "power2.out",
            },
            0,
          )
          .fromTo(
            portrait.current,
            { xPercent: 14, scale: 1.14 },
            {
              xPercent: 0,
              scale: 1.05,
              duration: 0.65,
              ease: "power2.out",
            },
            0,
          )
          .to(
            eyebrow.current,
            { autoAlpha: 1, y: 0, duration: 0.24, ease: "power2.out" },
            0.18,
          )
          .to(
            heading.current,
            { autoAlpha: 1, y: 0, duration: 0.26, ease: "power2.out" },
            0.28,
          )
          .to(
            copy.current,
            { autoAlpha: 1, y: 0, duration: 0.34, ease: "power2.out" },
            0.38,
          );
      });

      mm.add("(max-width: 1023px)", () => {
        // Mobile: crisp one-shot reveal instead of continuous scroll-scrubbing for silky 60fps scroll
        gsap.set(backdropText.current, {
          autoAlpha: 0.85,
          scale: 1,
          clearProps: "scale,transform",
        });

        gsap.fromTo(
          [portrait.current, eyebrow.current, heading.current, copy.current],
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section.current,
              start: "top 86%",
              once: true,
            },
          },
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          [
            portrait.current,
            backdropText.current,
            eyebrow.current,
            heading.current,
            copy.current,
          ],
          { clearProps: "all", autoAlpha: 1 },
        );
      });

      ScrollTrigger.refresh();
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      id="about"
      className="about-cinematic scroll-mt-16 border-t border-line"
    >
      <div ref={stage} className="about-cinematic__stage">
        <div className="about-cinematic__grid">
          <div className="about-cinematic__visual">
            {/* Big typographic backdrop behind portrait */}
            <div
              ref={backdropText}
              className="about-cinematic__backdrop-text"
              aria-hidden="true"
            >
              <span className="about-cinematic__backdrop-line">CREATE</span>
              <span className="about-cinematic__backdrop-line about-cinematic__backdrop-line--mid">
                WITH
              </span>
              <span className="about-cinematic__backdrop-line">MACKY</span>
            </div>

            <div ref={portrait} className="about-cinematic__portrait">
              <div className="about-cinematic__portrait-glow" aria-hidden="true" />
              <div className="about-cinematic__portrait-frame">
                <Image
                  src={site.profileImage}
                  alt={`Portrait of ${site.name} holding a camera`}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 48vw, (min-width: 768px) 52vw, 88vw"
                  className="object-contain object-bottom md:drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
                />
              </div>
            </div>
          </div>

          <div className="about-cinematic__copy">
            <p ref={eyebrow} className="about-cinematic__eyebrow">
              06 / THE CREATIVE BEHIND THE WORK
            </p>
            <h2 ref={heading} className="font-display about-cinematic__title">
              About me
            </h2>
            <div ref={copy} className="about-cinematic__body">
              <p className="about-cinematic__lead">
                I&rsquo;m a visual creative driven by storytelling, movement, and
                detail.
              </p>
              {site.about.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="about-cinematic__disciplines">
                {site.disciplines.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
