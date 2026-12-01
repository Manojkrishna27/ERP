
import { useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  BookOpen,
} from "lucide-react";
import "./Timetable.css";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const timetable = {
  Monday: [
    { time: "09:00 - 10:00", subject: "Computer Networks", code: "CS3491", faculty: "Dr. Kumar", room: "Room 301" },
    { time: "10:00 - 11:00", subject: "Database Management", code: "CS3492", faculty: "Prof. Priya", room: "Room 204" },
    { time: "11:15 - 12:15", subject: "Operating Systems", code: "CS3493", faculty: "Dr. Ravi", room: "Room 301" },
    { time: "01:00 - 03:00", subject: "Networks Lab", code: "CS3491L", faculty: "Dr. Kumar", room: "Lab 2" },
  ],
  Tuesday: [
    { time: "09:00 - 10:00", subject: "Software Engineering", code: "CS3494", faculty: "Prof. Divya", room: "Room 205" },
    { time: "10:00 - 11:00", subject: "Computer Networks", code: "CS3491", faculty: "Dr. Kumar", room: "Room 301" },
    { time: "11:15 - 12:15", subject: "Database Management", code: "CS3492", faculty: "Prof. Priya", room: "Room 204" },
  ],
  Wednesday: [
    { time: "09:00 - 10:00", subject: "Operating Systems", code: "CS3493", faculty: "Dr. Ravi", room: "Room 301" },
    { time: "10:00 - 12:00", subject: "Database Lab", code: "CS3492L", faculty: "Prof. Priya", room: "Lab 1" },
    { time: "01:00 - 02:00", subject: "Software Engineering", code: "CS3494", faculty: "Prof. Divya", room: "Room 205" },
  ],
  Thursday: [
    { time: "09:00 - 10:00", subject: "Computer Networks", code: "CS3491", faculty: "Dr. Kumar", room: "Room 301" },
    { time: "10:00 - 11:00", subject: "Operating Systems", code: "CS3493", faculty: "Dr. Ravi", room: "Room 301" },
    { time: "11:15 - 01:15", subject: "Operating Systems Lab", code: "CS3493L", faculty: "Dr. Ravi", room: "Lab 3" },
  ],
  Friday: [
    { time: "09:00 - 10:00", subject: "Database Management", code: "CS3492", faculty: "Prof. Priya", room: "Room 204" },
    { time: "10:00 - 11:00", subject: "Software Engineering", code: "CS3494", faculty: "Prof. Divya", room: "Room 205" },
    { time: "11:15 - 12:15", subject: "Computer Networks", code: "CS3491", faculty: "Dr. Kumar", room: "Room 301" },
  ],
  Saturday: [
    { time: "09:00 - 10:00", subject: "Library / Self Study", code: "SELF", faculty: "—", room: "Library" },
    { time: "10:00 - 11:00", subject: "Mentor Meeting", code: "MENTOR", faculty: "Class Mentor", room: "Room 105" },
  ],
};

const events = [
  { date: "03 Dec 2026", title: "Internal Assessment Test", type: "Examination" },
  { date: "10 Dec 2026", title: "Project Review", type: "Academic" },
  { date: "15 Dec 2026", title: "Semester Examination", type: "Examination" },
  { date: "25 Dec 2026", title: "Christmas Holiday", type: "Holiday" },
];

function Timetable() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const [selectedDay, setSelectedDay] = useState(
    days.includes(today) ? today : "Monday"
  );

  const classes = timetable[selectedDay];

  return (
    <div className="timetable-page">
      <div className="timetable-heading">
        <div>
          <span className="timetable-eyebrow">ACADEMIC SCHEDULE</span>
          <h1>Timetable & Calendar</h1>
          <p>Manage your weekly classes and upcoming academic events.</p>
        </div>
        <div className="semester-label">
          <CalendarDays size={17} />
          Semester V
        </div>
      </div>

      <div className="timetable-summary">
        <div className="timetable-summary-card">
          <div className="summary-icon"><BookOpen size={20} /></div>
          <div><span>Selected Day</span><strong>{selectedDay}</strong></div>
        </div>
        <div className="timetable-summary-card">
          <div className="summary-icon"><Clock size={20} /></div>
          <div><span>Total Classes</span><strong>{classes.length}</strong></div>
        </div>
        <div className="timetable-summary-card">
          <div className="summary-icon"><MapPin size={20} /></div>
          <div><span>Schedule</span><strong>On Campus</strong></div>
        </div>
      </div>

      <section className="timetable-panel">
        <div className="panel-heading">
          <div>
            <h2>Weekly Class Schedule</h2>
            <p>Select a day to view your classes.</p>
          </div>
          <span className="sample-label">Sample Data</span>
        </div>

        <div className="day-selector">
          {days.map((day) => (
            <button
              key={day}
              className={`day-button ${selectedDay === day ? "selected" : ""}`}
              onClick={() => setSelectedDay(day)}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>

        <div className="selected-day-title">
          <h3>{selectedDay}</h3>
          <span>{classes.length} scheduled sessions</span>
        </div>

        <div className="class-list">
          {classes.map((item, index) => (
            <div className="class-row" key={`${item.code}-${index}`}>
              <div className="class-time">
                <Clock size={16} />
                <span>{item.time}</span>
              </div>
              <div className="class-details">
                <strong>{item.subject}</strong>
                <span>{item.code} · {item.faculty}</span>
              </div>
              <div className="class-room">
                <MapPin size={15} />
                {item.room}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="calendar-panel">
        <div className="panel-heading">
          <div>
            <h2>Upcoming Academic Events</h2>
            <p>Important dates to remember.</p>
          </div>
          <CalendarDays size={22} />
        </div>

        <div className="event-list">
          {events.map((event, index) => (
            <div className="event-row" key={index}>
              <div className="event-date">{event.date}</div>
              <div className="event-details">
                <strong>{event.title}</strong>
                <span>{event.type}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="timetable-footer">
        <strong>Note:</strong> This timetable contains sample information.
        Actual schedules will be loaded from the college database later.
      </p>
    </div>
  );
}

export default Timetable;
