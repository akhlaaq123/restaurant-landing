"use client";

import { useState } from "react";
import { Header } from "./header";
import { HeroSection } from "./hero-section";
import { MenuSection } from "./menu-section";
import { OrderingSection } from "./ordering-section";
import { DeliveryInfo } from "./delivery-info";
import { Footer } from "./footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Header />
      <main>
        <HeroSection />
        <MenuSection />
        <OrderingSection />
        <DeliveryInfo />
      </main>
      <Footer />
    </div>
  );
}
