import React, { useState } from "react";

const CalendarWidget = () => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = getDaysInMonth(currentMonth, currentYear);

  const handlePrev = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  // Create blank cells + days
  const calendarCells = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarCells.push(<div key={`blank-${i}`} className="p-2"></div>);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday =
      d === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear();

    calendarCells.push(
      <div
        key={d}
        className={`p-2 text-center rounded cursor-pointer 
          ${isToday ? "bg-blue-600 text-white font-semibold" : "hover:bg-gray-200 dark:hover:bg-gray-700"}
        `}
      >
        {d}
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-auto p-3 bg-white dark:bg-gray-900 rounded shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={handlePrev}
          className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded"
        >
          {"<"}
        </button>

        <h2 className="font-bold text-lg">
          {monthNames[currentMonth]} {currentYear}
        </h2>

        <button
          onClick={handleNext}
          className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded"
        >
          {">"}
        </button>
      </div>

      {/* Days header */}
      <div className="grid grid-cols-7 text-center font-semibold mb-1">
        <div>Sun</div><div>Mon</div><div>Tue</div>
        <div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1 text-sm">
        {calendarCells}
      </div>
    </div>
  );
};

export default CalendarWidget;
