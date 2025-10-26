import React, { useState, useEffect } from "react";

const DateTimeDisplay = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-4 text-center text-[#ffffff]">
      <h2 className="text-xl font-bold mb-2">Current Date & Time</h2>
      <p>
        Date: {currentTime.toLocaleDateString()}
      </p>
      <p>
        Time: {currentTime.toLocaleTimeString()}
      </p>
    </div>
  );
};

export default DateTimeDisplay;
