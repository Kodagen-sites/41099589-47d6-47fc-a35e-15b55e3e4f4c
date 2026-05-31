import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import assetManifest from "@/content/asset-manifest.json";
import ScrubHero from "@/components/ScrubHero";
import {
  FadeUp,
  StaggerChildren,
  TextReveal,
  ImageRevealMask,
  MagneticButton,
} from "@/components/motion";

/**
 * ARCHETYPE G — Mixed-Media Hybrid Scroll (scrub-cinematic variant)
 *
 *   Section 1 (VIDEO)  — scroll-scrubbed frame-sequence hero (<ScrubHero/>)
 *   Section 2 (IMAGE)  — feature section with clip-path image reveal
 *   Section 3 (TYPE)   — oversized typography manifesto ($0 cost)
 *   Section 4 (IMAGE)  — services grid
 *   Section 5          — skipped (mixedMedia.skipSecondaryVideo)
 *   Section 6 (CTA)    — call to action on solid bg
 */

const mockupImage =
  assetManifest.images["scene-1-end"] ?? assetManifest.images["scene-1-start"];

export default function VideoHomepage() {
  return (
    <div className="relative">
      <ScrubHero />
      <ImageMockupSection />
      <OversizedTypeSection />
      <ImageGridSection />
      <CtaSection />
    </div>
  );
}

// ============================================================
// Section 2 — IMAGE FEATURE (static, with clip-path reveal)
// ============================================================
function ImageMockupSection() {
  const feature = siteConfig.features?.[0] ?? {
    title: "Built for how you actually work.",
    description: siteConfig.company.description,
  };
  const restFeatures = siteConfig.features?.slice(1, 4) ?? [];

  return (
    <section className="relative min-h-screen bg-bg flex items-center px-6 py-24 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <FadeUp>
            <div className="font-mono text-[11px] tracking-[0.3em] text-primary/80 uppercase mb-4">
              One partner, billet to running asset
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-display text-4xl md:text-6xl text-white font-light leading-[1.05] mb-6">
              {feature.title}
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              {feature.description}
            </p>
          </FadeUp>

          {restFeatures.length > 0 && (
            <StaggerChildren
              staggerDelay={0.08}
              initialDelay={0.3}
              className="space-y-3"
            >
              {restFeatures.map((f, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <div>
                    <div className="font-display font-semibold text-white text-sm">
                      {f.title}
                    </div>
                    <div className="text-white/60 text-sm mt-0.5">
                      {f.description}
                    </div>
                  </div>
                </div>
              ))}
            </StaggerChildren>
          )}
        </div>

        <div className="relative">
          <ImageRevealMask
            src={mockupImage}
            alt={feature.title}
            aspectClass="aspect-[4/3]"
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-primary/20 via-white/5 to-accent/20"
          />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Section 3 — OVERSIZED TYPE ($0 cost)
// ============================================================
function OversizedTypeSection() {
  const themeWord = siteConfig.sectionThemeWord || "Crafted";

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden px-6 md:px-12"
      style={{ background: siteConfig.brand.accent }}
    >
      <div className="max-w-7xl mx-auto w-full">
        <FadeUp>
          <div
            className="font-mono text-xs tracking-[0.4em] uppercase mb-6 opacity-60"
            style={{ color: siteConfig.brand.bg }}
          >
            {siteConfig.whyUs.heading}
          </div>
        </FadeUp>

        <TextReveal
          as="h2"
          className="font-display font-light text-[72px] sm:text-[130px] md:text-[200px] lg:text-[280px] leading-[0.88] tracking-tight break-words"
          stagger={0.08}
        >
          {themeWord}
        </TextReveal>

        <FadeUp delay={0.4}>
          <p
            className="mt-10 max-w-xl text-base md:text-lg opacity-80"
            style={{ color: siteConfig.brand.bg }}
          >
            {siteConfig.whyUs.items[0]?.description ??
              siteConfig.company.description}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

// ============================================================
// Section 4 — SERVICES GRID
// ============================================================
function ImageGridSection() {
  return (
    <section className="relative min-h-screen bg-bg flex items-center px-6 py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-12">
          <FadeUp>
            <div className="font-mono text-[11px] tracking-[0.3em] text-primary/80 uppercase mb-3">
              Capabilities
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-display text-4xl md:text-6xl text-white font-light">
              {siteConfig.servicesHeading ?? "Services"}
            </h2>
          </FadeUp>
        </div>

        <StaggerChildren
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {siteConfig.services.slice(0, 6).map((svc) => (
            <Link
              key={svc.slug}
              href={`/services/${svc.slug}`}
              className="group block rounded-2xl border border-white/10 overflow-hidden bg-white/[0.02] hover:border-primary/40 transition-all h-full"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-gradient-to-br from-primary/30 via-white/5 to-accent/30">
                <div className="absolute bottom-4 left-4">
                  <div className="w-9 h-9 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center backdrop-blur-md">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg text-white mb-2">
                  {svc.name}
                </h3>
                <p className="text-white/60 text-sm leading-snug line-clamp-2">
                  {svc.description}
                </p>
                <div className="mt-3 font-mono text-xs text-primary/80 group-hover:text-primary transition-colors">
                  Learn more →
                </div>
              </div>
            </Link>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

// ============================================================
// Section 6 — CTA
// ============================================================
function CtaSection() {
  return (
    <section className="relative bg-bg py-32 px-6 border-t border-white/5">
      <div className="max-w-3xl mx-auto text-center">
        <FadeUp>
          <h2 className="font-display text-5xl md:text-7xl text-white font-light leading-[1.0] mb-6">
            {siteConfig.ctaBlock?.heading ?? "Let's build yours."}
          </h2>
        </FadeUp>
        <FadeUp delay={0.15}>
          <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
            {siteConfig.ctaBlock?.description ?? siteConfig.company.description}
          </p>
        </FadeUp>
        <FadeUp delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <MagneticButton
              as="a"
              href="/contact"
              className="min-h-[48px] px-8 py-4 rounded-full bg-primary text-bg font-display font-medium hover:brightness-110"
            >
              {siteConfig.cta.primary}
            </MagneticButton>
            <a
              href={`mailto:${siteConfig.company.email}`}
              className="min-h-[48px] px-8 py-4 rounded-full border border-white/20 text-white font-display font-medium hover:bg-white/5 inline-flex items-center justify-center"
            >
              Or email us directly
            </a>
          </div>
        </FadeUp>
        <FadeUp delay={0.45}>
          <div className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[10px] md:text-[11px] text-white/50 font-mono uppercase tracking-wider">
            {siteConfig.trustBar.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
