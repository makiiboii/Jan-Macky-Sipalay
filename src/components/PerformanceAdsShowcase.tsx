"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ProjectCardData } from "@/lib/projects";
import { getDirectVideoUrl } from "@/lib/video";
import { Cover } from "./Cover";
import { Reveal } from "./Reveal";
import { SmartAutoplayVideo } from "./SmartAutoplayVideo";

export const FLAGSHIP_PERFORMANCE_AD = {
  id: "perf-maison-volufine-bof-c-547-sale",
  slug: "maison-cosmetics-volufine-bof-c-547-sale",
  title: "VOLUFINE | MAISON COSMETICS (BOF-C-547)",
  brand: "Maison Cosmetics",
  industry: "E-commerce / Beauty & Skincare",
  role: "Video Editor & AI Hybrid Editor",
  funnelStage: "BOF — Sale Offer",
  code: "BOF-C-547-SALE",
  adSpend: "$75K+",
  adSpendLabel: "Ad Spend Scaled",
  duration: "0:34",
  year: 2026,
  adLibraryId: "1734664644889946",
  adLibraryStarted: "Nov 22, 2026",
  adLibraryActiveCount: "10 active ads",
  adLibraryProofUrl:
    "/videos/maison-cosmetics/volufine-bof-c-547-ad-library-proof.jpg?v=2",
  videoUrl: "/videos/maison-cosmetics/volufine-videoad-bof-c-547-sale.mp4",
  thumbnailUrl:
    "/videos/maison-cosmetics/volufine-videoad-bof-c-547-sale-thumb.jpg",
  summary:
    "Bottom-of-funnel direct-response video ad engineered for Maison Cosmetics' Volufine Deep Collagen serum campaign. Anchored by an urgent Buy 1, Get 3 Free hook, AI-hybrid product visuals, and tight conversion pacing that scaled to $75,000+ in paid ad spend across Meta platforms.",
};

type ActiveModal = "video" | "proof" | null;

