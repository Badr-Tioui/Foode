"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Navbar } from "@/app/components/layout/Navbar";
import { MenuItemCard } from "@/app/components/cards/MenuItemCard";
import { Button } from "@/app/components/ui/Button";
import { menuItems, MenuItem, categories } from "@/app/data/sampleData";

export default function MenuPage() {
  const [filteredItems, setFilteredItems] = useState(menuItems);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const handleCategoryFilter = (categoryName: string) => {
    setSelectedCategory(categoryName);
    if (categoryName === "All") {
      setFilteredItems(menuItems);
    } else {
      setFilteredItems(menuItems.filter(item => item.category === categoryName));
    }
  };

  const handleSort = (newSortBy: string) => {
    setSortBy(newSortBy);
    const sorted = [...filteredItems].sort((a, b) => {
      switch (newSortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });
    setFilteredItems(sorted);
  };

  const handleAddToCart = (item: MenuItem) => {
    console.log("Adding to cart:", item);
    // Add to cart logic here
  };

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
    <div data-editor-id="app/menu/page.tsx:53:5" className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div data-editor-id="app/menu/page.tsx:56:7" className="pt-24 px-4">
        <div data-editor-id="app/menu/page.tsx:57:9" className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 data-editor-id="app/menu/page.tsx:64:13" className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Our Menu
            </h1>
            <p data-editor-id="app/menu/page.tsx:67:13" className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover delicious dishes from our extensive menu collection
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg mb-8"
          >
            <div data-editor-id="app/menu/page.tsx:79:13" className="flex flex-col lg:flex-row gap-6">
              {/* Category Filter */}
              <div data-editor-id="app/menu/page.tsx:81:15" className="flex-1">
                <h3 data-editor-id="app/menu/page.tsx:82:17" className="text-sm font-semibold text-gray-700 mb-3">Filter by Category</h3>
                <div data-editor-id="app/menu/page.tsx:83:17" className="flex flex-wrap gap-2">
                  <button data-editor-id="app/menu/page.tsx:84:19"                    onClick={() => handleCategoryFilter("All")}                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${                      selectedCategory === "All"                         ? "bg-orange-500 text-white"                         : "bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-600"                    }`}                  >                    All                  </button>
                  {categories.map((category) => (
                    <button data-editor-id="app/menu/page.tsx:94:21"                      key={category.id}                      onClick={() => handleCategoryFilter(category.name)}                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${                        selectedCategory === category.name                           ? "bg-orange-500 text-white"                           : "bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-600"                      }`}                    >                      {category.name}                    </button>                  ))}                </div>
              </div>

              {/* Sort & View Controls */}
              <div data-editor-id="app/menu/page.tsx:108:15" className="flex items-center gap-4">
                {/* Sort Dropdown */}
                <div data-editor-id="app/menu/page.tsx:110:17" className="relative">
                  <select data-editor-id="app/menu/page.tsx:111:19"                    value={sortBy}                    onChange={(e) => handleSort(e.target.value)}                    className="appearance-none bg-gray-100 border border-gray-200 rounded-xl px-4 py-2 pr-8 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500"                  >                    <option data-editor-id="app/menu/page.tsx:116:21" value="name">Sort by Name</option>
                    <option data-editor-id="app/menu/page.tsx:117:21" value="price-low">Price: Low to High</option>
                    <option data-editor-id="app/menu/page.tsx:118:21" value="price-high">Price: High to Low</option>
                    <option data-editor-id="app/menu/page.tsx:119:21" value="rating">Highest Rated</option>
                  </select>
                  <Icon data-editor-id="app/menu/page.tsx:121:19" icon="mdi:chevron-down" className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {/* View Mode Toggle */}
                <div data-editor-id="app/menu/page.tsx:125:17" className="flex rounded-xl bg-gray-100 p-1">
                  <button data-editor-id="app/menu/page.tsx:126:19"                    onClick={() => setViewMode("grid")}                    className={`p-2 rounded-lg transition-colors ${                      viewMode === "grid" ? "bg-white shadow-sm" : "text-gray-500"                    }`}                  >                    <Icon data-editor-id="app/menu/page.tsx:132:21" icon="mdi:grid" className="text-lg" />
                  </button>
                  <button data-editor-id="app/menu/page.tsx:134:19"                    onClick={() => setViewMode("list")}                    className={`p-2 rounded-lg transition-colors ${                      viewMode === "list" ? "bg-white shadow-sm" : "text-gray-500"                    }`}                  >                    <Icon data-editor-id="app/menu/page.tsx:140:21" icon="mdi:format-list-bulleted" className="text-lg" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <p data-editor-id="app/menu/page.tsx:153:13" className="text-gray-600">
              Showing <span data-editor-id="app/menu/page.tsx:154:23" className="font-semibold text-gray-800">{filteredItems.length}</span> items
              {selectedCategory !== "All" && (                <span data-editor-id="app/menu/page.tsx:156:17"> in <span data-editor-id="app/menu/page.tsx:156:29" className="font-semibold text-orange-500">{selectedCategory}</span></span>              )}            </p>
          </motion.div>

          {/* Menu Items Grid/List */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className={`${              viewMode === "grid"                 ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"                 : "space-y-4"            }`}
          >\n            {filteredItems.map((menuItem, index) => (              <motion.div key={menuItem.id} variants={item}>                <MenuItemCard                   menuItem={menuItem}                   onAddToCart={handleAddToCart}                />              </motion.div>            ))}          </motion.div>

          {/* Empty State */}
          {filteredItems.length === 0 && (            <motion.div              initial={{ opacity: 0 }}              animate={{ opacity: 1 }}              className="text-center py-16"            >              <Icon data-editor-id="app/menu/page.tsx:183:15" icon="mdi:food-off" className="text-6xl text-gray-300 mb-4 mx-auto" />
              <h3 data-editor-id="app/menu/page.tsx:184:15" className="text-xl font-semibold text-gray-600 mb-2">No items found</h3>
              <p data-editor-id="app/menu/page.tsx:185:15" className="text-gray-500 mb-6">Try adjusting your filters or browse all categories</p>
              <Button data-editor-id="app/menu/page.tsx:186:15" variant="primary" onClick={() => handleCategoryFilter("All")}>\n                Show All Items              </Button>
            </motion.div>          )}        </div>
      </div>
    </div>
  );
}