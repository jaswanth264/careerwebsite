'use client'

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  const words = ["Purpose", "Passion", "Potential"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex flex-col justify-center text-white overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/bgimage.png')", // Ensure the image path is correct
          backgroundPosition: "center center",
          backgroundSize: "cover",
        }}
      >
        {/* Lighter overlay for readability */}
        <div className="absolute inset-0 bg-black opacity-30"></div>

        {/* Main Content Grid (Hero Text and Buttons) */}
        <div className="relative z-10 container mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              Discover Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
                Career Path
              </span>
              <br />
              with <span className="text-teal-300">{words[index]}</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg">
              AI-powered career guidance designed to align{" "}
              <span className="text-teal-400">who you are</span> with{" "}
              <span className="text-blue-400">where you’re going</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                asChild
                className="px-8 py-6 text-lg bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 shadow-lg shadow-blue-900/40"
              >
                <Link href="/assessment">🚀 Start Assessment</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="px-8 py-6 text-lg border-teal-400 text-teal-300 hover:bg-white/10"
              >
                <Link href="#how-it-works">How It Works ↓</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Roadmap Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600 text-white">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h3 className="text-4xl font-bold text-center text-teal-100 mb-12">
              Your Career Roadmap
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {[  
                {
                  title: "Discover Strengths",
                  content: "Identify your core strengths and passions to find the best-fit career path.",
                  icon: "💡",
                },
                {
                  title: "Explore Careers",
                  content: "Research various career options that align with your strengths and values.",
                  icon: "🔍",
                },
                {
                  title: "Plan Your Path",
                  content: "Create a detailed roadmap to achieve your career goals step by step.",
                  icon: "🗺️",
                },
                {
                  title: "Achieve Goals",
                  content: "Take actionable steps, track your progress, and celebrate milestones along the way.",
                  icon: "🏆",
                },
              ].map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  className="flex flex-col items-center text-center bg-white/10 rounded-3xl p-8 shadow-2xl hover:scale-105 transition-transform"
                >
                  <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-blue-500 text-4xl mb-6 shadow-lg border-4 border-white/30">
                    {step.icon}
                  </div>
                  <h4 className="text-2xl font-semibold mb-3 text-white">{step.title}</h4>
                  <p className="text-lg text-teal-100">{step.content}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