export function PerformanceAdsShowcase({
  projects = [],
}: {
  projects?: ProjectCardData[];
}) {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const extraAds = projects.filter(
    (project) =>
      project.category === "PERFORMANCE_ADS" &&
      project.slug !== FLAGSHIP_PERFORMANCE_AD.slug,
  );

  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModal(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeModal]);

  return (
    <section
      id="performance-ads"
      aria-labelledby="performance-ads-heading"
      className="scroll-mt-16 border-t border-line px-3.5 py-10 sm:px-6 sm:py-16 md:px-10 md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4 sm:mb-8 sm:pb-6 md:mb-10">
            <div>
              <p className="mb-1 text-[9px] uppercase tracking-[0.18em] text-smoke sm:text-xs">
                01 / Paid Social &amp; Direct Response • Proven At Scale
              </p>
              <h2
                id="performance-ads-heading"
                className="font-display text-xl leading-none sm:text-3xl md:text-4xl lg:text-5xl"
              >
                Performance Ads
              </h2>
            </div>

            <p className="max-w-xs text-[10px] leading-relaxed text-smoke sm:text-right sm:text-xs">
              High-converting video creatives engineered for retention, click-through rate, and paid media scale.
            </p>
          </div>
        </Reveal>

        {/* Flagship Winning Ad Spotlight */}
        <Reveal delay={60}>
          <article className="relative overflow-hidden border border-white/15 bg-gradient-to-br from-white/[0.04] via-[#090909] to-[#050505] p-3.5 sm:p-6 md:p-8 lg:p-10">
            {/* Subtle editorial corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/[0.05] blur-3xl"
            />

            <div className="relative grid items-center gap-6 md:gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left: Crisp 9:16 Autoplay Ad Preview */}
              <div className="mx-auto w-full max-w-[270px] sm:max-w-[310px] lg:col-span-5 lg:max-w-[330px]">
                <div className="mb-2 flex items-center justify-between gap-2 text-[8px] uppercase tracking-[0.14em] sm:text-[10px]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-bone/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    01 / Winning Ad • {FLAGSHIP_PERFORMANCE_AD.code}
                  </span>
                  <span className="shrink-0 border border-white/15 bg-black/75 px-1.5 py-0.5 text-[7.5px] text-smoke sm:text-[9px]">
                    9:16 • {FLAGSHIP_PERFORMANCE_AD.duration}
                  </span>
                </div>

                <div className="relative aspect-[9/16] w-full overflow-hidden border border-white/15 bg-black shadow-2xl">
                  <SmartAutoplayVideo
                    src={FLAGSHIP_PERFORMANCE_AD.videoUrl}
                    poster={FLAGSHIP_PERFORMANCE_AD.thumbnailUrl}
                    className="h-full w-full object-cover"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 opacity-75" />

                  {/* Top-left Performance Pill */}
                  <div className="pointer-events-none absolute left-2 top-2 inline-flex items-center gap-1.5 border border-emerald-400/35 bg-black/80 px-2 py-1 text-[8px] font-medium uppercase tracking-[0.14em] text-emerald-300 backdrop-blur-sm sm:left-2.5 sm:top-2.5 sm:text-[9px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{FLAGSHIP_PERFORMANCE_AD.adSpend} Ad Spend</span>
                  </div>

                  {/* Bottom-left Autoplay indicator */}
                  <div className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 border border-white/15 bg-black/75 px-1.5 py-0.5 text-[7px] uppercase tracking-[0.12em] text-bone backdrop-blur-sm sm:bottom-2.5 sm:left-2.5 sm:px-2 sm:text-[9px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Autoplay</span>
                  </div>

                  {/* Bottom-right Watch with Sound button */}
                  <button
                    type="button"
                    onClick={() => setActiveModal("video")}
                    aria-label={`Watch ${FLAGSHIP_PERFORMANCE_AD.title} with sound`}
                    className="absolute bottom-2 right-2 inline-flex items-center gap-1 border border-white/25 bg-black/85 px-2 py-1 text-[7.5px] uppercase tracking-[0.12em] text-bone backdrop-blur-sm transition-all duration-200 hover:border-bone hover:bg-bone hover:text-black sm:bottom-2.5 sm:right-2.5 sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[9px]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-3 w-3"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <span>Watch with Sound</span>
                  </button>
                </div>
              </div>

              {/* Right: Campaign Performance Brief & KPIs */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  {/* Client & Funnel Tag */}
                  <div className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[0.16em] sm:text-xs">
                    <span className="border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-medium text-emerald-300">
                      Top-Scaling Creative
                    </span>
                    <span className="border border-white/15 bg-white/[0.03] px-2.5 py-1 text-smoke">
                      {FLAGSHIP_PERFORMANCE_AD.brand}
                    </span>
                    <span className="border border-white/15 bg-white/[0.03] px-2.5 py-1 text-smoke">
                      {FLAGSHIP_PERFORMANCE_AD.industry}
                    </span>
                  </div>

                  {/* Headline Performance Metric */}
                  <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line pb-5 sm:mt-7 sm:pb-6">
                    <span className="font-display text-5xl leading-none tracking-tight text-bone sm:text-6xl md:text-7xl">
                      {FLAGSHIP_PERFORMANCE_AD.adSpend}
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-300 sm:text-sm">
                        {FLAGSHIP_PERFORMANCE_AD.adSpendLabel}
                      </p>
                      <p className="mt-0.5 text-[11px] text-smoke sm:text-xs">
                        Single winning video ad on {FLAGSHIP_PERFORMANCE_AD.brand}
                      </p>
                    </div>
                  </div>

                  {/* Creative Title & Summary */}
                  <div className="mt-5 sm:mt-6">
                    <Link
                      href={`/projects/${FLAGSHIP_PERFORMANCE_AD.slug}`}
                      className="group inline-block"
                    >
                      <h3 className="font-display text-xl leading-tight text-bone transition-colors group-hover:text-white sm:text-2xl md:text-3xl">
                        {FLAGSHIP_PERFORMANCE_AD.title}
                      </h3>
                    </Link>
                    <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-smoke sm:mt-3 sm:text-sm md:text-base">
                      {FLAGSHIP_PERFORMANCE_AD.summary}
                    </p>
                  </div>

                  {/* Structured Project Details Grid */}
                  <dl className="mt-6 grid grid-cols-1 gap-px border border-line bg-line sm:mt-7 sm:grid-cols-3">
                    <div className="bg-[#080808] p-3 sm:p-3.5">
                      <dt className="text-[9px] uppercase tracking-[0.14em] text-muted sm:text-[10px]">
                        Brand
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-bone sm:text-sm">
                        {FLAGSHIP_PERFORMANCE_AD.brand}
                      </dd>
                    </div>
                    <div className="bg-[#080808] p-3 sm:p-3.5">
                      <dt className="text-[9px] uppercase tracking-[0.14em] text-muted sm:text-[10px]">
                        Category
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-bone sm:text-sm">
                        {FLAGSHIP_PERFORMANCE_AD.industry}
                      </dd>
                    </div>
                    <div className="bg-[#080808] p-3 sm:p-3.5">
                      <dt className="text-[9px] uppercase tracking-[0.14em] text-muted sm:text-[10px]">
                        Role
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-bone sm:text-sm">
                        {FLAGSHIP_PERFORMANCE_AD.role}
                      </dd>
                    </div>
                  </dl>

                  {/* Meta Ad Library Verified Proof Card */}
                  <button
                    type="button"
                    onClick={() => setActiveModal("proof")}
                    className="group/proof mt-4 flex w-full items-center justify-between gap-3 border border-white/12 bg-white/[0.02] p-2.5 text-left transition-colors hover:border-emerald-400/40 hover:bg-white/[0.04] sm:mt-5 sm:p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="h-14 w-10 shrink-0 overflow-hidden border border-white/15 bg-black">
                        <img
                          src={FLAGSHIP_PERFORMANCE_AD.adLibraryProofUrl}
                          alt="Meta Ad Library proof thumbnail"
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] sm:text-[10px]">
                          <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            Meta Ad Library Active
                          </span>
                          <span className="text-muted">•</span>
                          <span className="tabular-nums text-smoke">
                            ID: {FLAGSHIP_PERFORMANCE_AD.adLibraryId}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-[11px] text-bone/90 sm:text-xs">
                          Started {FLAGSHIP_PERFORMANCE_AD.adLibraryStarted} ·{" "}
                          {FLAGSHIP_PERFORMANCE_AD.adLibraryActiveCount} · Meta Platforms
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 border border-white/15 px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-smoke transition-colors group-hover/proof:border-bone group-hover/proof:text-bone sm:px-2.5 sm:text-[10px]">
                      View Proof &rarr;
                    </span>
                  </button>
                </div>

                {/* Action CTAs */}
                <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
                  <button
                    type="button"
                    onClick={() => setActiveModal("video")}
                    className="btn btn-solid inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] sm:text-xs"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <span>Watch with Sound</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveModal("proof")}
                    className="btn btn-outline inline-flex items-center gap-1.5 px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] sm:text-xs"
                  >
                    <span>Ad Library Proof</span>
                  </button>

                  <Link
                    href={`/projects/${FLAGSHIP_PERFORMANCE_AD.slug}`}
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-[11px] uppercase tracking-[0.14em] text-smoke transition-colors hover:text-bone sm:text-xs"
                  >
                    <span>Project Details</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Automatically showcase any additional Performance Ads published via Admin */}
        {extraAds.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {extraAds.map((project, index) => {
              const directVideo = project.videoUrl
                ? getDirectVideoUrl(project.videoUrl)
                : null;
              return (
                <Reveal key={project.id} delay={index * 60}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex h-full flex-col justify-between border border-white/12 bg-gradient-to-b from-white/[0.03] to-[#070707] p-2.5 sm:p-3.5"
                  >
                    <div>
                      <div className="relative aspect-[9/16] w-full overflow-hidden border border-line/60 bg-black">
                        {directVideo ? (
                          <SmartAutoplayVideo
                            src={directVideo}
                            poster={project.thumbnailUrl || undefined}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Cover
                            src={project.thumbnailUrl}
                            alt={`${project.title} thumbnail`}
                            sizes="(min-width: 1024px) 22vw, 45vw"
                            className="object-cover"
                          />
                        )}
                        <span className="absolute bottom-1.5 right-1.5 border border-white/20 bg-black/80 px-1.5 py-0.5 text-[7px] uppercase tracking-[0.12em] text-bone backdrop-blur-sm sm:text-[8px]">
                          Watch &rarr;
                        </span>
                      </div>
                      <h3 className="font-display mt-2.5 truncate text-xs text-bone group-hover:text-white sm:text-sm">
                        {project.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-[9px] text-muted sm:text-[10px]">
                      {project.client || "Performance Ad"} • {project.year}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal: Full Video Player with Sound OR Meta Ad Library Proof Lightbox */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            activeModal === "video"
              ? FLAGSHIP_PERFORMANCE_AD.title
              : "Meta Ad Library Campaign Proof"
          }
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/95 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-md max-h-[94svh] overflow-y-auto border border-white/20 bg-[#0d0d0d] p-3.5 shadow-2xl sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3 border-b border-white/10 pb-3">
              <div className="min-w-0">
                <p className="text-[9px] uppercase tracking-[0.16em] text-emerald-300 sm:text-[10px]">
                  {activeModal === "video"
                    ? `${FLAGSHIP_PERFORMANCE_AD.adSpend} Ad Spend • ${FLAGSHIP_PERFORMANCE_AD.code}`
                    : `Meta Ad Library • ID ${FLAGSHIP_PERFORMANCE_AD.adLibraryId}`}
                </p>
                <h3 className="font-display mt-0.5 truncate text-sm text-bone sm:text-lg">
                  {activeModal === "video"
                    ? FLAGSHIP_PERFORMANCE_AD.title
                    : "Verified Active Campaign Proof"}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 text-smoke transition-colors hover:border-bone hover:text-bone"
              >
                &times;
              </button>
            </div>

            {activeModal === "video" ? (
              <div className="relative mx-auto aspect-[9/16] max-h-[68svh] w-full overflow-hidden border border-line bg-black">
                <video
                  src={FLAGSHIP_PERFORMANCE_AD.videoUrl}
                  poster={FLAGSHIP_PERFORMANCE_AD.thumbnailUrl}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div className="overflow-hidden border border-line bg-white">
                <img
                  src={FLAGSHIP_PERFORMANCE_AD.adLibraryProofUrl}
                  alt={`Meta Ad Library proof for Library ID ${FLAGSHIP_PERFORMANCE_AD.adLibraryId}`}
                  className="max-h-[72svh] w-full object-contain"
                />
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-smoke">
              <span className="text-[10px] text-muted sm:text-xs">
                {FLAGSHIP_PERFORMANCE_AD.brand} •{" "}
                {FLAGSHIP_PERFORMANCE_AD.industry}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveModal(activeModal === "video" ? "proof" : "video")
                  }
                  className="inline-flex items-center gap-1 border border-white/20 bg-white/5 px-2.5 py-1.5 text-[11px] text-bone transition-colors hover:border-bone hover:bg-white/10"
                >
                  {activeModal === "video" ? "View Ad Proof" : "Watch Video"}
                </button>
                <Link
                  href={`/projects/${FLAGSHIP_PERFORMANCE_AD.slug}`}
                  onClick={() => setActiveModal(null)}
                  className="inline-flex items-center gap-1 border border-white/20 bg-white/5 px-2.5 py-1.5 text-[11px] text-bone transition-colors hover:border-bone hover:bg-white/10"
                >
                  <span>Details</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
