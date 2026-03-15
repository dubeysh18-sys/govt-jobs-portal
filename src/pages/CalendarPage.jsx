import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search, Clock, AlertTriangle, FileText, Trophy } from 'lucide-react';
import { calendarEvents } from '../data/mockData';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function CalendarPage() {
    const [currentDate, setCurrentDate] = useState(new Date(2024, 9, 12)); // Oct 12, 2024 to match screenshot
    const navigate = useNavigate();

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const today = currentDate.getDate();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfWeek = new Date(year, month, 1).getDay();

    const eventDates = useMemo(() => {
        const map = {};
        calendarEvents.forEach(ev => {
            const d = new Date(ev.date);
            if (d.getMonth() === month && d.getFullYear() === year) {
                const day = d.getDate();
                if (!map[day]) map[day] = [];
                map[day].push(ev);
            }
        });
        return map;
    }, [month, year]);

    const todaysEvents = useMemo(() => {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(today).padStart(2, '0')}`;
        return calendarEvents.filter(ev => ev.date === dateStr);
    }, [year, month, today]);

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    const getEventIcon = (type) => {
        switch (type) {
            case 'exam': return <FileText size={18} />;
            case 'deadline': return <AlertTriangle size={18} />;
            case 'result': return <Trophy size={18} />;
            default: return <Clock size={18} />;
        }
    };

    const getEventColor = (type) => {
        switch (type) {
            case 'exam': return { bg: 'var(--primary-bg)', color: 'var(--primary)' };
            case 'deadline': return { bg: 'var(--warning-bg)', color: 'var(--warning-text)' };
            case 'result': return { bg: 'rgba(34, 197, 94, 0.1)', color: '#16A34A' };
            default: return { bg: 'var(--primary-bg)', color: 'var(--primary)' };
        }
    };

    return (
        <div className="page">
            <div className="page-header animate-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 className="page-title">Calendar</h1>
                <button style={{ color: 'var(--text-secondary)', padding: 4 }}>
                    <Search size={22} />
                </button>
            </div>

            {/* Month Nav */}
            <div className="calendar-nav animate-in animate-in-delay-1">
                <button className="calendar-nav-btn" onClick={prevMonth}><ChevronLeft size={20} /></button>
                <span className="calendar-month">{MONTHS[month]} {year}</span>
                <button className="calendar-nav-btn" onClick={nextMonth}><ChevronRight size={20} /></button>
            </div>

            {/* Calendar Grid */}
            <div className="calendar-grid animate-in animate-in-delay-2">
                <div className="calendar-weekdays">
                    {WEEKDAYS.map((d, i) => (
                        <div key={i} className="calendar-weekday">{d}</div>
                    ))}
                </div>
                <div className="calendar-days">
                    {Array.from({ length: firstDayOfWeek }, (_, i) => (
                        <div key={`empty-${i}`} className="calendar-day empty" />
                    ))}
                    {Array.from({ length: daysInMonth }, (_, i) => {
                        const day = i + 1;
                        const isToday = day === today;
                        const hasEvent = eventDates[day];
                        return (
                            <div
                                key={day}
                                className={`calendar-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}`}
                                onClick={() => {
                                    setCurrentDate(new Date(year, month, day));
                                }}
                            >
                                {day}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Today's Agenda */}
            <div className="agenda-section animate-in animate-in-delay-3">
                <div className="agenda-title">Today's Agenda</div>
                <div className="agenda-date">{MONTHS[month]} {today}, {year}</div>
                {todaysEvents.length === 0 && (
                    <div style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        No events for this day
                    </div>
                )}
                {todaysEvents.map((ev, i) => {
                    const colors = getEventColor(ev.type);
                    return (
                        <div key={i} className="agenda-item" onClick={() => navigate(`/exam/${ev.examId}`)}>
                            <div className="agenda-item-content">
                                <div className="agenda-item-title">{ev.title}</div>
                                {ev.time && (
                                    <div className="agenda-item-time">
                                        <Clock size={12} /> {ev.time}
                                    </div>
                                )}
                            </div>
                            <div className="agenda-item-icon" style={{ background: colors.bg, color: colors.color }}>
                                {getEventIcon(ev.type)}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
