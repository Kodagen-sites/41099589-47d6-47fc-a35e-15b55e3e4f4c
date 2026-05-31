import VideoHomepage from "@/components/VideoHomepage";
import { SEOHead } from "@/components/seo/SEOHead";
import { organizationSchema, websiteSchema } from "@/components/seo/structured-data";
import { siteConfig } from "@/content/site-config";

const brand = {
  name: siteConfig.company.name,
  tagline: siteConfig.company.tagline,
  description: siteConfig.company.description,
  email: siteConfig.company.email,
  phone: siteConfig.company.phone,
  location: siteConfig.company.location,
  url: siteConfig.seo.siteUrl,
  logo: siteConfig.seo.defaultOgImage,
  socials: siteConfig.social,
};

export default function HomePage() {
  return (
    <>
      <SEOHead
        jsonLd={[
          organizationSchema(brand, {
            addressLocality: "San Francisco",
            addressRegion: "CA",
            addressCountry: "US",
          }),
          websiteSchema({ brand }),
        ]}
      />
      <VideoHomepage />
    </>
  );
}
