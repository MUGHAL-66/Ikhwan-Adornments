import React, { useState, useEffect } from 'react';

export const AnnouncementBar: React.FC = () => {
  const announcements = [
    '✨ Free Shipping Across Pakistan',
    '💖 Flat 10% Off on First Order',
    '🕊️ Easy Returns in 7 Days',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [announcements.length]);

  return (
    <div className="bg-[#005E5B] text-[#E8D8D5] py-2 text-center overflow-hidden">
      <div className="transition-all duration-500">
        <p className="text-sm">{announcements[currentIndex]}</p>
      </div>
    </div>
  );
};
