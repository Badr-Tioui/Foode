"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Category } from "@/app/data/sampleData";

interface CategoryCardProps {
  category: Category;
  onClick?: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="cursor-pointer group"
      onClick={onClick}
    >
      <div data-editor-id="app/components/cards/CategoryCard.tsx:19:7" className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:border-orange-200">
        <div data-editor-id="app/components/cards/CategoryCard.tsx:20:9" className="flex flex-col items-center space-y-4">
          <div data-editor-id="app/components/cards/CategoryCard.tsx:21:11" className="bg-gradient-to-br from-orange-400 to-red-500 p-4 rounded-2xl group-hover:from-orange-500 group-hover:to-red-600 transition-all duration-300">
            <Icon data-editor-id="app/components/cards/CategoryCard.tsx:22:13" icon={category.icon} className="text-3xl text-white" />
          </div>
          <h3 data-editor-id="app/components/cards/CategoryCard.tsx:24:11" className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition-colors">
            {category.name}
          </h3>
        </div>
      </div>
    </motion.div>
  );
};      