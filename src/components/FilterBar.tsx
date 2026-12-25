import React, { useState, useEffect, useRef } from 'react';
import './FilterBar.css';

interface FilterBarProps {
    areas: string[];
    activeFilter: 'all' | 'area' | 'month';
    filterValue: string;
    onFilterChange: (type: 'all' | 'area' | 'month', value?: string) => void;
    isVisible?: boolean; // New prop for mobile visibility
}

const FilterBar: React.FC<FilterBarProps> = ({ areas, activeFilter, filterValue, onFilterChange, isVisible = true }) => {
    const [isOpen, setIsOpen] = useState(false);
    // const [isExpanded, setIsExpanded] = useState(false); // Removed collapsible logic
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSelect = (value: string) => {
        if (value === '') {
            onFilterChange('all');
        } else {
            onFilterChange('area', value); // We assume 'area' for specific values now
        }
        setIsOpen(false);
    };

    return (
        <div className={`filter-bar ${!isVisible ? 'mobile-hidden' : ''}`}>
            {/* Header removed as per request */}

            <div className="filter-content fade-in">
                {/* Buttons removed, single dropdown only */}

                <div className="filter-selector fade-in" ref={dropdownRef}>
                    <div className="filter-label">Filtrar por</div>
                    <div
                        className={`custom-dropdown-trigger ${isOpen ? 'open' : ''}`}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <span className="dropdown-text">{activeFilter === 'all' ? 'Todos' : filterValue}</span>
                        <span className="dropdown-arrow">▼</span>
                        <svg className="filter-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
                        </svg>
                    </div>

                    {isOpen && (
                        <div className="custom-dropdown-menu">
                            <div className="dropdown-mobile-title">Filtrar por</div>
                            <div
                                className={`dropdown-item ${activeFilter === 'all' ? 'selected' : ''}`}
                                onClick={() => handleSelect('')}
                            >
                                Todos
                            </div>
                            {areas.map(option => (
                                <div
                                    key={option}
                                    className={`dropdown-item ${filterValue === option ? 'selected' : ''}`}
                                    onClick={() => handleSelect(option)}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FilterBar;
