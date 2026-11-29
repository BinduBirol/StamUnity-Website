import { buildMetadata } from "@/lib/seo";
import { AboutSection } from "@/components/sections/AboutSection";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { CommunityPreview } from "@/components/sections/CommunityPreview";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Hero } from "@/components/sections/Hero";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { EventsSpotlight } from "@/components/sections/EventsSpotlight";

export const metadata = buildMetadata({
  title: { absolute: "StamUnity — Online Community for People Who Stutter" },
  description:
    "Join StamUnity, a global online community for people who stutter. Practise speaking, take part in voice chats and find peer support — at your own pace.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ActivitiesSection />
      <EventsSpotlight />
      <PhilosophySection />
      <CommunityPreview />
      <CtaBanner />
    </>
  );
}
