"use client";

import React from "react";
import { motion } from "framer-motion";
import { CategoryCard } from "@/app/components/cards/CategoryCard";
import { categories } from "@/app/data/sampleData";

export const CategoriesSection = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section data-editor-id="app/components/sections/CategoriesSection.tsx:22:5" className="py-16 px-4 bg-gray-50">
      <div data-editor-id="app/components/sections/CategoriesSection.tsx:23:7" className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 data-editor-id="app/components/sections/CategoriesSection.tsx:32:11" className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Browse by Category
          </h2>
          <p data-editor-id="app/components/sections/CategoriesSection.tsx:35:11" className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover your favorite dishes from our wide selection of cuisines
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {categories.map((category) => (
            <motion.div key={category.id} variants={item}>
              <CategoryCard 
                category={category} 
                onClick={() => console.log(`Selected category: ${category.name}`)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};