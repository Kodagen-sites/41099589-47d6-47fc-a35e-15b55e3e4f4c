"use client";

import { useState } from "react";
import ScrollCanvas from "@/components/ScrollCanvas";
import HeroScrollText from "@/components/motion/HeroScrollText";
import { siteConfig } from "@/content/site-config";
import framesManifest from "@/content/frames-manifest.json";

/**
 * Scroll-cinematic hero (Archetype G, scrub-cinematic). ScrollCanvas paints a
 * live frame sequence on scroll; its onProgress feeds HeroScrollText so the
 * overlay copy changes through three chapters as the camera pushes in.
 *
 * Frames live on Supabase Storage — the pattern comes straight from
 * content/frames-manifest.json (frameUrlTemplate uses the {NNNN} token, which
 * ScrollCanvas understands).
 */
export default function ScrubHero() {
  const [progress, setProgress] = useState(0);

  return (
    <ScrollCanvas
      frameCount={framesManifest.frameCount}
      pattern={framesManifest.frameUrlTemplate}
      padLength={4}
      scrollDistance={siteConfig.scrollHero.scrollDistance}
      loadingLabel={siteConfig.company.name}
      loadingVariant="L4"
      onProgress={setProgress}
    >
      <HeroScrollText
        progress={progress}
        position="bottom-left"
        textColor="#F4EEE2"
        accentColor={siteConfig.brand.primary}
        accentTextColor="#0C1623"
        chapters={[
          {
            at: 0,
            eyebrow: siteConfig.company.tagline,
            headlineLines: ["We forge the parts", "industry runs on."],
            subline:
              "Forged, machined, fabricated, and installed by one accountable team.",
          },
          {
            at: 0.4,
            eyebrow: "Built to tolerance",
            headlineLines: ["A micron decides", "whether the line runs."],
            subline:
              "Grain-flow forging and 5-axis machining held to ±0.005 mm on critical features.",
          },
          {
            at: 0.75,
            eyebrow: "When it cannot stop",
            headlineLines: ["Keep the asset", "running."],
            subline:
              "Predictive maintenance and 24/7 emergency repair across heavy industry.",
            cta: { label: siteConfig.cta.primary, href: "/contact" },
          },
        ]}
      />
    </ScrollCanvas>
  );
}
