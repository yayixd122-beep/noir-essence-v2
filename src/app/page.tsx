import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { CollectionRail } from "@/components/home/CollectionRail";
import { Families } from "@/components/home/Families";
import { Spotlight } from "@/components/home/Spotlight";
import { Ritual } from "@/components/home/Ritual";
import { Selection } from "@/components/home/Selection";
import { Atelier } from "@/components/home/Atelier";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <CollectionRail />
      <Families />
      <Spotlight />
      <Selection />
      <Ritual />
      <Atelier />
    </>
  );
}
