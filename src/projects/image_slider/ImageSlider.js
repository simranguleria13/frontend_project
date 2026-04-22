import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from 'react-icons/fi';

const ImageSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [hoveredImage, setHoveredImage] = useState(null);

  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
      title: 'Mountain Adventure',
      description: 'Explore the breathtaking heights',
      category: 'Nature'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop',
      title: 'Ocean Waves',
      description: 'Feel the rhythm of the sea',
      category: 'Beach'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1469022563149-aa64dbd37985?w=800&h=500&fit=crop',
      title: 'Forest Path',
      description: 'Discover hidden trails',
      category: 'Nature'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
      title: 'Sunset Paradise',
      description: 'Golden hour magic',
      category: 'Landscape'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=800&h=500&fit=crop',
      title: 'City Lights',
      description: 'Urban exploration',
      category: 'City'
    }
  ];

  const length = slides.length;

  useEffect(() => {
    if (!isAutoplay) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, [isAutoplay, length]);

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
    setIsAutoplay(false);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
    setIsAutoplay(false);
  };

  const goToSlide = (index) => {
    setCurrent(index);
    setIsAutoplay(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Main Slider Container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl"
          onMouseEnter={() => setIsAutoplay(false)}
          onMouseLeave={() => setIsAutoplay(true)}
        >
          {/* Images */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.7 }}
              className="relative h-96 md:h-[500px]"
            >
              <img
                src={slides[current].image}
                alt={slides[current].title}
                className="w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>

              {/* Content Overlay */}
              <motion.div
                variants={textVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.3 }}
                className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white"
              >
                <span className="inline-block bg-blue-500 px-3 py-1 rounded-full text-xs md:text-sm font-semibold mb-3">
                  {slides[current].category}
                </span>
                <h2 className="text-2xl md:text-4xl font-bold mb-2">
                  {slides[current].title}
                </h2>
                <p className="text-sm md:text-lg text-gray-200">
                  {slides[current].description}
                </p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Left Arrow */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-3 rounded-full transition-all"
          >
            <FiChevronLeft size={24} />
          </motion.button>

          {/* Right Arrow */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-3 rounded-full transition-all"
          >
            <FiChevronRight size={24} />
          </motion.button>

          {/* Autoplay Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsAutoplay(!isAutoplay)}
            className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-2 md:p-3 rounded-full transition-all"
          >
            {isAutoplay ? <FiPause size={20} /> : <FiPlay size={20} />}
          </motion.button>

          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <motion.div
              layoutId="progressBar"
              className="h-full bg-gradient-to-r from-blue-400 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${((current + 1) / length) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>

        {/* Dot Indicators */}
        <div className="flex justify-center items-center gap-3 mt-8">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToSlide(index)}
              className={`rounded-full transition-all ${
                index === current
                  ? 'bg-gradient-to-r from-blue-400 to-purple-500 w-8 h-3'
                  : 'bg-white/30 hover:bg-white/50 w-3 h-3'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="text-center mt-6 text-white">
          <p className="text-sm md:text-base">
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              {current + 1}
            </span>
            {' '}/ {length}
          </p>
        </div>

        {/* Thumbnail Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-5 gap-3 mt-8"
        >
          {slides.map((slide, index) => (
            <motion.button
              key={index}
              onClick={() => goToSlide(index)}
              whileHover={{ scale: 1.05 }}
              className={`relative rounded-lg overflow-hidden h-20 cursor-pointer transition-all border-2 ${
                index === current
                  ? 'border-purple-500 shadow-lg'
                  : 'border-white/20 hover:border-white/40'
              }`}
              onMouseEnter={() => setHoveredImage(index)}
              onMouseLeave={() => setHoveredImage(null)}
            >
              <img
                src={slide.image}
                alt={`Thumbnail ${index}`}
                className="w-full h-full object-cover"
              />
              {index === current && (
                <div className="absolute inset-0 bg-purple-500/30"></div>
              )}
              {hoveredImage === index && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{index + 1}</span>
                </div>
              )}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ImageSlider;
