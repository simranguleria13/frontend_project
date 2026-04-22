import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCode, FiSettings, FiZap, FiUsers, FiAward, FiTrendingUp } from 'react-icons/fi';

const Tabs = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      title: 'Features',
      icon: FiZap,
      content: {
        title: 'Amazing Features',
        items: [
          'Cross-platform compatibility',
          'Real-time synchronization',
          'Advanced analytics dashboard',
          'Seamless integrations',
          'Mobile-first approach'
        ]
      }
    },
    {
      title: 'Development',
      icon: FiCode,
      content: {
        title: 'Tech Stack',
        items: [
          'React 18+',
          'Tailwind CSS',
          'Framer Motion',
          'Node.js Backend',
          'MongoDB Database'
        ]
      }
    },
    {
      title: 'Performance',
      icon: FiTrendingUp,
      content: {
        title: 'Performance Metrics',
        items: [
          'Page Load: 1.2s',
          'Mobile Score: 98/100',
          'Desktop Score: 99/100',
          '99.9% Uptime',
          'Sub-100ms Response Time'
        ]
      }
    },
    {
      title: 'Settings',
      icon: FiSettings,
      content: {
        title: 'Configuration Options',
        items: [
          'Dark/Light Theme',
          'Email Notifications',
          'Two-Factor Authentication',
          'API Key Management',
          'Data Export Options'
        ]
      }
    },
    {
      title: 'Team',
      icon: FiUsers,
      content: {
        title: 'Our Team',
        items: [
          '15+ Experienced Developers',
          'World-class Designers',
          '24/7 Support Team',
          'Security Experts',
          'Product Managers'
        ]
      }
    },
    {
      title: 'Awards',
      icon: FiAward,
      content: {
        title: 'Recognition',
        items: [
          'Best Innovation 2024',
          'Market Leader Award',
          'Customer Choice 2024',
          'Technology Excellence',
          'Fastest Growing Startup'
        ]
      }
    }
  ];

  const tabVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl"
      >
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
            <h1 className="text-3xl font-bold text-white mb-2">Explore Our Solutions</h1>
            <p className="text-blue-100">Discover everything we have to offer</p>
          </div>

          {/* Tab Navigation */}
          <div className="flex overflow-x-auto bg-gray-50 border-b border-gray-200 px-4">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-6 py-4 font-semibold whitespace-nowrap transition-all relative ${
                    activeTab === index
                      ? 'text-blue-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Icon size={18} />
                  <span>{tab.title}</span>
                  
                  {activeTab === index && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-8 md:p-12 min-h-96">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <motion.h2
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-2xl md:text-3xl font-bold text-gray-800 mb-8"
                >
                  {tabs[activeTab].content.title}
                </motion.h2>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
                >
                  {tabs[activeTab].content.items.map((item, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="flex items-start gap-4 p-4 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"></div>
                      <p className="text-gray-700 font-medium">{item}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer Indicator */}
          <div className="px-8 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing <span className="font-bold text-blue-600">{activeTab + 1}</span> of <span className="font-bold">{tabs.length}</span>
            </p>
            <div className="flex gap-1">
              {tabs.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeTab === index
                      ? 'bg-blue-600 w-6'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Tabs;