'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: "🎥",
      title: "Live Classes",
      description: "Interactive speaking sessions with real-time feedback",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: "👨‍🏫",
      title: "Expert Teachers",
      description: "Certified instructors with 10+ years experience",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: "🎯",
      title: "Fluency Focus",
      description: "Speak confidently in just 3 months",
      color: "from-orange-500 to-red-500"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Khan",
      role: "IELTS Student",
      quote: "Fluentora transformed my English speaking skills completely!",
      rating: 5,
      image: "👩"
    },
    {
      name: "Ahmed Ali",
      role: "Professional",
      quote: "The live classes and expert teachers made all the difference.",
      rating: 5,
      image: "👨"
    },
    {
      name: "Fatima Zaidi",
      role: "University Student",
      quote: "Finally confident in speaking English after years of struggle.",
      rating: 5,
      image: "👩"
    }
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        {/* Background Image with Parallax */}
        <motion.div 
          className="absolute inset-0 "
          style={{
            y: scrollY * 0.5,
          }}
        >
          <Image
            src="/h1.jpg"
            alt="Learn English"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-linear-to-r from-black/30 via-black/50 to-transparent" />
        </motion.div>

        {/* Content */}
       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-yellow-500/20 backdrop-blur-sm text-yellow-400 px-3 py-2 rounded-full text-sm font-semibold mb-2 border border-yellow-500/30"
            >
              ⚡ Pakistan's #1 English Platform
            </motion.div>

            {/* Heading */}
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="bg-clip-text text-transparent bg-linear-to-r from-yellow-400 via-orange-400 to-yellow-400">
                Speak English
              </span>
              <br />
              <span className="text-white">Fluently & Confidently</span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              className="text-xl text-gray-200 mb-8 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Join 10,000+ students who transformed their English speaking skills with our proven methodology.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Link href="/products">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-8 py-4 bg-linear-to-r from-yellow-500 to-orange-500 rounded-xl text-black font-bold text-lg overflow-hidden shadow-[0_0_30px_rgba(255,200,0,0.3)]"
                >
                  <span className="relative z-10">Explore Courses →</span>
                  <motion.div
                    className="absolute inset-0 bg-linear-to-r from-orange-500 to-yellow-500"
                    initial={{ x: "100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </Link>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 rounded-xl text-white font-bold hover:bg-white/20 transition-all duration-300"
              >
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="flex gap-8 mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {[
                { value: "10k+", label: "Students" },
                { value: "25+", label: "Teachers" },
                { value: "15+", label: "Courses" },
                { value: "95%", label: "Success" },
              ].map((stat, index) => (
                <div key={index}>
                  <div className="text-2xl font-bold text-yellow-400">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-linear-to-b from-gray-900 to-black">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-linear-to-r from-yellow-400 to-orange-400">
                Why Choose Fluentora?
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              We combine expert instruction with proven methods to help you achieve fluency faster
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                {/* Gradient Border */}
                <div className={`absolute -inset-0.5 bg-linear-to-r ${feature.color} rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 blur`} />
                
                <div className="relative bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700 group-hover:border-transparent transition-all duration-300">
                  {/* Icon */}
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 mb-4">{feature.description}</p>

                  {/* Learn More Link */}
                  <div className="flex items-center text-yellow-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Learn more</span>
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              What Our Students Say
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Real stories from real students who transformed their English
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-yellow-500/50 transition-all duration-300"
              >
                {/* Quote Icon */}
                <div className="text-4xl text-yellow-500 mb-4">"</div>

                {/* Quote */}
                <p className="text-gray-300 mb-6 italic">{testimonial.quote}</p>

                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center">
                  <div className="text-3xl mr-3">{testimonial.image}</div>
                  <div>
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/h1.jpg"
            alt="Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-black via-black/95 to-black" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Speak English Fluently?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of successful students and start your journey today
            </p>
            
            <Link href="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-linear-to-r from-yellow-500 to-orange-500 rounded-xl text-black font-bold text-lg shadow-[0_0_40px_rgba(255,200,0,0.5)] hover:shadow-[0_0_60px_rgba(255,200,0,0.7)] transition-all duration-300"
              >
                Get Started Now →
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}