"use client";

import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Button } from "@/app/components/ui/Button";

export const FeaturedOffers = () => {
  return (
    <section data-editor-id="app/components/sections/FeaturedOffers.tsx:9:5" className="py-16 px-4 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500">
      <div data-editor-id="app/components/sections/FeaturedOffers.tsx:10:7" className="max-w-7xl mx-auto">
        <div data-editor-id="app/components/sections/FeaturedOffers.tsx:11:9" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Offer */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
          >
            <div data-editor-id="app/components/sections/FeaturedOffers.tsx:21:13" className="flex items-center mb-4">
              <div data-editor-id="app/components/sections/FeaturedOffers.tsx:22:15" className="bg-yellow-400 p-2 rounded-full mr-3">
                <Icon data-editor-id="app/components/sections/FeaturedOffers.tsx:23:17" icon="mdi:percent" className="text-orange-600 text-xl" />
              </div>
              <span data-editor-id="app/components/sections/FeaturedOffers.tsx:25:15" className="bg-yellow-400 text-orange-600 px-3 py-1 rounded-full text-sm font-semibold">
                LIMITED TIME
              </span>
            </div>
            
            <h3 data-editor-id="app/components/sections/FeaturedOffers.tsx:30:13" className="text-3xl md:text-4xl font-bold text-white mb-4">
              50% OFF
            </h3>
            <h4 data-editor-id="app/components/sections/FeaturedOffers.tsx:33:13" className="text-xl font-semibold text-white/90 mb-3">
              On Your First Order
            </h4>
            <p data-editor-id="app/components/sections/FeaturedOffers.tsx:36:13" className="text-white/80 mb-6 leading-relaxed">
              Welcome to Foody! Get 50% off on your first order. 
              Minimum order value $25. Valid for new customers only.
            </p>
            
            <Button data-editor-id="app/components/sections/FeaturedOffers.tsx:41:13"              variant="secondary"              size="lg"              icon={<Icon icon="mdi:arrow-right" />}              className="bg-white text-orange-500 hover:bg-gray-50"            >              Claim Offer            </Button>
          </motion.div>

          {/* Secondary Offers */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Free Delivery */}
            <div data-editor-id="app/components/sections/FeaturedOffers.tsx:58:13" className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div data-editor-id="app/components/sections/FeaturedOffers.tsx:59:15" className="flex items-center space-x-4">
                <div data-editor-id="app/components/sections/FeaturedOffers.tsx:60:17" className="bg-green-400 p-3 rounded-2xl">
                  <Icon data-editor-id="app/components/sections/FeaturedOffers.tsx:61:19" icon="solar:delivery-bold" className="text-white text-2xl" />
                </div>
                <div data-editor-id="app/components/sections/FeaturedOffers.tsx:63:17">
                  <h4 data-editor-id="app/components/sections/FeaturedOffers.tsx:64:19" className="text-white font-semibold text-lg">Free Delivery</h4>
                  <p data-editor-id="app/components/sections/FeaturedOffers.tsx:65:19" className="text-white/80 text-sm">On orders over $30</p>
                </div>
              </div>
            </div>

            {/* Happy Hour */}
            <div data-editor-id="app/components/sections/FeaturedOffers.tsx:70:13" className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div data-editor-id="app/components/sections/FeaturedOffers.tsx:71:15" className="flex items-center space-x-4">
                <div data-editor-id="app/components/sections/FeaturedOffers.tsx:72:17" className="bg-purple-400 p-3 rounded-2xl">
                  <Icon data-editor-id="app/components/sections/FeaturedOffers.tsx:73:19" icon="mdi:clock-fast" className="text-white text-2xl" />
                </div>
                <div data-editor-id="app/components/sections/FeaturedOffers.tsx:75:17">
                  <h4 data-editor-id="app/components/sections/FeaturedOffers.tsx:76:19" className="text-white font-semibold text-lg">Happy Hour</h4>
                  <p data-editor-id="app/components/sections/FeaturedOffers.tsx:77:19" className="text-white/80 text-sm">20% off drinks 4-6 PM</p>
                </div>
              </div>
            </div>

            {/* Weekend Special */}
            <div data-editor-id="app/components/sections/FeaturedOffers.tsx:82:13" className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div data-editor-id="app/components/sections/FeaturedOffers.tsx:83:15" className="flex items-center space-x-4">
                <div data-editor-id="app/components/sections/FeaturedOffers.tsx:84:17" className="bg-pink-400 p-3 rounded-2xl">
                  <Icon data-editor-id="app/components/sections/FeaturedOffers.tsx:85:19" icon="mdi:calendar-weekend" className="text-white text-2xl" />
                </div>
                <div data-editor-id="app/components/sections/FeaturedOffers.tsx:87:17">
                  <h4 data-editor-id="app/components/sections/FeaturedOffers.tsx:88:19" className="text-white font-semibold text-lg">Weekend Special</h4>
                  <p data-editor-id="app/components/sections/FeaturedOffers.tsx:89:19" className="text-white/80 text-sm">Buy 2 get 1 free desserts</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};