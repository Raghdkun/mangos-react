import { PageNav } from "../components/PageNav";
import { GrillHero } from "../sections/GrillHero";
import { GrillIntro, GrillStory } from "../sections/Grill";
import { GrillSignature } from "../sections/GrillSignature";
import { Menu } from "../sections/Menu";
import { Gallery, Reviews, Events, Order, Visit, Footer } from "../sections/Misc";
import { useReveal } from "../hooks/useReveal";

export function GrillPage() {
  useReveal();

  return (
    <>
      <PageNav variant="grill" />
      <GrillHero />
      <GrillIntro />
      <div id="story">
        <GrillStory />
      </div>
      <GrillSignature />
      <Menu variant="grill" />
      <Gallery variant="grill" />
      <Reviews variant="grill" />
      <Events variant="grill" />
      <Order />
      <Visit variant="grill" />
      <Footer variant="grill" />
    </>
  );
}
