"use client";

import React from "react";
import { motion } from "framer-motion";
import { RestaurantCard } from "@/app/components/cards/RestaurantCard";
import { restaurants } from "@/app/data/sampleData";

export const PopularRestaurants = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section data-editor-id="app/components/sections/PopularRestaurants.tsx:22:5" className="py-16 px-4 bg-white">
      <div data-editor-id="app/components/sections/PopularRestaurants.tsx:23:7" className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 data-editor-id="app/components/sections/PopularRestaurants.tsx:32:11" className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Popular Restaurants
          </h2>
          <p data-editor-id="app/components/sections/PopularRestaurants.tsx:35:11" className="text-gray-600 text-lg max-w-2xl mx-auto">
            Top-rated restaurants loved by our customers
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {restaurants.map((restaurant) => (
            <motion.div key={restaurant.id} variants={item}>
              <RestaurantCard 
                restaurant={restaurant} 
                onClick={() => console.log(`Selected restaurant: ${restaurant.name}`)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};