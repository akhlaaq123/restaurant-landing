"use client";

import { Button } from "@/components/ui/button";
import { Phone, Clock, MapPin } from "lucide-react";

export function HeroSection() {
  const scrollToOrder = () => {
    const element = document.getElementById("order");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-gradient-to-r from-orange-600 to-red-600 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Delicious Food,
              <br />
              Delivered Fast! 🚀
            </h2>
            <p className="text-xl text-orange-100">
              Authentic Pizza, Burgers & Nuggets from Hyderabad's favorite cloud kitchen
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="https://wa.me/919059481346" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white w-full sm:w-auto">
                  <Phone className="w-5 h-5 mr-2" />
                  Order on WhatsApp
                </Button>
              </a>
              <Button
                size="lg"
                variant="outline"
                className="bg-white text-orange-600 hover:bg-orange-50 border-white w-full sm:w-auto"
                onClick={scrollToOrder}
              >
                View Menu
              </Button>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <Clock className="w-6 h-6" />
                <div>
                  <p className="font-semibold">Quick Delivery</p>
                  <p className="text-sm text-orange-100">30-45 mins</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <MapPin className="w-6 h-6" />
                <div>
                  <p className="font-semibold">2 KM Radius</p>
                  <p className="text-sm text-orange-100">Free Delivery</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="relative">
            <div className="aspect-square bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-9xl">🍕</div>
                <div className="flex justify-center space-x-4 text-7xl">
                  <span>🍔</span>
                  <span>🍗</span>
                </div>
              </div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-gray-900 rounded-full p-6 shadow-xl transform rotate-12">
              <p className="font-bold text-lg">Fresh &</p>
              <p className="font-bold text-lg">Hot! 🔥</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
