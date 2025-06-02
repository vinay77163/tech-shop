import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WelcomePage = ({ onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Animation variants
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: {
      opacity: 0,
      y: -20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 500,
      },
    },
    exit: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] p-4"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={backdropVariants}
          onClick={onClose}
        >
          <motion.div
            className="bg-white dark:bg-gray-800 p-8 rounded-xl max-w-md w-full mx-4 shadow-2xl border border-gray-200 dark:border-gray-700"
            variants={modalVariants}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              {/* Icon/Emoji option */}
              <div className="text-5xl mb-4">👋</div>

              <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                Welcome!
              </h2>

              <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
                Thank you for visiting. We're excited to have you here!
              </p>

              <div className="flex justify-center gap-4">
                <button
                  onClick={onClose}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 px-8 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
                >
                  Let's Begin
                </button>

                {/* Optional secondary button */}
                <button
                  onClick={onClose}
                  className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-medium py-3 px-6 rounded-full transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Learn More
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomePage;
