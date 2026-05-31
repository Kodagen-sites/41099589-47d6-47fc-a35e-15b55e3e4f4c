import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/motion";
import { SEOHead } from "@/components/seo/SEOHead";
import { organizationSchema, breadcrumbSchema } from "@/components/seo/structured-data";
import { siteConfig } from "@/content/site-config";
import assetManifest from "@/content/asset-manifest.json";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.aboutStory.slice(0, 155),
};

const brand = {
  name: siteConfig.company.name,
  description: siteConfig.company.description,
  email: siteConfig.company.email,
  phone: siteConfig.company.phone,
  location: siteConfig.company.location,
  url: siteConfig.seo.siteUrl,
};

export default function AboutPage() {
  return (
    <>
      <SEOHead
        jsonLd={[
          organizationSchema(brand),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.seo.siteUrl },
            { name: "About", url: `${siteConfig.seo.siteUrl}/about` },
          ]),
        ]}
      />

      <PageHero
        eyebrow="About Forgeline"
        title={siteConfig.aboutHeading}
        image={assetManifest.images["scene-1-end"]}
        intro={siteConfig.company.description}
      />

      <section className="bg-bg px-6 py-24 md:py-32">
        <div className="mx-auto max-w-3xl">
          <FadeUp>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary/80">
              Our story
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-6 text-xl leading-relaxed text-white/80 md:text-2xl">
              {siteConfig.aboutStory}
            </p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-8 border-l-2 border-primary/60 pl-5 text-lg italic leading-relaxed text-white/60">
              {siteConfig.manifesto}
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="border-t border-white/5 bg-bg px-6 py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
          {siteConfig.stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl font-light text-primary md:text-6xl">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-white/60">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/5 bg-bg px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 font-display text-3xl font-light text-white md:text-5xl">
            What we stand for
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {siteConfig.values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
                <h3 className="font-display text-xl text-white">{v.title}</h3>
                <p className="mt-3 text-white/60 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-bg px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 font-display text-3xl font-light text-white md:text-5xl">
            How we work
          </h2>
          <div className="space-y-px">
            {siteConfig.process.map((p) => (
              <div
                key={p.step}
                className="grid gap-4 border-t border-white/10 py-8 md:grid-cols-[100px_1fr] md:gap-10"
              >
                <div className="font-mono text-2xl text-primary/70">{p.step}</div>
                <div>
                  <h3 className="font-display text-2xl text-white">{p.title}</h3>
                  <p className="mt-2 max-w-2xl text-white/60 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
