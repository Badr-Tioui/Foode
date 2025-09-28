"use client";

import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Button } from "@/app/components/ui/Button";
import { easeInOut } from "framer-motion";

export const HeroSection = () => {
  return (
    <section data-editor-id="app/components/sections/HeroSection.tsx:9:5"       className="relative min-h-screen flex items-center justify-center px-4 pt-16 overflow-hidden"      style={{        backgroundImage: `url('https://storage.googleapis.com/cosmic-generated-assets/backgrounds/4k/cosmic-bg-ww513eaxg.jpg')`,        backgroundSize: 'cover',        backgroundPosition: 'center',        backgroundRepeat: 'no-repeat'      }}    >      {/* Overlay */}
      <div data-editor-id="app/components/sections/HeroSection.tsx:19:7" className="absolute inset-0 bg-black/20"></div>

      <div data-editor-id="app/components/sections/HeroSection.tsx:21:7" className="relative z-10 max-w-6xl mx-auto text-center">
        <motion.div          initial={{ opacity: 0, y: 30 }}          animate={{ opacity: 1, y: 0 }}          transition={{ duration: 0.8 }}          className="space-y-8"        >          {/* Badge */}
          <motion.div            initial={{ opacity: 0, scale: 0.9 }}            animate={{ opacity: 1, scale: 1 }}            transition={{ delay: 0.2, duration: 0.6 }}            className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full border border-orange-200"          >            <Icon data-editor-id="app/components/sections/HeroSection.tsx:35:13" icon="solar:delivery-bold" className="text-orange-500" />
            <span data-editor-id="app/components/sections/HeroSection.tsx:36:13" className="text-sm font-medium text-gray-800">Free delivery on orders over $30</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1            initial={{ opacity: 0, y: 50 }}            animate={{ opacity: 1, y: 0 }}            transition={{ delay: 0.4, duration: 0.8 }}            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"          >            <span data-editor-id="app/components/sections/HeroSection.tsx:46:13" className="block">Delicious Food,</span>            <span data-editor-id="app/components/sections/HeroSection.tsx:47:13" className="block bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">              Delivered Fast            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p            initial={{ opacity: 0, y: 30 }}            animate={{ opacity: 1, y: 0 }}            transition={{ delay: 0.6, duration: 0.6 }}            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light"          >            <span data-editor-id="app/components/sections/HeroSection.tsx:59:13">Discover amazing dishes from top restaurants near you.</span>            <span data-editor-id="app/components/sections/HeroSection.tsx:60:13" className="block mt-2">Order now and get it delivered in minutes!</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div            initial={{ opacity: 0, y: 30 }}            animate={{ opacity: 1, y: 0 }}            transition={{ delay: 0.8, duration: 0.6 }}            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"          >            <Button data-editor-id="app/components/sections/HeroSection.tsx:70:13"              variant="primary"              size="lg"              icon={<Icon icon="solar:delivery-bold" />}              className="text-lg px-12 py-4 shadow-2xl hover:shadow-orange-500/25"            >              Order Now            </Button>
            
            <Button data-editor-id="app/components/sections/HeroSection.tsx:79:13"              variant="secondary"              size="lg"              icon={<Icon icon="mdi:play-circle-outline" />}              className="text-lg px-12 py-4 bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"            >              Watch Demo            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div            initial={{ opacity: 0, y: 30 }}            animate={{ opacity: 1, y: 0 }}            transition={{ delay: 1, duration: 0.6 }}            className="flex flex-wrap justify-center gap-8 pt-12"          >            <div data-editor-id="app/components/sections/HeroSection.tsx:94:13" className="text-center">
              <div data-editor-id="app/components/sections/HeroSection.tsx:95:15" className="text-3xl font-bold text-white">500+</div>
              <div data-editor-id="app/components/sections/HeroSection.tsx:96:15" className="text-white/80 font-light">Restaurants</div>
            </div>
            <div data-editor-id="app/components/sections/HeroSection.tsx:98:13" className="text-center">
              <div data-editor-id="app/components/sections/HeroSection.tsx:99:15" className="text-3xl font-bold text-white">10K+</div>
              <div data-editor-id="app/components/sections/HeroSection.tsx:100:15" className="text-white/80 font-light">Happy Customers</div>
            </div>
            <div data-editor-id="app/components/sections/HeroSection.tsx:102:13" className="text-center">
              <div data-editor-id="app/components/sections/HeroSection.tsx:103:15" className="text-3xl font-bold text-white">15 min</div>
              <div data-editor-id="app/components/sections/HeroSection.tsx:104:15" className="text-white/80 font-light">Avg Delivery</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Food Icons */}
      <motion.div        initial={{ opacity: 0 }}        animate={{ opacity: 1 }}        transition={{ delay: 1.2, duration: 1 }}        className="absolute inset-0 pointer-events-none"      >\n        {/* Pizza */}
        <motion.div          animate={{ y: [0, -20, 0] }}          transition={{ repeat: Infinity, duration: 4, ease: easeInOut }}          className="absolute top-1/4 left-1/4 text-6xl opacity-20"        >          <Icon data-editor-id="app/components/sections/HeroSection.tsx:121:11" icon="mdi:pizza" className="text-yellow-400" />
        </motion.div>                {/* Burger */}
        <motion.div          animate={{ y: [0, 15, 0] }}          transition={{ repeat: Infinity, duration: 5, ease: easeInOut, delay: 1 }}          className="absolute top-1/3 right-1/4 text-5xl opacity-20"        >          <Icon data-editor-id="app/components/sections/HeroSection.tsx:129:11" icon="mdi:burger" className="text-orange-400" />
        </motion.div>                {/* Sushi */}
        <motion.div          animate={{ y: [0, -15, 0] }}          transition={{ repeat: Infinity, duration: 6, ease: easeInOut , delay: 2 }}          className="absolute bottom-1/3 left-1/3 text-4xl opacity-20"        >          <Icon data-editor-id="app/components/sections/HeroSection.tsx:137:11" icon="lucide-lab:sushi" className="text-green-400" />
        </motion.div>
      </motion.div>
    </section>
  );
};