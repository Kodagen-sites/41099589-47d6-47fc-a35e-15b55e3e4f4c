import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { SEOHead } from "@/components/seo/SEOHead";
import { localBusinessSchema, breadcrumbSchema } from "@/components/seo/structured-data";
import { siteConfig } from "@/content/site-config";
import assetManifest from "@/content/asset-manifest.json";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to ${siteConfig.company.name} sales about forging, fabrication, installation, and maintenance for mission-critical industrial systems.`,
};

const brand = {
  name: siteConfig.company.name,
  description: siteConfig.company.description,
  email: siteConfig.company.email,
  phone: siteConfig.company.phone,
  location: siteConfig.company.location,
  url: siteConfig.seo.siteUrl,
};

export default function ContactPage() {
  return (
    <>
      <SEOHead
        jsonLd={[
          localBusinessSchema({
            brand,
            address: {
              addressLocality: "San Francisco",
              addressRegion: "CA",
              addressCountry: "US",
            },
            businessType: "ProfessionalService",
          }),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.seo.siteUrl },
            { name: "Contact", url: `${siteConfig.seo.siteUrl}/contact` },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Talk to sales"
        title="Put a number on your next shutdown."
        image={assetManifest.images["scene-1-start"]}
        intro={siteConfig.ctaBlock.description}
      />

      <section className="bg-bg px-6 py-24">
        <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-light text-white md:text-3xl">
              Send us the brief
            </h2>
            <p className="mt-3 mb-8 text-white/60">
              The more specific the asset, tolerance, and deadline, the faster we
              can scope it.
            </p>
            <ContactForm />
          </div>

          <div className="space-y-8">
            <h2 className="font-display text-2xl font-light text-white md:text-3xl">
              Direct lines
            </h2>
            <ul className="space-y-5 text-white/75">
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                <a className="hover:text-white" href={`mailto:${siteConfig.company.email}`}>
                  {siteConfig.company.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                <a className="hover:text-white" href={`tel:${siteConfig.company.phone}`}>
                  {siteConfig.company.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                <span>{siteConfig.company.location}</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-wider text-white/45">
              {siteConfig.trustBar.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
