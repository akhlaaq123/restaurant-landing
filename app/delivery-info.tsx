"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Clock, Bike, Phone, CheckCircle2 } from "lucide-react";

export function DeliveryInfo() {
  return (
    <section id="delivery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Delivery Information 🚚
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Fast, reliable delivery to your doorstep
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-orange-600" />
              </div>
              <CardTitle className="text-xl">Delivery Radius</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-orange-600 mb-2">2 KM</p>
              <p className="text-gray-600">From our kitchen</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl">Delivery Time</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600 mb-2">30-45</p>
              <p className="text-gray-600">Minutes</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bike className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-xl">Free Delivery</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600 mb-2">₹0</p>
              <p className="text-gray-600">Within 2 KM</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Contact Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-bold text-purple-600 mb-2">+91 90594</p>
              <p className="text-gray-600">81346</p>
            </CardContent>
          </Card>
        </div>

        {/* Location & Hours */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <MapPin className="w-6 h-6 text-orange-600" />
                Our Location
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold text-lg mb-2">One World Kitchen</p>
                <p className="text-gray-600">Cloud Kitchen</p>
                <p className="text-gray-600">Hyderabad, Telangana, India</p>
              </div>
              <div className="aspect-video bg-gradient-to-br from-orange-200 to-red-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-2">📍</div>
                  <p className="text-gray-700 font-medium">Hyderabad</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Clock className="w-6 h-6 text-orange-600" />
                Operating Hours
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="font-medium">Monday - Friday</span>
                  <span className="text-gray-600">11:00 AM - 11:00 PM</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="font-medium">Saturday - Sunday</span>
                  <span className="text-gray-600">11:00 AM - 12:00 AM</span>
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-semibold">Open Now</span>
                </div>
                <p className="text-sm text-green-600 mt-1">Ready to serve you!</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Why Choose One World Kitchen? 🌟</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl mb-3">🔥</div>
                  <h3 className="font-semibold text-lg mb-2">Fresh & Hot</h3>
                  <p className="text-gray-600 text-sm">Every order is prepared fresh and delivered hot</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-3">⭐</div>
                  <h3 className="font-semibold text-lg mb-2">Quality Ingredients</h3>
                  <p className="text-gray-600 text-sm">We use only the finest ingredients</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-3">💯</div>
                  <h3 className="font-semibold text-lg mb-2">100% Satisfaction</h3>
                  <p className="text-gray-600 text-sm">Your happiness is our priority</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
