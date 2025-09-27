import React, { useEffect, useState } from "react";
import './Calendar.css';

const Calendar = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [daysInMonth, setDaysInMonth] = useState([]);
    const [startDay, setStartDay] = useState(0);
    const [selectedDate, setSelectedDate] = useState(null);

    useEffect(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const date = new Date(year, month, 1);
        const days = [];

        while (date.getMonth() === month) {
            days.push(new Date(date));
            date.setDate(date.getDate() + 1);
        }

        setDaysInMonth(days);
        setStartDay(new Date(year, month, 1).getDay()); // Sunday = 0
    }, [currentDate]);

    const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleDateClick = (date) => {
        setSelectedDate(date);
    };

    const today = new Date();

    return (
        <div className='calendar'>
            <div className='header'>
                <button onClick={prevMonth}>&lt;</button>
                <span>
                    {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()}
                </span>
                <button onClick={nextMonth}>&gt;</button>
            </div>
            <div className='day-names'>
                {dayNames.map((day) => (
                    <div key={day} className='day-name'>
                        {day}
                    </div>
                ))}
            </div>
            <div className='days'>
                {Array.from({ length: startDay }).map((_, index) => (
                    <div key={index} className='empty-day'></div>
                ))}
                {daysInMonth.map((day) => (
                    <div
                        key={day.toISOString()}
                        className={`day 
                            ${day.getDate() === today.getDate() &&
                              day.getMonth() === today.getMonth() &&
                              day.getFullYear() === today.getFullYear()
                              ? 'today' : ''} 
                            ${selectedDate && day.toDateString() === selectedDate.toDateString() ? 'selected' : ''}`}
                        onClick={() => handleDateClick(day)}>
                        {day.getDate()}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Calendar;
