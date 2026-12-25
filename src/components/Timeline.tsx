import React from 'react';
import './Timeline.css';

interface TimelineProps {
    months: string[];
    activeMonth: string | null;
    onMonthClick: (month: string) => void;
    enabledMonths?: string[];
}

const Timeline: React.FC<TimelineProps> = ({ months, activeMonth, onMonthClick, enabledMonths }) => {
    return (
        <nav className="timeline-nav">
            <ul className="timeline-list">
                {months.map((month) => {
                    const isDisabled = enabledMonths && !enabledMonths.includes(month);
                    return (
                        <li
                            key={month}
                            className={`timeline-item ${activeMonth === month ? 'active' : ''} ${isDisabled ? 'disabled' : ''}`}
                            onClick={() => !isDisabled && onMonthClick(month)}
                        >
                            <span className="timeline-dot"></span>
                            <span className="timeline-month">{month}</span>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};

export default Timeline;
