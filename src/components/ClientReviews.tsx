"use client";
/* eslint-disable @next/next/no-img-element */

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export interface ClientReviewItem {
  id: string;
  company: string;
  reviewerTitle: string;
  category: string;
  specialties: string[];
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
    category: "E-commerce & Advertising",
    specialties: [
      "E-commerce Video Advertising",
      "Performance Creative",
      "AI-Assisted Video Production",
    ],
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
    category: "Film Production & Post-Production",
    specialties: [
      "Short Film Production",
      "Corporate Event Coverage",
      "Cinematography",
      "Video Editing & Color Grading",
    ],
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
    category: "Fashion & Brand Content",
    specialties: [
      "Fashion Videography",
      "Brand Content",
      "Social Media Video Editing",
    ],
    scopeLabel: "Role",
    scopeValue: "Videographer · Video Content Editor",
    logoUrl: "/client-logos/no-rules.jpg",
    logoStyle: "square",
    paragraphs: [
      "As a videographer and video content editor, he brings our brand to life through engaging visual content that reflects our identity and style.",
      "His ability to capture products, fashion, and brand experiences through compelling visuals shows a strong understanding of visual storytelling and creative direction. From filming to post-production, Macky consistently puts attention into the details that make our content stand out.",
      "We appreciate his creativity, adaptability, and dedication to producing quality content that helps strengthen our brand's presence across social media. His passion for visual storytelling makes him a valuable creative partner to No Rules.",
    ],
  },
];

export function ClientReviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-16 border-t border-line px-5 py-12 sm:px-6 sm:py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2.5 border-b border-line pb-4 sm:mb-10 sm:pb-6">
            <div>
              <p className="mb-1 text-[9px] uppercase tracking-[0.18em] text-smoke sm:text-xs">
                05 / Client Feedback • {String(CLIENT_REVIEWS.length).padStart(2, "0")} Partner Endorsements
              </p>
              <h2
                id="reviews-heading"
                className="font-display text-2xl leading-none sm:text-3xl md:text-4xl lg:text-5xl"
              >
                Client Reviews
              </h2>
            </div>

            <p className="max-w-xs text-[11px] leading-relaxed text-smoke sm:text-right sm:text-xs">
              Words from brands, production houses, and creative teams I collaborate with.
            </p>
          </div>
        </Reveal>

        {/* Horizontal swipeable compact deck on mobile/tablet; 3-column grid on desktop */}
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0">
          {CLIENT_REVIEWS.map((review, index) => (
            <Reveal
              key={review.id}
              delay={index * 70}
              className="w-[82vw] max-w-[320px] shrink-0 snap-start sm:w-[340px] lg:w-auto lg:max-w-none"
            >
              <article className="relative flex h-full flex-col justify-between overflow-hidden border border-white/12 bg-gradient-to-br from-white/[0.03] via-[#080808] to-[#050505] p-4 sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-white/[0.025] blur-3xl"
                />

                <div className="relative">
                  {/* Top Header: Logo + Brand + Short Category Pill */}
                  <div className="border-b border-line pb-3.5 sm:pb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex shrink-0 items-center justify-center overflow-hidden",
                          review.logoStyle === "landscape" &&
                            "h-10 w-[3.75rem] border border-white/15 bg-[#121212] sm:h-14 sm:w-20",
                          review.logoStyle === "square" &&
                            "h-10 w-10 border border-white/15 bg-black sm:h-14 sm:w-14",
                          review.logoStyle === "transparent" &&
                            "h-10 w-auto sm:h-14",
                        )}
                      >
                        <img
                          src={review.logoUrl}
                          alt={`${review.company} logo`}
                          loading="lazy"
                          className={cn(
                            review.logoStyle === "transparent"
                              ? "h-full w-auto max-w-[88px] object-contain sm:max-w-[100px]"
                              : "h-full w-full object-cover",
                          )}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="font-display truncate text-sm leading-tight text-bone sm:text-lg">
                          {review.company}
                        </p>
                        <p className="mt-0.5 truncate text-[9px] uppercase tracking-[0.12em] text-smoke sm:text-[10px]">
                          {review.reviewerTitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-2.5 sm:mt-3">
                      <span className="inline-block border border-white/20 bg-white/[0.04] px-2 py-0.5 text-[8.5px] font-medium uppercase tracking-[0.12em] text-bone/90 sm:px-2.5 sm:text-[10px]">
                        {review.category}
                      </span>
                    </div>
                  </div>

                  {/* Editorial Quote */}
                  <div className="mt-3.5 sm:mt-5">
                    <div
                      aria-hidden="true"
                      className="font-display mb-1 text-2xl leading-none text-white/20 sm:mb-1.5 sm:text-3xl"
                    >
                      &ldquo;
                    </div>

                    <blockquote className="space-y-2.5 text-[11.5px] leading-relaxed text-bone/90 sm:space-y-3 sm:text-[13.5px] sm:leading-[1.7]">
                      {review.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </blockquote>
                  </div>
                </div>

                {/* Specialties & Footer Attribution */}
                <div className="relative mt-4 space-y-3 sm:mt-6 sm:space-y-4">
                  <div className="flex flex-wrap gap-1 border-t border-white/10 pt-3 sm:gap-1.5 sm:pt-4">
                    {review.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="border border-white/10 bg-white/[0.02] px-1.5 py-0.5 text-[8.5px] tracking-[0.04em] text-smoke sm:px-2 sm:text-[9px]"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>

                  <footer className="flex flex-wrap items-end justify-between gap-2 border-t border-line pt-3 sm:pt-4">
                    <div>
                      <p className="font-display text-xs tracking-wide text-bone sm:text-sm">
                        &mdash; {review.reviewerTitle.split(" · ")[0]}
                      </p>
                      <p className="mt-0.5 text-[9px] uppercase tracking-[0.14em] text-smoke sm:text-[10px]">
                        {review.company}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[8px] uppercase tracking-[0.12em] text-muted sm:text-[8.5px]">
                        {review.scopeLabel}
                      </p>
                      <p className="mt-0.5 text-[10px] text-smoke sm:text-[10.5px]">
                        {review.scopeValue}
                      </p>
                    </div>
                  </footer>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-2 text-right text-[9px] uppercase tracking-[0.14em] text-muted lg:hidden">
          Swipe to read all {String(CLIENT_REVIEWS.length).padStart(2, "0")} reviews &rarr;
        </p>
      </div>
    </section>
  );
}
