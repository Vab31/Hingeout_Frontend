import Image from "next/image";
import HeroSection from "@/component/home/hero";
import PipelineSection from "@/component/home/three";
import FeaturesGrid from "@/component/home/second";
import CTASection from '@/component/home/four';
import HingedOutLanding from "@/component/home/five";
import Navbar from "@/component/nav";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <HeroSection />
      <FeaturesGrid/>
      <PipelineSection/>
      <HingedOutLanding/>
      <CTASection/>
    </div>
  );
}
