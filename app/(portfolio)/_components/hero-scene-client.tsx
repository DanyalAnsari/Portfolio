"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/app/(portfolio)/_components/hero-scene"), {
  ssr: false,
});

export default HeroScene;
