import React, { useState } from "react";

const Calendar = () => {
  // Predefined events
  const events = [
    { date: "2025-10-10", title: "Team Meeting", description: "Discuss project updates and goals." },
    { date: "2025-10-15", title: "Birthday Celebration", description: "Celebrate John's birthday!" },
    { date: "2025-10-22", title: "Workshop", description: "Attend the React workshop at 10 AM." },
    { date: "2025-10-30", title: "Hackathon", description: "24-hour coding event." },
  ];

  const [selectedDate, setSelectedDate] = useState(null);
  const [currentMonth] = useState(9); // October (0-indexed)
  const [currentYear] = useState(2025);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  const handleDateClick = (day) => {
    const formattedDate = `${currentYear}-${(currentMonth + 1)
      .toString()
      .padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
    setSelectedDate(formattedDate);
  };

  const selectedEvents = events.filter((event) => event.date === selectedDate);

  const renderCalendarDays = () => {
    const days = [];
    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2 text-gray-400"></div>);
    }
    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const formattedDate = `${currentYear}-${(currentMonth + 1)
        .toString()
        .padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
      const hasEvent = events.some((event) => event.date === formattedDate);

      days.push(
        <div
          key={day}
          onClick={() => handleDateClick(day)}
          className={`p-3 border rounded-lg cursor-pointer text-center transition-all duration-200 
            ${selectedDate === formattedDate ? "bg-blue-500 text-white" : "hover:bg-blue-100"} 
            ${hasEvent ? "font-semibold border-blue-400" : ""}`}
        >
          {day}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-4">📅 October 2025</h2>
      <div className="grid grid-cols-7 gap-2 text-center font-semibold text-gray-700 mb-2">
        <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
      </div>
      <div className="grid grid-cols-7 gap-2">{renderCalendarDays()}</div>

      <div className="mt-6">
        {selectedDate ? (
          <>
            <h3 className="text-lg font-bold mb-2">
              Events on {selectedDate}:
            </h3>
            {selectedEvents.length > 0 ? (
              selectedEvents.map((event, index) => (
                <div
                  key={index}
                  className="border p-3 rounded-lg mb-2 bg-blue-50"
                >
                  <h4 className="font-semibold">{event.title}</h4>
                  <p className="text-gray-700 text-sm">{event.description}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-600">No events for this date.</p>
            )}
          </>
        ) : (
          <p className="text-gray-600 text-center">Click a date to view events.</p>
        )}
      </div>
    </div>
  );
};

export default Calendar;
