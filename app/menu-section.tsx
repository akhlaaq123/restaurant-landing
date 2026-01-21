"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Pizza, Beef, Drumstick } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  popular?: boolean;
  spicy?: boolean;
}

const menuData = {
  pizza: [
    {
      id: "p1",
      name: "Margherita Pizza",
      description: "Classic tomato sauce, mozzarella cheese, fresh basil",
      price: 299,
      emoji: "🍕",
      popular: true,
    },
    {
      id: "p2",
      name: "Pepperoni Pizza",
      description: "Spicy pepperoni, mozzarella, tomato sauce",
      price: 399,
      emoji: "🍕",
      spicy: true,
    },
    {
      id: "p3",
      name: "Veggie Supreme",
      description: "Bell peppers, onions, mushrooms, olives, tomatoes",
      price: 349,
      emoji: "🍕",
    },
    {
      id: "p4",
      name: "Chicken BBQ Pizza",
      description: "BBQ chicken, onions, bell peppers, BBQ sauce",
      price: 449,
      emoji: "🍕",
      popular: true,
    },
    {
      id: "p5",
      name: "Paneer Tikka Pizza",
      description: "Paneer tikka, onions, capsicum, tikka sauce",
      price: 379,
      emoji: "🍕",
      spicy: true,
    },
    {
      id: "p6",
      name: "Cheese Burst Pizza",
      description: "Extra cheese stuffed crust, mozzarella overload",
      price: 499,
      emoji: "🍕",
    },
  ],
  burgers: [
    {
      id: "b1",
      name: "Classic Beef Burger",
      description: "Juicy beef patty, lettuce, tomato, cheese, special sauce",
      price: 199,
      emoji: "🍔",
      popular: true,
    },
    {
      id: "b2",
      name: "Chicken Burger",
      description: "Crispy chicken patty, mayo, lettuce, pickles",
      price: 179,
      emoji: "🍔",
    },
    {
      id: "b3",
      name: "Veggie Burger",
      description: "Veggie patty, lettuce, tomato, onion, mayo",
      price: 149,
      emoji: "🍔",
    },
    {
      id: "b4",
      name: "Spicy Chicken Burger",
      description: "Spicy chicken patty, jalapeños, pepper jack cheese",
      price: 199,
      emoji: "🍔",
      spicy: true,
      popular: true,
    },
    {
      id: "b5",
      name: "Double Cheese Burger",
      description: "Two beef patties, double cheese, special sauce",
      price: 279,
      emoji: "🍔",
    },
    {
      id: "b6",
      name: "Paneer Burger",
      description: "Grilled paneer patty, mint chutney, veggies",
      price: 169,
      emoji: "🍔",
    },
  ],
  nuggets: [
    {
      id: "n1",
      name: "Chicken Nuggets (6 pcs)",
      description: "Crispy golden chicken nuggets with dipping sauce",
      price: 149,
      emoji: "🍗",
      popular: true,
    },
    {
      id: "n2",
      name: "Chicken Nuggets (12 pcs)",
      description: "Crispy golden chicken nuggets with dipping sauce",
      price: 249,
      emoji: "🍗",
    },
    {
      id: "n3",
      name: "Spicy Chicken Nuggets (6 pcs)",
      description: "Spicy breaded chicken nuggets with hot sauce",
      price: 169,
      emoji: "🍗",
      spicy: true,
    },
    {
      id: "n4",
      name: "Spicy Chicken Nuggets (12 pcs)",
      description: "Spicy breaded chicken nuggets with hot sauce",
      price: 279,
      emoji: "🍗",
      spicy: true,
    },
    {
      id: "n5",
      name: "Chicken Popcorn",
      description: "Bite-sized crispy chicken pieces",
      price: 179,
      emoji: "🍗",
      popular: true,
    },
    {
      id: "n6",
      name: "Chicken Wings (6 pcs)",
      description: "Crispy chicken wings with BBQ or hot sauce",
      price: 229,
      emoji: "🍗",
    },
  ],
};

export function MenuSection() {
  const [activeTab, setActiveTab] = useState("pizza");

  const renderMenuItems = (items: MenuItem[]) => {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Card key={item.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="text-5xl mb-2">{item.emoji}</div>
                <div className="flex flex-col gap-1">
                  {item.popular && (
                    <Badge className="bg-orange-500 hover:bg-orange-600">Popular</Badge>
                  )}
                  {item.spicy && (
                    <Badge variant="destructive">🌶️ Spicy</Badge>
                  )}
                </div>
              </div>
              <CardTitle className="text-xl">{item.name}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardFooter className="flex items-center justify-between">
              <span className="text-2xl font-bold text-orange-600">₹{item.price}</span>
              <a href={`https://wa.me/919059481346?text=Hi, I'd like to order ${item.name}`} target="_blank" rel="noopener noreferrer">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Order Now
                </Button>
              </a>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Menu 🍽️
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our delicious selection of pizzas, burgers, and nuggets
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="pizza" className="flex items-center gap-2">
              <Pizza className="w-4 h-4" />
              Pizza
            </TabsTrigger>
            <TabsTrigger value="burgers" className="flex items-center gap-2">
              <Beef className="w-4 h-4" />
              Burgers
            </TabsTrigger>
            <TabsTrigger value="nuggets" className="flex items-center gap-2">
              <Drumstick className="w-4 h-4" />
              Nuggets
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pizza" className="mt-8">
            {renderMenuItems(menuData.pizza)}
          </TabsContent>

          <TabsContent value="burgers" className="mt-8">
            {renderMenuItems(menuData.burgers)}
          </TabsContent>

          <TabsContent value="nuggets" className="mt-8">
            {renderMenuItems(menuData.nuggets)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
