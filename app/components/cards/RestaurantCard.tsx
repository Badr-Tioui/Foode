"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { Restaurant } from "@/app/data/sampleData";

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick?: () => void;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, onClick }) => {
  return (
    <div
      className="cursor-pointer group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
      onClick={onClick}
    >
      <div data-editor-id="app/components/cards/RestaurantCard.tsx:16:7" className="relative h-48 overflow-hidden">
        <img 
          data-editor-id="app/components/cards/RestaurantCard.tsx:17:9"
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div data-editor-id="app/components/cards/RestaurantCard.tsx:22:9" className="absolute top-3 right-3">
          <div data-editor-id="app/components/cards/RestaurantCard.tsx:23:11" className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1">
            <Icon data-editor-id="app/components/cards/RestaurantCard.tsx:24:13" icon="mdi:star" className="text-yellow-500 text-sm" />
            <span data-editor-id="app/components/cards/RestaurantCard.tsx:25:13" className="text-sm font-medium text-gray-800">{restaurant.rating}</span>
          </div>
        </div>
      </div>

      <div data-editor-id="app/components/cards/RestaurantCard.tsx:30:7" className="p-4">
        <h3 data-editor-id="app/components/cards/RestaurantCard.tsx:31:9" className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-orange-500 transition-colors">
          {restaurant.name}
        </h3>
        <p data-editor-id="app/components/cards/RestaurantCard.tsx:34:9" className="text-gray-600 text-sm mb-3">{restaurant.category}</p>

        <div data-editor-id="app/components/cards/RestaurantCard.tsx:36:9" className="flex items-center justify-between">
          <div data-editor-id="app/components/cards/RestaurantCard.tsx:37:11" className="flex items-center space-x-3">
            <div data-editor-id="app/components/cards/RestaurantCard.tsx:38:13" className="flex items-center space-x-1">
              <Icon data-editor-id="app/components/cards/RestaurantCard.tsx:39:15" icon="mdi:clock-outline" className="text-gray-400 text-sm" />
              <span data-editor-id="app/components/cards/RestaurantCard.tsx:40:15" className="text-sm text-gray-600">{restaurant.deliveryTime}</span>
            </div>
            <div data-editor-id="app/components/cards/RestaurantCard.tsx:42:13" className="flex items-center space-x-1">
              <Icon data-editor-id="app/components/cards/RestaurantCard.tsx:43:15" icon="solar:delivery-linear" className="text-gray-400 text-sm" />
              <span data-editor-id="app/components/cards/RestaurantCard.tsx:44:15" className="text-sm text-gray-600">${restaurant.deliveryFee}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};