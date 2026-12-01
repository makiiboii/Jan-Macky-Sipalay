"use client";
/* eslint-disable @next/next/no-img-element */

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export interface ClientReviewItem {
  id: string;
  company: string;
  reviewerTitle: string;
  category: string;
  scopeLabel: string;
  scopeValue: string;
  logoUrl: string;
  logoStyle: "transparent" | "landscape" | "square";
  paragraphs: string[];
}

export const CLIENT_REVIEWS: ClientReviewItem[] = [
  {
    id: "maison-cosmetics-marketing-team",
    company: "Maison Cosmetics",
    reviewerTitle: "Marketing Team",
    category: "Video Editing & Creative Production",
    scopeLabel: "Markets",
    scopeValue: "US & DACH Campaigns",
    logoUrl: "/client-logos/maison-cosmetics.webp",
    logoStyle: "transparent",
    paragraphs: [
      "Macky has been a valuable part of our creative production team at Maison Cosmetics. His ability to turn marketing concepts into engaging video advertisements has contributed greatly to our creative workflow.",
      "He consistently demonstrates strong editing skills, creativity, and attention to detail. We especially appreciate his ability to work across different campaign styles and markets, including the US and DACH, while maintaining our brand's visual identity.",
      "His knowledge of AI-assisted video production, combined with his traditional editing skills, allows him to bring fresh ideas to our advertising creatives. He's also very receptive to feedback, adaptable, and committed to delivering quality work.",
      "We're glad to have had the opportunity to work with Macky and appreciate the creativity and dedication he brings to every project.",
    ],
  },
  {
    id: "mrc-films-creative-director",
    company: "MRC Films",
    reviewerTitle: "Creative Director",
    category: "Cinematography, Editing & Color Grading",
    scopeLabel: "Role",
    scopeValue: "Cinematographer · Editor · Colorist",
    logoUrl: "/client-logos/mrc-films.jpg",
    logoStyle: "landscape",
    paragraphs: [
      "Macky Sipalay is a talented and dedicated creative professional who brings a strong visual perspective to every project he works on. As a cinematographer, editor, and colorist at MRC Films, he plays an important role in bringing stories to life through compelling visuals and thoughtful post-production.",
      "His understanding of camera work, composition, lighting, editing, and color grading allows him to deliver projects with a consistent visual identity and professional quality. What makes Macky stand out is his creativity, technical knowledge, and ability to translate ideas into visually engaging stories.",
      "He is passionate about his craft, detail-oriented, and always committed to improving the quality of his work. Having him as part of the MRC Films creative team is something we truly appreciate.",
    ],
  },
  {
    id: "no-rules-management-team",
    company: "NO RULES",
    reviewerTitle: "Management Team · Clothing Brand",
    category: "Clothing Brand · Video Production",
    scopeLabel: "Role",
    scopeValue: "Videographer · Video Content Editor",
    logoUrl: "/client-logos/no-rules.jpg",
    logoStyle: "square",
    paragraphs: [
      "Macky Sipalay has been a valuable creative contributor to No Rules. His work as a videographer and video content editor has helped us turn ideas into engaging, high-quality visual content that reflects our brand's identity.",
      "He has a strong eye for storytelling, composition, and detail, bringing creativity and purpose to every video he produces. From capturing footage to editing the final output, Macky demonstrates a good understanding of visual content and what makes videos engaging for an online audience.",
      "We appreciate his dedication, adaptability, and willingness to explore creative approaches to every project. His passion for video production and commitment to quality make him a great creative asset to work with.",
    ],
  },
];

export function ClientReviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-16 border-t border-line px-3.5 py-10 sm:px-6 sm:py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4 sm:mb-10 sm:pb-6">
            <div>
              <p className="mb-1 text-[9px] uppercase tracking-[0.18em] text-smoke sm:text-xs">
                05 / Client Feedback • {String(CLIENT_REVIEWS.length).padStart(2, "0")} Partner Endorsements
              </p>
              <h2
                id="reviews-heading"
                className="font-display text-xl leading-none sm:text-3xl md:text-4xl lg:text-5xl"
              >
                Client Reviews
              </h2>
            </div>

            <p className="max-w-xs text-[10px] leading-relaxed text-smoke sm:text-right sm:text-xs">
              Words from brands, production houses, and creative teams I collaborate with.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-3">
          {CLIENT_REVIEWS.map((review, index) => (
            <Reveal key={review.id} delay={index * 70}>
              <article className="relative flex h-full flex-col justify-between overflow-hidden border border-white/15 bg-gradient-to-br from-white/[0.035] via-[#090909] to-[#050505] p-5 sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-white/[0.025] blur-3xl"
                />

                <div className="relative">
                  {/* Top Header: Logo + Brand + Category Pill */}
                  <div className="border-b border-line pb-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={cn(
                          "flex shrink-0 items-center justify-center overflow-hidden",
                          review.logoStyle === "landscape" &&
                            "h-12 w-[4.5rem] border border-white/15 bg-[#121212] sm:h-14 sm:w-20",
                          review.logoStyle === "square" &&
                            "h-12 w-12 border border-white/15 bg-black sm:h-14 sm:w-14",
                          review.logoStyle === "transparent" &&
                            "h-12 w-auto sm:h-14",
                        )}
                      >
                        <img
                          src={review.logoUrl}
                          alt={`${review.company} logo`}
                          loading="lazy"
                          className={cn(
                            review.logoStyle === "transparent"
                              ? "h-full w-auto max-w-[100px] object-contain"
                              : "h-full w-full object-cover",
                          )}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="font-display truncate text-base leading-tight text-bone sm:text-lg">
                          {review.company}
                        </p>
                        <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-smoke">
                          {review.reviewerTitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3">
                      <span className="inline-block border border-white/15 bg-white/[0.03] px-2 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-smoke sm:text-[9.5px]">
                        {review.category}
                      </span>
                    </div>
                  </div>

                  {/* Editorial Quote */}
                  <div className="mt-4 sm:mt-5">
                    <div
                      aria-hidden="true"
                      className="font-display mb-1.5 text-3xl leading-none text-white/20"
                    >
                      &ldquo;
                    </div>

                    <blockquote className="space-y-3 text-xs leading-relaxed text-bone/90 sm:text-[13.5px] sm:leading-[1.7]">
                      {review.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </blockquote>
                  </div>
                </div>

                {/* Footer Attribution & Scope */}
                <footer className="relative mt-6 flex flex-wrap items-end justify-between gap-2 border-t border-line pt-4">
                  <div>
                    <p className="font-display text-sm tracking-wide text-bone">
                      &mdash; {review.reviewerTitle}
                    </p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-smoke">
                      {review.company}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[8.5px] uppercase tracking-[0.14em] text-muted">
                      {review.scopeLabel}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-smoke">
                      {review.scopeValue}
                    </p>
                  </div>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
