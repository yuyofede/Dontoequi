"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Verso from "@/components/Verso";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Motion from "@/components/Motion";
import ScrollProgress from "@/components/ScrollProgress";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LoaderWrapper from "@/components/LoaderWrapper";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Verso />
        <Marquee />
        <Services />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <LoaderWrapper />
      <Motion />
      <ScrollProgress />
    </>
  );
}
