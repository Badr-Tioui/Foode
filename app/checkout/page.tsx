"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Navbar } from "@/app/components/layout/Navbar";
import { Button } from "@/app/components/ui/Button";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [deliveryInfo, setDeliveryInfo] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    instructions: ""
  });
  const [paymentMethod, setPaymentMethod] = useState("card");

  // Mock order data
  const orderSummary = {
    subtotal: 41.97,
    deliveryFee: 3.99,
    tax: 3.36,
    total: 49.32
  };

  const handleInputChange = (field: string, value: string) => {
    setDeliveryInfo({ ...deliveryInfo, [field]: value });
  };

  const handlePlaceOrder = () => {
    console.log("Placing order:", { deliveryInfo, paymentMethod });
    // Place order logic here
  };

  const steps = [
    { number: 1, title: "Delivery", icon: "mdi:truck" },
    { number: 2, title: "Payment", icon: "mdi:credit-card" },
    { number: 3, title: "Review", icon: "mdi:check-circle" }
  ];

  return (
    <div data-editor-id="app/checkout/page.tsx:35:5" className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div data-editor-id="app/checkout/page.tsx:38:7" className="pt-24 px-4 pb-8">
        <div data-editor-id="app/checkout/page.tsx:39:9" className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 data-editor-id="app/checkout/page.tsx:46:13" className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Checkout
            </h1>
            <p data-editor-id="app/checkout/page.tsx:49:13" className="text-gray-600">
              Complete your order in just a few steps
            </p>
          </motion.div>

          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div data-editor-id="app/checkout/page.tsx:60:13" className="flex items-center justify-center space-x-4 md:space-x-8">
              {steps.map((stepItem, index) => (
                <div data-editor-id="app/checkout/page.tsx:62:17" key={stepItem.number} className="flex items-center">
                  <div data-editor-id="app/checkout/page.tsx:63:19" className="flex items-center">
                    <div data-editor-id="app/checkout/page.tsx:64:21" className={`                      flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors                      ${                        step >= stepItem.number                           ? "bg-orange-500 border-orange-500 text-white"                           : "bg-white border-gray-300 text-gray-400"                      }                    `}>                      <Icon data-editor-id="app/checkout/page.tsx:72:23" icon={stepItem.icon} className="text-lg" />
                    </div>
                    <span data-editor-id="app/checkout/page.tsx:74:21" className={`\n                      ml-2 text-sm font-medium\n                      ${step >= stepItem.number ? "text-orange-500" : "text-gray-400"}                    `}>                      {stepItem.title}                    </span>
                  </div>
                  {index < steps.length - 1 && (                    <div data-editor-id="app/checkout/page.tsx:82:21" className="w-8 md:w-16 h-px bg-gray-300 ml-4"></div>                  )}                </div>              ))}            </div>
          </motion.div>

          <div data-editor-id="app/checkout/page.tsx:89:11" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div data-editor-id="app/checkout/page.tsx:91:13" className="lg:col-span-2">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-2xl p-6 shadow-lg"
                >
                  <h2 data-editor-id="app/checkout/page.tsx:99:19" className="text-xl font-semibold text-gray-800 mb-6">Delivery Information</h2>
                  
                  <div data-editor-id="app/checkout/page.tsx:101:19" className="space-y-4">
                    <div data-editor-id="app/checkout/page.tsx:102:21" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div data-editor-id="app/checkout/page.tsx:103:23">
                        <label data-editor-id="app/checkout/page.tsx:104:25" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input data-editor-id="app/checkout/page.tsx:105:25"                          type="text"                          value={deliveryInfo.fullName}                          onChange={(e) => handleInputChange("fullName", e.target.value)}                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"                          placeholder="Enter your full name"                        />
                      </div>
                      <div data-editor-id="app/checkout/page.tsx:112:23">
                        <label data-editor-id="app/checkout/page.tsx:113:25" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <input data-editor-id="app/checkout/page.tsx:114:25"                          type="tel"                          value={deliveryInfo.phone}                          onChange={(e) => handleInputChange("phone", e.target.value)}                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"                          placeholder="Enter your phone number"                        />
                      </div>
                    </div>

                    <div data-editor-id="app/checkout/page.tsx:123:21">
                      <label data-editor-id="app/checkout/page.tsx:124:23" className="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
                      <input data-editor-id="app/checkout/page.tsx:125:23"                        type="text"                        value={deliveryInfo.address}                        onChange={(e) => handleInputChange("address", e.target.value)}                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"                        placeholder="Enter your street address"                      />
                    </div>

                    <div data-editor-id="app/checkout/page.tsx:133:21" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div data-editor-id="app/checkout/page.tsx:134:23">
                        <label data-editor-id="app/checkout/page.tsx:135:25" className="block text-sm font-medium text-gray-700 mb-2">City</label>
                        <input data-editor-id="app/checkout/page.tsx:136:25"                          type="text"                          value={deliveryInfo.city}                          onChange={(e) => handleInputChange("city", e.target.value)}                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"                          placeholder="Enter your city"                        />
                      </div>
                      <div data-editor-id="app/checkout/page.tsx:143:23">
                        <label data-editor-id="app/checkout/page.tsx:144:25" className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                        <input data-editor-id="app/checkout/page.tsx:145:25"                          type="text"                          value={deliveryInfo.zipCode}                          onChange={(e) => handleInputChange("zipCode", e.target.value)}                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"                          placeholder="Enter ZIP code"                        />
                      </div>
                    </div>

                    <div data-editor-id="app/checkout/page.tsx:154:21">
                      <label data-editor-id="app/checkout/page.tsx:155:23" className="block text-sm font-medium text-gray-700 mb-2">Delivery Instructions (Optional)</label>
                      <textarea data-editor-id="app/checkout/page.tsx:156:23"                        value={deliveryInfo.instructions}                        onChange={(e) => handleInputChange("instructions", e.target.value)}                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"                        rows={3}                        placeholder="Any special delivery instructions..."                      ></textarea>
                    </div>
                  </div>

                  <div data-editor-id="app/checkout/page.tsx:166:19" className="flex justify-end mt-6">
                    <Button data-editor-id="app/checkout/page.tsx:167:21" variant="primary" onClick={() => setStep(2)}>                      Continue to Payment                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-2xl p-6 shadow-lg"
                >
                  <h2 data-editor-id="app/checkout/page.tsx:180:19" className="text-xl font-semibold text-gray-800 mb-6">Payment Method</h2>
                  
                  <div data-editor-id="app/checkout/page.tsx:182:19" className="space-y-4">
                    {/* Credit Card */}
                    <div data-editor-id="app/checkout/page.tsx:184:21" className={`p-4 border-2 rounded-xl cursor-pointer transition-colors ${                      paymentMethod === "card" ? "border-orange-500 bg-orange-50" : "border-gray-200"                    }`} onClick={() => setPaymentMethod("card")}>                      <div data-editor-id="app/checkout/page.tsx:187:23" className="flex items-center space-x-3">
                        <Icon data-editor-id="app/checkout/page.tsx:188:25" icon="mdi:credit-card" className={`text-2xl ${                          paymentMethod === "card" ? "text-orange-500" : "text-gray-400"                        }`} />                        <div data-editor-id="app/checkout/page.tsx:191:25">
                          <h3 data-editor-id="app/checkout/page.tsx:192:27" className="font-semibold text-gray-800">Credit/Debit Card</h3>
                          <p data-editor-id="app/checkout/page.tsx:193:27" className="text-sm text-gray-600">Pay with your card securely</p>
                        </div>
                      </div>
                    </div>

                    {/* Digital Wallet */}
                    <div data-editor-id="app/checkout/page.tsx:199:21" className={`p-4 border-2 rounded-xl cursor-pointer transition-colors ${                      paymentMethod === "wallet" ? "border-orange-500 bg-orange-50" : "border-gray-200"                    }`} onClick={() => setPaymentMethod("wallet")}>                      <div data-editor-id="app/checkout/page.tsx:202:23" className="flex items-center space-x-3">
                        <Icon data-editor-id="app/checkout/page.tsx:203:25" icon="mdi:wallet" className={`text-2xl ${                          paymentMethod === "wallet" ? "text-orange-500" : "text-gray-400"                        }`} />                       <div data-editor-id="app/checkout/page.tsx:206:25">
                          <h3 data-editor-id="app/checkout/page.tsx:207:27" className="font-semibold text-gray-800">Digital Wallet</h3>
                          <p data-editor-id="app/checkout/page.tsx:208:27" className="text-sm text-gray-600">Pay with Apple Pay, Google Pay</p>
                        </div>
                      </div>
                    </div>

                    {/* Cash on Delivery */}
                    <div data-editor-id="app/checkout/page.tsx:214:21" className={`p-4 border-2 rounded-xl cursor-pointer transition-colors ${                      paymentMethod === "cash" ? "border-orange-500 bg-orange-50" : "border-gray-200"                    }`} onClick={() => setPaymentMethod("cash")}>                      <div data-editor-id="app/checkout/page.tsx:217:23" className="flex items-center space-x-3">
                        <Icon data-editor-id="app/checkout/page.tsx:218:25" icon="mdi:cash" className={`text-2xl ${                          paymentMethod === "cash" ? "text-orange-500" : "text-gray-400"                        }`} />                        <div data-editor-id="app/checkout/page.tsx:221:25">
                          <h3 data-editor-id="app/checkout/page.tsx:222:27" className="font-semibold text-gray-800">Cash on Delivery</h3>
                          <p data-editor-id="app/checkout/page.tsx:223:27" className="text-sm text-gray-600">Pay when your order arrives</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div data-editor-id="app/checkout/page.tsx:229:19" className="flex justify-between mt-6">
                    <Button data-editor-id="app/checkout/page.tsx:230:21" variant="ghost" onClick={() => setStep(1)}>                      Back                   </Button>
                    <Button data-editor-id="app/checkout/page.tsx:233:21" variant="primary" onClick={() => setStep(3)}>                      Review Order                   </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-2xl p-6 shadow-lg"
                >
                  <h2 data-editor-id="app/checkout/page.tsx:246:19" className="text-xl font-semibold text-gray-800 mb-6">Review Your Order</h2>
                  
                  {/* Delivery Info Review */}
                  <div data-editor-id="app/checkout/page.tsx:249:19" className="mb-6 p-4 bg-gray-50 rounded-xl">
                    <h3 data-editor-id="app/checkout/page.tsx:250:21" className="font-semibold text-gray-800 mb-2">Delivery Address</h3>
                    <p data-editor-id="app/checkout/page.tsx:251:21" className="text-gray-600">
                      {deliveryInfo.fullName || "Please fill in delivery information"}<br data-editor-id="app/checkout/page.tsx:252:65" />
                      {deliveryInfo.address && `${deliveryInfo.address}, `}
                      {deliveryInfo.city && `${deliveryInfo.city}, `}
                      {deliveryInfo.zipCode}
                    </p>
                    {deliveryInfo.phone && (                      <p data-editor-id="app/checkout/page.tsx:257:23" className="text-gray-600 mt-1">Phone: {deliveryInfo.phone}</p>                    )}                  </div>

                  {/* Payment Method Review */}
                  <div data-editor-id="app/checkout/page.tsx:262:19" className="mb-6 p-4 bg-gray-50 rounded-xl">
                    <h3 data-editor-id="app/checkout/page.tsx:263:21" className="font-semibold text-gray-800 mb-2">Payment Method</h3>
                    <p data-editor-id="app/checkout/page.tsx:264:21" className="text-gray-600 capitalize">{paymentMethod === "card" ? "Credit/Debit Card" : paymentMethod === "wallet" ? "Digital Wallet" : "Cash on Delivery"}</p>
                  </div>

                  <div data-editor-id="app/checkout/page.tsx:267:19" className="flex justify-between">
                    <Button data-editor-id="app/checkout/page.tsx:268:21" variant="ghost" onClick={() => setStep(2)}>\n                      Back\n                    </Button>
                    <Button data-editor-id="app/checkout/page.tsx:271:21"                      variant="primary"                      size="lg"                      onClick={handlePlaceOrder}                      icon={<Icon icon="mdi:check" />}                      className="px-8"                    >                      Place Order                    </Button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div data-editor-id="app/checkout/page.tsx:289:15" className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
                <h2 data-editor-id="app/checkout/page.tsx:290:17" className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h2>
                
                <div data-editor-id="app/checkout/page.tsx:292:17" className="space-y-3 mb-4">
                  <div data-editor-id="app/checkout/page.tsx:293:19" className="flex justify-between">
                    <span data-editor-id="app/checkout/page.tsx:294:21" className="text-gray-600">Subtotal</span>
                    <span data-editor-id="app/checkout/page.tsx:295:21" className="font-medium">${orderSummary.subtotal}</span>
                  </div>
                  <div data-editor-id="app/checkout/page.tsx:297:19" className="flex justify-between">
                    <span data-editor-id="app/checkout/page.tsx:298:21" className="text-gray-600">Delivery Fee</span>
                    <span data-editor-id="app/checkout/page.tsx:299:21" className="font-medium">${orderSummary.deliveryFee}</span>
                  </div>
                  <div data-editor-id="app/checkout/page.tsx:301:19" className="flex justify-between">
                    <span data-editor-id="app/checkout/page.tsx:302:21" className="text-gray-600">Tax</span>
                    <span data-editor-id="app/checkout/page.tsx:303:21" className="font-medium">${orderSummary.tax}</span>
                  </div>
                </div>

                <div data-editor-id="app/checkout/page.tsx:307:17" className="border-t border-gray-200 pt-4">
                  <div data-editor-id="app/checkout/page.tsx:308:19" className="flex justify-between items-center">
                    <span data-editor-id="app/checkout/page.tsx:309:21" className="text-xl font-semibold text-gray-800">Total</span>
                    <span data-editor-id="app/checkout/page.tsx:310:21" className="text-2xl font-bold text-orange-500">${orderSummary.total}</span>
                  </div>
                </div>

                <div data-editor-id="app/checkout/page.tsx:314:17" className="mt-6 p-4 bg-green-50 rounded-xl">
                  <div data-editor-id="app/checkout/page.tsx:315:19" className="flex items-center space-x-2 text-green-600">
                    <Icon data-editor-id="app/checkout/page.tsx:316:21" icon="mdi:clock-fast" />
                    <span data-editor-id="app/checkout/page.tsx:317:21" className="text-sm font-medium">Estimated delivery: 25-35 min</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}