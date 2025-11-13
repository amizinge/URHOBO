'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaUsers, FaBookOpen, FaMapMarkedAlt } from 'react-icons/fa';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-urhobo-50 to-primary-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Preserving 
              <span className="text-urhobo-600">Urhobo Heritage</span>
              for Future Generations
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Connect with your roots, trace your ancestry, and celebrate the rich cultural 
              heritage of the Urhobo people through our comprehensive digital registry platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/register"
                className="btn btn-urhobo text-lg px-8 py-4 text-center"
              >
                Join the Registry
              </Link>
              <Link
                href="/archive"
                className="btn btn-secondary text-lg px-8 py-4 text-center"
              >
                Explore Culture
              </Link>
            </div>
            
            <div className="grid grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <FaUsers className="text-3xl text-urhobo-600 mb-2" />
                <span className="text-2xl font-bold text-gray-900">10,000+</span>
                <span className="text-sm text-gray-600">Registered Members</span>
              </div>
              <div className="flex flex-col items-center">
                <FaBookOpen className="text-3xl text-urhobo-600 mb-2" />
                <span className="text-2xl font-bold text-gray-900">500+</span>
                <span className="text-sm text-gray-600">Cultural Records</span>
              </div>
              <div className="flex flex-col items-center">
                <FaMapMarkedAlt className="text-3xl text-urhobo-600 mb-2" />
                <span className="text-2xl font-bold text-gray-900">24</span>
                <span className="text-sm text-gray-600">Urhobo Kingdoms</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src="/images/urhobo-community.jpg"
                alt="Urhobo Community Gathering"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-urhobo-200 rounded-full opacity-30 blur-3xl" />
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-primary-200 rounded-full opacity-30 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}