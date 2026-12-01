import { About } from "@/components/About";
import { ClientReviews } from "@/components/ClientReviews";
import { Contact } from "@/components/Contact";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Hero } from "@/components/Hero";
import { LocationJourney } from "@/components/LocationJourney";
import { PerformanceAdsShowcase } from "@/components/PerformanceAdsShowcase";
import { Portfolio } from "@/components/Portfolio";
import { RealEstateWalkthrough } from "@/components/RealEstateWalkthrough";
import { Reveal } from "@/components/Reveal";
import { ToolsShowcase } from "@/components/ToolsShowcase";
import { MAX_FEATURED } from "@/lib/constants";
import { getFeaturedProjects, getPublishedProjects, type ProjectCardData } from "@/lib/projects";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let featuredProjects: ProjectCardData[] = [];
  let projects: ProjectCardData[] = [];
  let unavailable = false;

  try {
    const [loadedFeaturedProjects, publishedProjects] = await Promise.all([
      getFeaturedProjects(),
      getPublishedProjects(),
    ]);
    featuredProjects = loadedFeaturedProjects;
    projects = publishedProjects;
  } catch (error) {
    console.error("Failed to load projects", error);
    unavailable = true;
  }

  // Only show projects explicitly marked as Featured (up to MAX_FEATURED = 4)
  const featuredList = featuredProjects.slice(0, MAX_FEATURED);

  const photographySeed = Math.floor(Math.random() * 1_000_000);

  return (
    <>
      <Hero projects={projects} />

      <PerformanceAdsShowcase projects={projects} />

      <RealEstateWalkthrough />

      {!unavailable && featuredList.length > 0 && <FeaturedWork projects={featuredList} />}

      <section id="work" className="scroll-mt-16 border-t border-line px-3.5 py-10 sm:px-6 sm:py-16 md:px-10 md:py-28 max-w-full overflow-x-clip">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-5 sm:mb-10 sm:pb-7 md:mb-14 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-[9px] uppercase tracking-[0.18em] text-smoke sm:text-xs">04 / Selected Work</p>
              <h2 className="font-display text-2xl leading-none sm:text-4xl md:text-5xl lg:text-6xl">Project Archive</h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-smoke sm:text-right sm:text-sm">
              Browse by category — performance ads, video editing, vertical videos, still photography, posters &amp; graphics, and AI productions.
            </p>
          </div>
        </Reveal>
        {unavailable ? (
          <p className="text-smoke">Projects can&rsquo;t be loaded right now. Please try again in a few minutes.</p>
        ) : projects.length === 0 ? (
          <p className="text-smoke">No projects have been published yet.</p>
        ) : (
          <Portfolio projects={projects} photographySeed={photographySeed} />
        )}
      </section>

      <ClientReviews />

      <About />

      <ToolsShowcase />
      <LocationJourney />
      <Contact />
    </>
  );
}
