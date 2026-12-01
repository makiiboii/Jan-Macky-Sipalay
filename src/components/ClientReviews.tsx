"use client";
/* eslint-disable @next/next/no-img-element */

import { Reveal } from "./Reveal";

export interface ClientReviewItem {
  id: string;
  company: string;
  reviewerTitle: string;
  category: string;
  markets: string;
  logoUrl: string;
  paragraphs: string[];
}

export const CLIENT_REVIEWS: ClientReviewItem[] = [
  {
    id: "maison-cosmetics-marketing-team",
    company: "Maison Cosmetics",
    reviewerTitle: "Marketing Team",
    category: "Video Editing & Creative Production",
    markets: "US & DACH Campaigns",
    logoUrl: "/client-logos/maison-cosmetics.webp",
    paragraphs: [
      "Macky has been a valuable part of our creative production team at Maison Cosmetics. His ability to turn marketing concepts into engaging video advertisements has contributed greatly to our creative workflow.",
      "He consistently demonstrates strong editing skills, creativity, and attention to detail. We especially appreciate his ability to work across different campaign styles and markets, including the US and DACH, while maintaining our brand's visual identity.",
      "His knowledge of AI-assisted video production, combined with his traditional editing skills, allows him to bring fresh ideas to our advertising creatives. He's also very receptive to feedback, adaptable, and committed to delivering quality work.",
      "We're glad to have had the opportunity to work with Macky and appreciate the creativity and dedication he brings to every project.",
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
                05 / Client Feedback • Partner Endorsement
              </p>
              <h2
                id="reviews-heading"
                className="font-display text-xl leading-none sm:text-3xl md:text-4xl lg:text-5xl"
              >
                Client Review
              </h2>
            </div>

            <p className="max-w-xs text-[10px] leading-relaxed text-smoke sm:text-right sm:text-xs">
              Words from brands and marketing teams I collaborate with on creative production.
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {CLIENT_REVIEWS.map((review, index) => (
            <Reveal key={review.id} delay={index * 70}>
              <article className="relative overflow-hidden border border-white/15 bg-gradient-to-br from-white/[0.035] via-[#090909] to-[#050505]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-sky-300/[0.04] blur-3xl"
                />

                <div className="relative grid lg:grid-cols-12">
                  {/* Left: Brand Logo & Metadata */}
                  <div className="flex flex-col justify-between gap-6 border-b border-line p-5 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:p-10">
                    <div>
                      <span className="inline-block border border-white/15 bg-white/[0.03] px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-smoke sm:text-[10px]">
                        {review.category}
                      </span>

                      <div className="mt-6 flex items-center justify-start sm:mt-8">
                        <img
                          src={review.logoUrl}
                          alt={`${review.company} logo`}
                          loading="lazy"
                          className="h-20 w-auto max-w-[180px] object-contain sm:h-24"
                        />
                      </div>
                    </div>

                    <dl className="space-y-3 border-t border-line pt-5 text-xs">
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">
                          Company
                        </dt>
                        <dd className="text-right font-medium text-bone">
                          {review.company}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">
                          Reviewer
                        </dt>
                        <dd className="text-right font-medium text-bone">
                          {review.reviewerTitle}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">
                          Markets
                        </dt>
                        <dd className="text-right text-smoke">
                          {review.markets}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Right: Review Quote */}
                  <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-8 lg:p-10">
                    <div>
                      <div
                        aria-hidden="true"
                        className="font-display mb-3 text-4xl leading-none text-white/20 sm:mb-4 sm:text-5xl"
                      >
                        &ldquo;
                      </div>

                      <blockquote className="space-y-4 text-sm leading-relaxed text-bone/90 sm:text-base md:text-[17px] md:leading-[1.75]">
                        {review.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </blockquote>
                    </div>

                    <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 sm:mt-8">
                      <div>
                        <p className="font-display text-base tracking-wide text-bone sm:text-lg">
                          &mdash; {review.reviewerTitle}
                        </p>
                        <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-smoke">
                          {review.company}
                        </p>
                      </div>

                      <span className="border border-white/15 bg-white/[0.02] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-smoke sm:text-[10px]">
                        {review.category}
                      </span>
                    </footer>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
