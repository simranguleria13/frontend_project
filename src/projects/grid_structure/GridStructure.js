import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiTrash2, FiEdit2, FiUser, FiBriefcase, FiAward } from 'react-icons/fi';

const GridStructure = () => {
  const [name, setName] = useState('');
  const [work, setWork] = useState('');
  const [marks, setMarks] = useState('');
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const tempItems = localStorage.getItem('my_items');
    if (tempItems) {
      try {
        setItems(JSON.parse(tempItems));
      } catch (e) {
        console.error('Error parsing items:', e);
      }
    }
  }, []);

  const addCard = () => {
    if (!name.trim() || !work.trim() || !marks.trim()) {
      alert('Please fill all fields');
      return;
    }

    const newItem = { id: Date.now(), name, work, marks };
    const updatedItems = [...items, newItem];
    setItems(updatedItems);
    localStorage.setItem('my_items', JSON.stringify(updatedItems));
    
    setName('');
    setWork('');
    setMarks('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  const deleteCard = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
    localStorage.setItem('my_items', JSON.stringify(updatedItems));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  const getInitialColor = (char) => {
    const colors = ['from-blue-500 to-cyan-500', 'from-purple-500 to-pink-500', 'from-orange-500 to-red-500', 'from-green-500 to-emerald-500', 'from-indigo-500 to-blue-500'];
    return colors[char.charCodeAt(0) % colors.length];
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Team Members
          </h1>
          <p className="text-gray-300 text-lg">
            Add and manage your team members with ease
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Form Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-8 sticky top-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <FiPlus className="text-blue-600" size={24} />
                Add Member
              </h2>

              <div className="space-y-4">
                {/* Name Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Work Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Position
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="text"
                    value={work}
                    onChange={(e) => setWork(e.target.value)}
                    placeholder="Enter position"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Marks Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Performance Score
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="text"
                    value={marks}
                    onChange={(e) => setMarks(e.target.value)}
                    placeholder="Enter score"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={addCard}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg mt-6"
                >
                  <div className="flex items-center justify-center gap-2">
                    <FiPlus size={20} />
                    Add Member
                  </div>
                </motion.button>
              </div>

              {/* Success Message */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-3 bg-green-100 border border-green-300 text-green-700 rounded-lg text-sm font-medium"
                  >
                    ✓ Member added successfully!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Members Grid */}
          <div className="lg:col-span-2">
            {items.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl"
              >
                <FiUser size={48} className="text-gray-600 mb-4" />
                <p className="text-gray-400 text-lg">No members added yet</p>
                <p className="text-gray-500 text-sm">Start by adding your first team member</p>
              </motion.div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      exit="exit"
                      whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)' }}
                      className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all"
                    >
                      {/* Avatar Section */}
                      <div className={`bg-gradient-to-br ${getInitialColor(item.name[0])} p-8 flex items-center justify-center h-32 relative overflow-hidden`}>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring' }}
                          className="text-6xl font-bold text-white drop-shadow-lg"
                        >
                          {item.name[0].toUpperCase()}
                        </motion.div>
                      </div>

                      {/* Content Section */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                          {item.name}
                        </h3>

                        {/* Work Position */}
                        <div className="flex items-start gap-3 mb-3">
                          <FiBriefcase className="text-blue-400 mt-1 flex-shrink-0" size={18} />
                          <div>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">Position</p>
                            <p className="text-gray-200 font-medium">{item.work}</p>
                          </div>
                        </div>

                        {/* Marks */}
                        <div className="flex items-start gap-3 mb-6">
                          <FiAward className="text-yellow-400 mt-1 flex-shrink-0" size={18} />
                          <div>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">Score</p>
                            <p className="text-gray-200 font-medium">{item.marks}</p>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-4 border-t border-gray-700">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => deleteCard(item.id)}
                            className="flex-1 bg-red-500/20 hover:bg-red-500/40 text-red-400 font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                          >
                            <FiTrash2 size={16} />
                            Delete
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>

        {/* Stats */}
        {items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center pt-8 border-t border-gray-700"
          >
            <p className="text-gray-300 text-lg">
              Total Members: <span className="text-blue-400 font-bold text-2xl">{items.length}</span>
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default GridStructure;
