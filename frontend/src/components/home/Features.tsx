'use client';

import { motion } from 'framer-motion';
import { FaFingerprint, FaFamily, FaSearch, FaShieldAlt, FaGlobe, FaAward } from 'react-icons/fa';

const features = [
  {
    icon: FaFingerprint,
    title: 'Unique Ancestral ID',
    description: 'Each registered member receives a unique UAIN (Urhobo Ancestral Identification Number) for easy identification and connection.',
    color: 'text-urhobo-600',
  },
  {
    icon: FaFamily,
    title: 'Family Tree Builder',
    description: 'Build and maintain comprehensive family trees, connecting relatives across clans, villages, and kingdoms.',
    color: 'text-primary-600',
  },
  {
    icon: FaSearch,
    title: 'Advanced Search',
    description: 'Find family members and explore ancestral connections using our powerful search and filtering system.',
    color: 'text-green-600',
  },
  {
    icon: FaShieldAlt,
    title: 'Secure & Verified',
    description: 'All profiles and connections are verified by designated community representatives for authenticity.',
    color: 'text-blue-600',
  },
  {
    icon: FaGlobe,
    title: 'Cultural Archive',
    description: 'Access a rich repository of Urhobo traditions, rituals, history, and cultural practices.',
    color: 'text-purple-600',
  },
  {
    icon: FaAward,
    title: 'Hall of Fame',
    description: 'Celebrate notable Urhobo individuals who have made significant contributions to society.',
    color: 'text-yellow-600',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Platform Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the powerful tools and features that help you connect with your 
            Urhobo heritage and build lasting family connections.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card p-8 text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-center mb-6">
                <feature.icon className={`text-5xl ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}