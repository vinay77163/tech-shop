import { useEffect, useState } from "react";
import { PacmanLoader } from "react-spinners";

const LoadingManager = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 10;
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => onLoadingComplete(), 300); // Small delay for smooth transition
          return 100;
        }
        return newProgress;
      });
    }, 300);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex flex-col items-center justify-center z-[9999]">
      <div className="text-center">
        <PacmanLoader color="#36d7b7" size={30} />
        <p className="text-white mt-4 text-xl">Loading your experience...</p>
        <div className="w-64 h-2 bg-gray-700 rounded-full mt-4 overflow-hidden">
          <div
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-white mt-2">{Math.round(progress)}%</p>
      </div>
    </div>
  );
};

export default LoadingManager;
