"use client";

import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="text-4xl">🍕</div>
              <div>
                <h3 className="text-xl font-bold">One World Kitchen</h3>
                <p className="text-sm text-gray-400">Hyderabad, India</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Your favorite cloud kitchen serving delicious pizzas, burgers, and nuggets with love.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button
                  onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
                  className="hover:text-orange-400 transition-colors"
                >
                  Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}
                  className="hover:text-orange-400 transition-colors"
                >
                  Order Now
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("delivery")?.scrollIntoView({ behavior: "smooth" })}
                  className="hover:text-orange-400 transition-colors"
                >
                  Delivery Info
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="https://wa.me/919059481346" className="hover:text-orange-400 transition-colors">
                  +91 90594 81346
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@oneworldkitchen.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>Hyderabad, Telangana, India</span>
              </li>
            </ul>
          </div>

          {/* Order Platforms */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Order From</h4>
            <div className="space-y-3">
              <a href="https://www.swiggy.com" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full justify-start text-gray-900 hover:bg-orange-500 hover:text-white hover:border-orange-500">
                  🛵 Swiggy
                </Button>
              </a>
              <a href="https://www.zomato.com" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full justify-start text-gray-900 hover:bg-red-500 hover:text-white hover:border-red-500">
                  🍽️ Zomato
                </Button>
              </a>
              <a href="https://www.magicpin.in" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full justify-start text-gray-900 hover:bg-purple-500 hover:text-white hover:border-purple-500">
                  ✨ MagicPin
                </Button>
              </a>
              <a href="https://wa.me/919059481346" target="_blank" rel="noopener noreferrer">
                <Button className="w-full justify-start bg-green-600 hover:bg-green-700">
                  💬 WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} One World Kitchen. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
