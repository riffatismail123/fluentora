'use client';

import { motion } from "framer-motion";
import { useState } from "react";

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("mission");

  const stats = [
    { label: "Students Taught", value: "10,000+", icon: "👥" },
    { label: "Expert Teachers", value: "25+", icon: "👨‍🏫" },
    { label: "Courses Offered", value: "15+", icon: "📚" },
    { label: "Success Rate", value: "95%", icon: "🎯" },
  ];

  const team = [
    { name: "Dr. Sarah Ahmed", role: "Founder & Head Instructor", expertise: "IELTS Expert", image: "👩‍🏫" },
    { name: "Prof. Michael Khan", role: "Senior Language Specialist", expertise: "Grammar Guru", image: "👨‍🏫" },
    { name: "Ms. Fatima Ali", role: "Communication Coach", expertise: "Spoken English", image: "👩‍🎓" },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-100">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="text-7xl">🌟</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-600 via-purple-600 to-pink-600">
              About Fluentora
            </span>
          </h1>
          
          <div className="w-24 h-1 bg-linear-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-8" />
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Fluentora is a premium English learning platform
            helping students speak English confidently.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 text-center shadow-xl border border-white/20"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mission & Vision Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-20"
        >
          <div className="flex justify-center space-x-4 mb-8">
            {["mission", "vision"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-full font-semibold capitalize transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20"
          >
            {activeTab === "mission" ? (
              <div className="flex items-start space-x-6">
                <div className="text-6xl">🎯</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    To empower students with confident English communication skills through 
                    innovative teaching methods and personalized learning experiences.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start space-x-6">
                <div className="text-6xl">🌟</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    To become Pakistan's leading English language institute, creating 
                    globally confident speakers and opening doors to international opportunities.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Meet Our Expert Team
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-6 shadow-xl text-center relative group"
              >
                <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                
                <div className="text-7xl mb-4">{member.image}</div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm mb-4">{member.expertise}</p>
                
                <div className="flex justify-center space-x-3">
                  {["linkedin", "twitter", "email"].map((social) => (
                    <button
                      key={social}
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                    >
                      <span className="text-xs">{social[0].toUpperCase()}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Location Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl overflow-hidden shadow-xl border border-white/20">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Our Location
                  </h2>
                  <p className="text-gray-600 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    Satellite Town, Rawalpindi, Pakistan
                  </p>
                </div>
                
                <div className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
                  Visit Us Today
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden group">
                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                
                <iframe
                  src="https://maps.google.com/maps?q=Satellite%20Town%20Rawalpindi&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  title="Fluentora Location - Satellite Town Rawalpindi"
                  className="w-full h-112.5 rounded-xl"
                  loading="lazy"
                  allowFullScreen
                />
                
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-lg rounded-lg p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <p className="text-gray-800 font-semibold">📍 Fluentora Language Institute</p>
                  <p className="text-gray-600 text-sm">Main Boulevard, Satellite Town, Rawalpindi</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="border-t border-gray-200 p-8 bg-gray-50/50">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    📞
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Call Us</p>
                    <p className="font-semibold text-gray-800">+92 300 1234567</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                    ✉️
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email Us</p>
                    <p className="font-semibold text-gray-800">info@fluentora.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-600">
                    ⏰
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Working Hours</p>
                    <p className="font-semibold text-gray-800">9 AM - 8 PM (Mon-Sat)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}