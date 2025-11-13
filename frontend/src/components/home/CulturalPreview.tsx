'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaBookOpen, FaCalendarAlt, FaUsers } from 'react-icons/fa';

const culturalItems = [
  {
    title: 'Traditional Marriage Rites',
    category: 'Marriage Customs',
    description: 'Discover the beautiful and intricate marriage ceremonies that have been practiced for generations.',
    image: '/images/marriage-rites.jpg',
    icon: FaUsers,
  },
  {
    title: 'Kola Nut Ceremonies',
    category: 'Rituals & Traditions',
    description: 'Learn about the sacred kola nut rituals that form the foundation of Urhobo hospitality and spirituality.',
    image: '/images/kola-nut.jpg',
    icon: FaCalendarAlt,
  },
  {
    title: 'Origin Stories & Migration',
    category: 'History & Heritage',
    description: 'Explore the fascinating origin stories and migration patterns of the Urhobo people.',
    image: '/images/origin-stories.jpg',
    icon: FaBookOpen,
  },
];

export function CulturalPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Cultural Heritage
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore the rich traditions, customs, and history that define the Urhobo people 
            and have been preserved through generations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {culturalItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-gray-800">
                    <item.icon className="mr-1" />
                    {item.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {item.description}
                </p>
                <Link
                  href="/archive"
                  className="inline-flex items-center text-urhobo-600 hover:text-urhobo-700 font-medium transition-colors"
                >
                  Learn More
                  <FaArrowRight className="ml-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/archive"
            className="btn btn-urhobo text-lg px-8 py-4 inline-flex items-center"
          >
            Explore Full Archive
            <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}