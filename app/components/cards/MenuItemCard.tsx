"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Button } from "@/app/components/ui/Button";
import { MenuItem } from "@/app/data/sampleData";

interface MenuItemCardProps {
  menuItem: MenuItem;
  onAddToCart?: (item: MenuItem) => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ menuItem, onAddToCart }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      <div data-editor-id="app/components/cards/MenuItemCard.tsx:20:7" className="relative h-48 overflow-hidden">
        <img data-editor-id="app/components/cards/MenuItemCard.tsx:21:9"          src={menuItem.image}          alt={menuItem.name}          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"        />
        <div data-editor-id="app/components/cards/MenuItemCard.tsx:26:9" className="absolute top-3 left-3">
          <div data-editor-id="app/components/cards/MenuItemCard.tsx:27:11" className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1">
            <Icon data-editor-id="app/components/cards/MenuItemCard.tsx:28:13" icon="mdi:star" className="text-yellow-500 text-sm" />
            <span data-editor-id="app/components/cards/MenuItemCard.tsx:29:13" className="text-sm font-medium text-gray-800">{menuItem.rating}</span>
          </div>
        </div>
        <div data-editor-id="app/components/cards/MenuItemCard.tsx:32:9" className="absolute top-3 right-3">
          <button data-editor-id="app/components/cards/MenuItemCard.tsx:33:11" className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
            <Icon data-editor-id="app/components/cards/MenuItemCard.tsx:34:13" icon="mdi:heart-outline" className="text-gray-600 hover:text-red-500 text-lg" />
          </button>
        </div>
      </div>

      <div data-editor-id="app/components/cards/MenuItemCard.tsx:39:7" className="p-4">
        <div data-editor-id="app/components/cards/MenuItemCard.tsx:40:9" className="mb-3">
          <h3 data-editor-id="app/components/cards/MenuItemCard.tsx:41:11" className="text-lg font-semibold text-gray-800 mb-1 hover:text-orange-500 transition-colors">
            {menuItem.name}
          </h3>
          <p data-editor-id="app/components/cards/MenuItemCard.tsx:44:11" className="text-gray-600 text-sm line-clamp-2">{menuItem.description}</p>
        </div>

        <div data-editor-id="app/components/cards/MenuItemCard.tsx:47:9" className="flex items-center justify-between">
          <div data-editor-id="app/components/cards/MenuItemCard.tsx:48:11" className="flex flex-col">
            <span data-editor-id="app/components/cards/MenuItemCard.tsx:49:13" className="text-2xl font-bold text-orange-500">${menuItem.price}</span>
            <span data-editor-id="app/components/cards/MenuItemCard.tsx:50:13" className="text-xs text-gray-500 capitalize">{menuItem.category}</span>
          </div>

          <Button data-editor-id="app/components/cards/MenuItemCard.tsx:53:11"            variant="primary"           size="sm"            onClick={() => onAddToCart?.(menuItem)}            icon={<Icon icon="mdi:cart-plus" />}            className="font-medium"          >            Add          </Button>
        </div>
      </div>
    </motion.div>
  );
};