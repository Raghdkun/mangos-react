import { PageNav } from "../components/PageNav";
import { BarHero } from "../sections/BarHero";
import { HookahRail, Cocktails } from "../sections/Bar";
import { Menu } from "../sections/Menu";
import { Gallery, Reviews, Events, Visit, Footer } from "../sections/Misc";
import { useReveal } from "../hooks/useReveal";

export function BarPage() {
  useReveal();

  return (
    <>
      <PageNav variant="bar" />
      <BarHero />
      <div id="hookah">
        <HookahRail />
      </div>
      <Menu variant="bar" />
      <div id="cocktails">
        <Cocktails />
      </div>
      <Gallery variant="bar" />
      <Reviews variant="bar" />
      <Events variant="bar" />
      <Visit variant="bar" />
      <Footer variant="bar" />
    </>
  );
}
