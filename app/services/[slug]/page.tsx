import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/motion";
import { SEOHead } from "@/components/seo/SEOHead";
import { serviceSchema, breadcrumbSchema } from "@/components/seo/structured-data";
import { siteConfig } from "@/content/site-config";
import assetManifest from "@/content/asset-manifest.json";

type Params = { slug: string };

const brand = {
  name: siteConfig.company.name,
  description: siteConfig.company.description,
  email: siteConfig.company.email,
  phone: siteConfig.company.phone,
  location: siteConfig.company.location,
  url: siteConfig.seo.siteUrl,
};

export function generateStaticParams() {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.name,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = siteConfig.services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <SEOHead
        jsonLd={[
          serviceSchema({
            service,
            provider: brand,
            areaServed: "United States",
            serviceUrl: `${siteConfig.seo.siteUrl}/services/${service.slug}`,
          }),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.seo.siteUrl },
            { name: "Services", url: `${siteConfig.seo.siteUrl}/services` },
            {
              name: service.name,
              url: `${siteConfig.seo.siteUrl}/services/${service.slug}`,
            },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Capability"
        title={service.name}
        image={assetManifest.images["scene-1-end"]}
        intro={service.description}
      />

      <section className="bg-bg px-6 py-24">
        <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-[1.4fr_1fr]">
          <div>
            <FadeUp>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary/80">
                What this means in practice
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="mt-6 text-xl leading-relaxed text-white/80">
                {service.description}
              </p>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="mt-6 leading-relaxed text-white/60">
                {siteConfig.manifesto}
              </p>
            </FadeUp>
          </div>

          <div>
            <h2 className="font-display text-lg text-white">Highlights</h2>
            <ul className="mt-5 space-y-4">
              {(service.highlights ?? []).map((h) => (
                <li key={h} className="flex items-start gap-3 text-white/70">
                  <Check size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-10 inline-flex min-h-[48px] items-center rounded-full bg-primary px-7 py-3.5 font-display text-sm font-medium text-bg hover:brightness-110"
            >
              {siteConfig.cta.primary}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-bg px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 font-display text-2xl font-light text-white md:text-3xl">
            Related capabilities
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-primary/40"
              >
                <h3 className="font-display text-lg text-white">{s.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-white/55">
                  {s.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
