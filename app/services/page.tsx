import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { FadeUp, StaggerChildren } from "@/components/motion";
import { SEOHead } from "@/components/seo/SEOHead";
import { breadcrumbSchema } from "@/components/seo/structured-data";
import { siteConfig } from "@/content/site-config";
import assetManifest from "@/content/asset-manifest.json";

export const metadata: Metadata = {
  title: "Services",
  description: `${siteConfig.servicesHeading} — ${siteConfig.company.name} delivers forging, machining, fabrication, installation, and maintenance under one accountable team.`,
};

export default function ServicesPage() {
  return (
    <>
      <SEOHead
        jsonLd={breadcrumbSchema([
          { name: "Home", url: siteConfig.seo.siteUrl },
          { name: "Services", url: `${siteConfig.seo.siteUrl}/services` },
        ])}
      />

      <PageHero
        eyebrow="Capabilities"
        title={siteConfig.servicesHeading}
        image={assetManifest.images["scene-1-start"]}
        intro="From forged billet to commissioned, monitored asset — one partner across the full lifecycle of mission-critical industrial equipment."
      />

      <section className="bg-bg px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <StaggerChildren staggerDelay={0.08} className="grid gap-6 md:grid-cols-2">
            {siteConfig.services.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group block rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-all hover:border-primary/40"
              >
                <h2 className="font-display text-2xl text-white md:text-3xl">
                  {svc.name}
                </h2>
                <p className="mt-3 text-white/65 leading-relaxed">
                  {svc.description}
                </p>
                <div className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-primary/80 group-hover:text-primary">
                  View capability →
                </div>
              </Link>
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
