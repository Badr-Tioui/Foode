"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Navbar } from "@/app/components/layout/Navbar";
import { Button } from "@/app/components/ui/Button";
import { menuItems, MenuItem, CartItem } from "@/app/data/sampleData";

export default function CartPage() {
  // Mock cart items - in real app this would come from state management
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: "1", menuItem: menuItems[0], quantity: 2 },
    { id: "2", menuItem: menuItems[1], quantity: 1 },
    { id: "3", menuItem: menuItems[2], quantity: 3 },
  ]);

  const deliveryFee = 3.99;
  const taxRate = 0.08; // 8% tax

  const subtotal = cartItems.reduce((total, item) => total + (item.menuItem.price * item.quantity), 0);
  const tax = subtotal * taxRate;
  const total = subtotal + deliveryFee + tax; 

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== itemId));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeItem = (itemId: string) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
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
    <div data-editor-id="app/cart/page.tsx:42:5" className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div data-editor-id="app/cart/page.tsx:45:7" className="pt-24 px-4 pb-8">
        <div data-editor-id="app/cart/page.tsx:46:9" className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 data-editor-id="app/cart/page.tsx:53:13" className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
              Your Cart
            </h1>
            <p data-editor-id="app/cart/page.tsx:56:13" className="text-gray-600">
              {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your cart
            </p>
          </motion.div>

          {cartItems.length === 0 ? (
            // Empty Cart State
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Icon data-editor-id="app/cart/page.tsx:67:15" icon="mdi:cart-outline" className="text-6xl text-gray-300 mb-4 mx-auto" />
              <h2 data-editor-id="app/cart/page.tsx:68:15" className="text-2xl font-semibold text-gray-600 mb-2">Your cart is empty</h2>
              <p data-editor-id="app/cart/page.tsx:69:15" className="text-gray-500 mb-6">Add some delicious items from our menu</p>
              <Button data-editor-id="app/cart/page.tsx:70:15" variant="primary" size="lg">
                <a data-editor-id="app/cart/page.tsx:71:17" href="/menu">Browse Menu</a>
              </Button>
            </motion.div>
          ) : (
            <div data-editor-id="app/cart/page.tsx:75:13" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div data-editor-id="app/cart/page.tsx:77:15" className="lg:col-span-2 space-y-4">
                <motion.div
                  variants={container}
                  initial="hidden"
                  animate="show"
                  className="space-y-4"
                >
                  {cartItems.map((cartItem, index) => (
                    <motion.div key={cartItem.id} variants={item}>
                      <div data-editor-id="app/cart/page.tsx:87:23" className="bg-white rounded-2xl p-6 shadow-lg">
                        <div data-editor-id="app/cart/page.tsx:88:25" className="flex items-center space-x-4">
                          {/* Item Image */}
                          <div data-editor-id="app/cart/page.tsx:90:27" className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                            <img data-editor-id="app/cart/page.tsx:91:29"                             src={cartItem.menuItem.image}                           alt={cartItem.menuItem.name}                             className="w-full h-full object-cover"                           />
                          </div>

                          {/* Item Details */}
                          <div data-editor-id="app/cart/page.tsx:98:27" className="flex-1">
                            <h3 data-editor-id="app/cart/page.tsx:99:29" className="text-lg font-semibold text-gray-800 mb-1">
                              {cartItem.menuItem.name}
                            </h3>
                            <p data-editor-id="app/cart/page.tsx:102:29" className="text-gray-600 text-sm mb-2">
                              {cartItem.menuItem.description}
                            </p>
                            <div data-editor-id="app/cart/page.tsx:105:29" className="flex items-center space-x-2">
                              <Icon data-editor-id="app/cart/page.tsx:106:31" icon="mdi:star" className="text-yellow-500 text-sm" />
                              <span data-editor-id="app/cart/page.tsx:107:31" className="text-sm text-gray-600">{cartItem.menuItem.rating}</span>
                            </div>
                          </div>

                          {/* Price */}
                          <div data-editor-id="app/cart/page.tsx:112:27" className="text-right">
                            <div data-editor-id="app/cart/page.tsx:113:29" className="text-xl font-bold text-orange-500">
                              ${(cartItem.menuItem.price * cartItem.quantity).toFixed(2)}
                            </div>
                            <div data-editor-id="app/cart/page.tsx:116:29" className="text-sm text-gray-500">
                              ${cartItem.menuItem.price.toFixed(2)} each
                            </div>
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div data-editor-id="app/cart/page.tsx:123:25" className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                          <div data-editor-id="app/cart/page.tsx:124:27" className="flex items-center space-x-3">
                            <button data-editor-id="app/cart/page.tsx:125:29"                             onClick={() => updateQuantity(cartItem.id, cartItem.quantity - 1)}                              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"                     >                            <Icon data-editor-id="app/cart/page.tsx:129:31" icon="mdi:minus" className="text-gray-600" />
                            </button>
                            <span data-editor-id="app/cart/page.tsx:131:29" className="text-lg font-semibold w-8 text-center">{cartItem.quantity}</span>
                            <button data-editor-id="app/cart/page.tsx:132:29"                              onClick={() => updateQuantity(cartItem.id, cartItem.quantity + 1)}                              className="w-8 h-8 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center transition-colors"                            >                             <Icon data-editor-id="app/cart/page.tsx:136:31" icon="mdi:plus" className="text-white" />
                            </button>
                          </div>

                          <button data-editor-id="app/cart/page.tsx:140:27"                            onClick={() => removeItem(cartItem.id)}                            className="text-red-500 hover:text-red-600 font-medium text-sm transition-colors"                          >                            Remove                         </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="lg:col-span-1"
              >
                <div data-editor-id="app/cart/page.tsx:158:17" className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
                  <h2 data-editor-id="app/cart/page.tsx:159:19" className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h2>
                  
                  <div data-editor-id="app/cart/page.tsx:161:19" className="space-y-3 mb-4">
                    <div data-editor-id="app/cart/page.tsx:162:21" className="flex justify-between">
                      <span data-editor-id="app/cart/page.tsx:163:23" className="text-gray-600">Subtotal</span>
                      <span data-editor-id="app/cart/page.tsx:164:23" className="font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                    <div data-editor-id="app/cart/page.tsx:166:21" className="flex justify-between">
                      <span data-editor-id="app/cart/page.tsx:167:23" className="text-gray-600">Delivery Fee</span>
                      <span data-editor-id="app/cart/page.tsx:168:23" className="font-medium">${deliveryFee.toFixed(2)}</span>
                    </div>
                    <div data-editor-id="app/cart/page.tsx:170:21" className="flex justify-between">
                      <span data-editor-id="app/cart/page.tsx:171:23" className="text-gray-600">Tax</span>
                      <span data-editor-id="app/cart/page.tsx:172:23" className="font-medium">${tax.toFixed(2)}</span>
                    </div>
                  </div>

                  <div data-editor-id="app/cart/page.tsx:176:19" className="border-t border-gray-200 pt-4 mb-6">
                    <div data-editor-id="app/cart/page.tsx:177:21" className="flex justify-between items-center">
                      <span data-editor-id="app/cart/page.tsx:178:23" className="text-xl font-semibold text-gray-800">Total</span>
                      <span data-editor-id="app/cart/page.tsx:179:23" className="text-2xl font-bold text-orange-500">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button data-editor-id="app/cart/page.tsx:183:19"                    variant="primary"                    size="lg"                   className="w-full mb-4"                    icon={<Icon icon="mdi:credit-card" />}                  >                    <a data-editor-id="app/cart/page.tsx:189:21" href="/checkout">Proceed to Checkout</a>
                  </Button>

                  <Button data-editor-id="app/cart/page.tsx:192:19"                    variant="ghost"                    size="lg"                    className="w-full"                 >                    <a data-editor-id="app/cart/page.tsx:197:21" href="/menu">Continue Shopping</a>
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}