"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { Button } from "@/app/components/ui/Button";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartCount = 3; // Mock cart count

  return (
    <nav data-editor-id="app/components/layout/Navbar.tsx:11:5" className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div data-editor-id="app/components/layout/Navbar.tsx:12:7" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-editor-id="app/components/layout/Navbar.tsx:13:9" className="flex justify-between items-center h-16">
          {/* Logo */}
          <div data-editor-id="app/components/layout/Navbar.tsx:15:11" className="flex items-center space-x-2">
            <div data-editor-id="app/components/layout/Navbar.tsx:16:13" className="bg-orange-500 p-2 rounded-2xl">
              <Icon data-editor-id="app/components/layout/Navbar.tsx:17:15" icon="material-symbols:restaurant" className="text-white text-xl" />
            </div>
            <span data-editor-id="app/components/layout/Navbar.tsx:19:13" className="text-2xl font-bold text-gray-800">Foody</span>
          </div>

          {/* Desktop Navigation */}
          <div data-editor-id="app/components/layout/Navbar.tsx:23:11" className="hidden md:flex items-center space-x-8">
            <span data-editor-id="app/components/layout/Navbar.tsx:24:13" className="text-gray-600 hover:text-orange-500 transition-colors font-medium cursor-pointer">
              Home
            </span>
            <span data-editor-id="app/components/layout/Navbar.tsx:27:13" className="text-gray-600 hover:text-orange-500 transition-colors font-medium cursor-pointer">
              Menu
            </span>
            <span data-editor-id="app/components/layout/Navbar.tsx:30:13" className="text-gray-600 hover:text-orange-500 transition-colors font-medium cursor-pointer">
              Restaurants
            </span>
            <span data-editor-id="app/components/layout/Navbar.tsx:33:13" className="text-gray-600 hover:text-orange-500 transition-colors font-medium cursor-pointer">
              About
            </span>
          </div>

          {/* Search Bar */}
          <div data-editor-id="app/components/layout/Navbar.tsx:38:11" className="hidden md:flex flex-1 max-w-md mx-8">
            <div data-editor-id="app/components/layout/Navbar.tsx:39:13" className="relative w-full">
              <input 
                data-editor-id="app/components/layout/Navbar.tsx:40:15"
                type="text"
                placeholder="Search for restaurants or dishes..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-gray-50"
              />
              <Icon data-editor-id="app/components/layout/Navbar.tsx:45:15" icon="mdi:magnify" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            </div>
          </div>

          {/* Right Side - Cart & Profile */}
          <div data-editor-id="app/components/layout/Navbar.tsx:50:11" className="hidden md:flex items-center space-x-4">
            {/* Cart */}
            <button data-editor-id="app/components/layout/Navbar.tsx:52:13" className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors">
              <Icon data-editor-id="app/components/layout/Navbar.tsx:53:15" icon="mdi:cart" className="text-2xl" />
              {cartCount > 0 && (
                <span data-editor-id="app/components/layout/Navbar.tsx:55:17" className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile Dropdown */}
            <div data-editor-id="app/components/layout/Navbar.tsx:62:13" className="relative">
              <button data-editor-id="app/components/layout/Navbar.tsx:63:15" className="flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors">
                <img data-editor-id="app/components/layout/Navbar.tsx:64:17"
                  src="https://i.pravatar.cc/32?u=user"
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
                <Icon data-editor-id="app/components/layout/Navbar.tsx:69:17" icon="mdi:chevron-down" />
              </button>
            </div>

            {/* Login/Signup */}
            <Button data-editor-id="app/components/layout/Navbar.tsx:74:13" variant="primary" size="sm">
              Sign In
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button data-editor-id="app/components/layout/Navbar.tsx:80:11"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-orange-500 transition-colors"
          >
            <Icon data-editor-id="app/components/layout/Navbar.tsx:84:13" icon={isMenuOpen ? "mdi:close" : "mdi:menu"} className="text-2xl" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div data-editor-id="app/components/layout/Navbar.tsx:90:11" className="md:hidden py-4 border-t border-gray-200 bg-white">
            <div data-editor-id="app/components/layout/Navbar.tsx:91:13" className="flex flex-col space-y-4">
              {/* Search Bar Mobile */}
              <div data-editor-id="app/components/layout/Navbar.tsx:93:15" className="relative">
                <input data-editor-id="app/components/layout/Navbar.tsx:94:17"
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-gray-50"
                />
                <Icon data-editor-id="app/components/layout/Navbar.tsx:99:17" icon="mdi:magnify" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>

              {/* Navigation Links */}
              <span data-editor-id="app/components/layout/Navbar.tsx:103:15" className="text-gray-600 hover:text-orange-500 transition-colors font-medium py-2 cursor-pointer">
                Home
              </span>
              <span data-editor-id="app/components/layout/Navbar.tsx:106:15" className="text-gray-600 hover:text-orange-500 transition-colors font-medium py-2 cursor-pointer">
                Menu
              </span>
              <span data-editor-id="app/components/layout/Navbar.tsx:109:15" className="text-gray-600 hover:text-orange-500 transition-colors font-medium py-2 cursor-pointer">
                Restaurants
              </span>
              <span data-editor-id="app/components/layout/Navbar.tsx:112:15" className="text-gray-600 hover:text-orange-500 transition-colors font-medium py-2 cursor-pointer">
                About
              </span>

              {/* Mobile Cart & Profile */}
              <div data-editor-id="app/components/layout/Navbar.tsx:117:15" className="flex items-center justify-between pt-4 border-t border-gray-200">
                <button data-editor-id="app/components/layout/Navbar.tsx:118:17" className="flex items-center space-x-2 text-gray-600 hover:text-orange-500">
                  <Icon data-editor-id="app/components/layout/Navbar.tsx:119:19" icon="mdi:cart" className="text-xl" />
                  <span data-editor-id="app/components/layout/Navbar.tsx:120:19">Cart ({cartCount})</span>
                </button>
                <Button data-editor-id="app/components/layout/Navbar.tsx:122:17" variant="primary" size="sm">
                  Sign In
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};