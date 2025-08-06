import React from "react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

const HeroSection = ({
  title = "Meet Your AI Ticket Assistant",
  subtitle = "Find and book the perfect tickets 24/7 with personalized recommendations and instant booking.",
  ctaText = "Get Started",
  onCtaClick = () => console.log("CTA clicked"),
}: HeroSectionProps) => {
  return (
    <section className="relative w-full min-h-[700px] bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Text content */}
        <motion.div
          className="flex flex-col space-y-6 z-10"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            {title}
          </h1>
          <p className="text-xl text-gray-700 max-w-lg">{subtitle}</p>
          <div className="pt-4">
            <Button
              size="lg"
              onClick={onCtaClick}
              className="text-lg px-8 py-6 h-auto bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              {ctaText}
            </Button>
          </div>
        </motion.div>

        {/* Right side - Animation */}
        <motion.div
          className="relative flex justify-center lg:justify-end"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-white rounded-2xl shadow-xl p-4 w-full max-w-md">
            {/* Chat interface mockup */}
            <div className="flex items-center border-b pb-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-indigo-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="font-medium">Zapeteria Assistant</h3>
                <p className="text-xs text-gray-500">Online</p>
              </div>
            </div>

            {/* Chat messages */}
            <div className="space-y-4">
              <motion.div
                className="bg-gray-100 rounded-lg p-3 max-w-[80%]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <p className="text-sm">
                  Hi there! I'm your ticket assistant. What kind of event are
                  you looking for today?
                </p>
              </motion.div>

              <motion.div
                className="bg-indigo-100 rounded-lg p-3 max-w-[80%] ml-auto"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <p className="text-sm">
                  I'm looking for concert tickets this weekend.
                </p>
              </motion.div>

              <motion.div
                className="bg-gray-100 rounded-lg p-3 max-w-[80%]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
              >
                <p className="text-sm">
                  Great! I found several concerts this weekend. What genre are
                  you interested in?
                </p>
              </motion.div>

              <motion.div
                className="bg-indigo-100 rounded-lg p-3 max-w-[80%] ml-auto"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
              >
                <p className="text-sm">Rock or alternative would be perfect.</p>
              </motion.div>

              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.7 }}
              >
                <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                  <p className="text-sm">
                    Here are the best options I found for you:
                  </p>
                </div>

                {/* Ticket options */}
                <div className="grid grid-cols-1 gap-2 pl-4">
                  <motion.div
                    className="border rounded-lg p-3 hover:bg-gray-50 cursor-pointer transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    <h4 className="font-medium text-sm">The Rockers Band</h4>
                    <p className="text-xs text-gray-500">
                      Saturday, 8:00 PM - Downtown Arena
                    </p>
                    <p className="text-xs font-medium text-indigo-600 mt-1">
                      From $45
                    </p>
                  </motion.div>

                  <motion.div
                    className="border rounded-lg p-3 hover:bg-gray-50 cursor-pointer transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    <h4 className="font-medium text-sm">
                      Alternative Sounds Festival
                    </h4>
                    <p className="text-xs text-gray-500">
                      Sunday, 4:00 PM - City Park
                    </p>
                    <p className="text-xs font-medium text-indigo-600 mt-1">
                      From $65
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Input area */}
            <motion.div
              className="mt-4 flex items-center border-t pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button className="ml-2 bg-indigo-600 text-white rounded-full p-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[10%] right-[5%] w-64 h-64 rounded-full bg-indigo-200 opacity-20 blur-3xl"></div>
        <div className="absolute bottom-[10%] left-[5%] w-72 h-72 rounded-full bg-blue-200 opacity-20 blur-3xl"></div>
      </div>
    </section>
  );
};

export default HeroSection;
