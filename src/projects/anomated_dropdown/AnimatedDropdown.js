import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AnimatedDropdown = () => {
  const [toggle, setToggle] = useState(false);
  const [selectedItem, setSelectedItem] = useState({
    id: 0,
    text: "Select a Platform",
  });

  const mediaText = [
    { id: 1, text: "Facebook", icon: "fa-brands fa-facebook", color: "text-blue-600" },
    { id: 2, text: "Twitter", icon: "fa-brands fa-x-twitter", color: "text-black" },
    { id: 3, text: "YouTube", icon: "fa-brands fa-youtube", color: "text-red-500" },
    { id: 4, text: "LinkedIn", icon: "fa-brands fa-linkedin", color: "text-blue-700" },
  ];

  const handleItemClick = (item) => {
    setToggle(false);
    setSelectedItem(item);
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05 },
    }),
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Social Media Platform</h1>

          {/* Dropdown Button */}
          <div
            className="relative"
            onBlur={() => setToggle(false)}
            tabIndex="0"
          >
            <motion.button
              onClick={() => setToggle(!toggle)}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg px-4 py-3 flex justify-between items-center shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold">{selectedItem?.text}</span>
              </div>

              <motion.div
                animate={{ rotate: toggle ? 180 : 0 }}
                transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
              >
                <i className="fas fa-chevron-down text-lg"></i>
              </motion.div>
            </motion.button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {toggle && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                  className="absolute top-full mt-2 w-full bg-white border-2 border-gray-200 rounded-lg shadow-2xl z-50 overflow-hidden"
                >
                  <ul className="py-2">
                    {mediaText.map((item, index) => (
                      <motion.li
                        key={item.id}
                        custom={index}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        <motion.button
                          onClick={() => handleItemClick(item)}
                          className="w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-colors duration-200 group"
                          whileHover={{ paddingLeft: "1.5rem" }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <span className={`text-xl ${item.color} group-hover:scale-125 transition-transform`}>
                            <i className={item.icon}></i>
                          </span>
                          <span className="font-medium text-gray-700 group-hover:text-gray-900">
                            {item.text}
                          </span>
                          {selectedItem?.id === item.id && (
                            <motion.div
                              layoutId="check"
                              className="ml-auto text-green-500"
                            >
                              <i className="fas fa-check text-lg"></i>
                            </motion.div>
                          )}
                        </motion.button>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Selected Item Display */}
          {selectedItem?.id !== 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200"
            >
              <p className="text-sm text-gray-600 mb-2">Selected Platform:</p>
              <div className="flex items-center gap-3">
                <span className={`text-2xl ${selectedItem.color}`}>
                  <i className={mediaText.find(p => p.id === selectedItem.id)?.icon}></i>
                </span>
                <p className="text-lg font-bold text-gray-800">{selectedItem?.text}</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnimatedDropdown;