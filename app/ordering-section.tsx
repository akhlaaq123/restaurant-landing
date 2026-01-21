"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface Platform {
  name: string;
  logo: string;
  color: string;
  url: string;
  description: string;
}

const platforms: Platform[] = [
  {
    name: "Swiggy",
    logo: "🛵",
    color: "bg-orange-500",
    url: "https://www.swiggy.com",
    description: "Order on Swiggy for fast delivery",
  },
  {
    name: "Zomato",
    logo: "🍽️",
    color: "bg-red-500",
    url: "https://www.zomato.com",
    description: "Get exclusive deals on Zomato",
  },
  {
    name: "MagicPin",
    logo: "✨",
    color: "bg-purple-500",
    url: "https://www.magicpin.in",
    description: "Earn cashback on MagicPin",
  },
  {
    name: "WhatsApp",
    logo: "💬",
    color: "bg-green-600",
    url: "https://wa.me/919059481346",
    description: "Direct order via WhatsApp",
  },
];

export function OrderingSection() {
  return (
    <section id="order" className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Order From Your Favorite Platform 📱
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're available on multiple platforms for your convenience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {platforms.map((platform) => (
            <Card key={platform.name} className="hover:shadow-xl transition-all hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className={`w-20 h-20 ${platform.color} rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-lg`}>
                  {platform.logo}
                </div>
                <CardTitle className="text-2xl">{platform.name}</CardTitle>
                <CardDescription className="text-base">{platform.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <a href={platform.url} target="_blank" rel="noopener noreferrer" className="block">
                  <Button className={`w-full ${platform.color} hover:opacity-90`}>
                    Order Now
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div className="mt-16 max-w-3xl mx-auto">
          <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white border-none">
            <CardHeader className="text-center">
              <div className="text-6xl mb-4">📞</div>
              <CardTitle className="text-3xl text-white">Order Directly via WhatsApp</CardTitle>
              <CardDescription className="text-green-100 text-lg">
                Chat with us for personalized service and special requests
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <a href="https://wa.me/919059481346" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-white text-green-600 hover:bg-green-50 text-xl px-8 py-6">
                  <span className="text-2xl mr-3">💬</span>
                  +91 90594 81346
                </Button>
              </a>
              <p className="mt-4 text-green-100">
                Available for delivery within 2 KM radius
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
