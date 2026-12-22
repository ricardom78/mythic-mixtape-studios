import { About } from "@/components/About";
import { ChannelStrip } from "@/components/ChannelStrip";
import { GamesBrowse } from "@/components/GamesBrowse";
import { Hero } from "@/components/Hero";
import { LibraryBrowse } from "@/components/LibraryBrowse";
import { PlaylistsBrowse } from "@/components/PlaylistsBrowse";
import { ShopBrowse } from "@/components/ShopBrowse";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { VideosBrowse } from "@/components/VideosBrowse";
import { features } from "@/data/features";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <SiteNav />
      <main>
        <Hero />
        <ChannelStrip />
        <VideosBrowse />
        {features.games ? <GamesBrowse /> : null}
        <PlaylistsBrowse />
        {features.library ? <LibraryBrowse /> : null}
        {features.shop ? <ShopBrowse /> : null}
        <About />
      </main>
      <SiteFooter />
    </div>
  );
}
