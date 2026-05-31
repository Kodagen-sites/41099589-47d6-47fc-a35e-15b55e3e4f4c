import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { StaggerChildren, FadeUp } from "@/components/motion";
import { SEOHead } from "@/components/seo/SEOHead";
import { breadcrumbSchema } from "@/components/seo/structured-data";
import { siteConfig } from "@/content/site-config";
import assetManifest from "@/content/asset-manifest.json";

export const metadata: Metadata = {
  title: "Work",
  description: `Selected projects from ${siteConfig.company.name} — forging, fabrication, installation, and overhaul work across heavy industry.`,
};

export default function WorkPage() {
  return (
    <>
      <SEOHead
        jsonLd={breadcrumbSchema([
          { name: "Home", url: siteConfig.seo.siteUrl },
          { name: "Work", url: `${siteConfig.seo.siteUrl}/work` },
        ])}
      />

      <PageHero
        eyebrow="Selected work"
        title="Proof, measured in uptime."
        image={assetManifest.images["scene-1-start"]}
        intro="A sample of the assets we have forged, fabricated, installed, and kept running for operators who cannot afford to stop."
      />

      <section className="bg-bg px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <StaggerChildren staggerDelay={0.1} className="grid gap-6 md:grid-cols-2">
            {siteConfig.work.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-8"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary/80">
                  {project.sector}
                </div>
                <h2 className="mt-4 font-display text-2xl text-white md:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-4 leading-relaxed text-white/65">
                  {project.summary}
                </p>
              </article>
            ))}
          </StaggerChildren>
        </div>
      </section>

      <section className="border-t border-white/5 bg-bg px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <h2 className="font-display text-3xl font-light text-white md:text-5xl">
              {siteConfig.ctaBlock.heading}
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="mt-5 text-white/65">{siteConfig.ctaBlock.description}</p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <Link
              href="/contact"
              className="mt-8 inline-flex min-h-[48px] items-center rounded-full bg-primary px-8 py-4 font-display font-medium text-bg hover:brightness-110"
            >
              {siteConfig.cta.primary}
            </Link>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
