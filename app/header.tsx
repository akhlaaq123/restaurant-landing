"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-4xl">🍕</div>
            <div>
              <h1 className="text-2xl font-bold text-orange-600">One World Kitchen</h1>
              <p className="text-xs text-gray-600">Hyderabad, India</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => scrollToSection("menu")}
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection("order")}
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Order Now
            </button>
            <button
              onClick={() => scrollToSection("delivery")}
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Delivery Info
            </button>
            <a href="https://wa.me/919059481346" target="_blank" rel="noopener noreferrer">
              <Button className="bg-green-600 hover:bg-green-700">
                <Phone className="w-4 h-4 mr-2" />
                WhatsApp Order
              </Button>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3">
            <button
              onClick={() => scrollToSection("menu")}
              className="block w-full text-left text-gray-700 hover:text-orange-600 font-medium py-2"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection("order")}
              className="block w-full text-left text-gray-700 hover:text-orange-600 font-medium py-2"
            >
              Order Now
            </button>
            <button
              onClick={() => scrollToSection("delivery")}
              className="block w-full text-left text-gray-700 hover:text-orange-600 font-medium py-2"
            >
              Delivery Info
            </button>
            <a href="https://wa.me/919059481346" target="_blank" rel="noopener noreferrer" className="block">
              <Button className="w-full bg-green-600 hover:bg-green-700">
                <Phone className="w-4 h-4 mr-2" />
                WhatsApp Order
              </Button>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
