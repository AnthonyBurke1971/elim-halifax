"use client";

import { useState } from "react";
import FaithCompanion from "@/components/FaithCompanion";
import FaithBuilder from "@/components/FaithBuilder";
import FaithPractice from "@/components/FaithPractice";
import FaithMindfulness from "@/components/FaithMindfulness";

type ActiveGPT = "companion" | "builder" | "practice" | "mindfulness" | null;

export default function Home() {
  const [activeGPT, setActiveGPT] = useState<ActiveGPT>(null);

  const companions = [
    {
      id: "companion" as const,
      title: "Faith Companion",
      subtitle: "Halifax Elim",
      description: "Find peace, purpose, and presence in daily life through Scripture, reflection, and prayer.",
      icon: "✝️",
      color: "from-blue-500 to-indigo-600",
    },
    {
      id: "builder" as const,
      title: "Faith Builder",
      subtitle: "Grow Your Understanding",
      description: "Clear Bible insights, short devotionals, and practical ways to live what you learn.",
      icon: "📖",
      color: "from-purple-500 to-pink-600",
    },
    {
      id: "practice" as const,
      title: "Faith in Practice",
      subtitle: "Belief Into Action",
      description: "Discover how to serve, forgive, and show compassion in everyday life with gentle guidance.",
      icon: "🤝",
      color: "from-green-500 to-teal-600",
    },
    {
      id: "mindfulness" as const,
      title: "Faith & Mindfulness",
      subtitle: "Calm Reflection",
      description: "Short prayers, breathing guidance, and moments of gratitude for spiritual peace.",
      icon: "🙏",
      color: "from-amber-500 to-orange-600",
    },
  ];

  if (activeGPT) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-8">
          <button
            onClick={() => setActiveGPT(null)}
            className="mb-4 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-shadow text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            ← Back to All Companions
          </button>
          
          {activeGPT === "companion" && <FaithCompanion />}
          {activeGPT === "builder" && <FaithBuilder />}
          {activeGPT === "practice" && <FaithPractice />}
          {activeGPT === "mindfulness" && <FaithMindfulness />}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Halifax Elim Church
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Faith-based digital companions created by Anthony Burke to help you grow in faith, 
            find peace, and live with purpose.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Inspired by Reverend Mark Stone&apos;s vision for accessible, meaningful faith
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {companions.map((companion) => (
            <div
              key={companion.id}
              onClick={() => setActiveGPT(companion.id)}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${companion.color}`} />
              <div className="p-8">
                <div className="text-5xl mb-4">{companion.icon}</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {companion.title}
                </h2>
                <p className="text-sm font-medium text-gray-500 mb-3">
                  {companion.subtitle}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {companion.description}
                </p>
                <div className="mt-6">
                  <span className="inline-block px-4 py-2 bg-gray-100 group-hover:bg-gray-900 group-hover:text-white text-gray-900 rounded-lg font-medium transition-colors">
                    Open →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
