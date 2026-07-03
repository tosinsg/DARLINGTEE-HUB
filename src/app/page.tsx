"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProductUniverse from "@/components/ProductUniverse";
import PhoneShowcase from "@/components/PhoneShowcase";
import StorySection from "@/components/StorySection";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Loader onComplete={() => setLoaded(true)} />
      <CursorGlow />
      <Navbar />
      <main aria-hidden={!loaded}>
        <Hero />
        <Marquee />
        <ProductUniverse />
        <PhoneShowcase />
        <StorySection />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
