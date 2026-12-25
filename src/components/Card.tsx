import React from 'react';
import { Person } from '../services/csvService';
import './Card.css';

interface CardProps {
    person: Person;
}

const Card: React.FC<CardProps> = ({ person }) => {
    return (
        <div className={`card ${person.isFeatured ? 'featured' : ''}`}>
            <div className="card-image-wrapper">
                <a href={person.link} target="_blank" rel="noopener noreferrer" className="card-link">
                    <img src={person.image} alt={person.name} className="card-image" loading="lazy" />
                    <div className="card-overlay">
                        <div className="card-top-info">
                            <div className="card-area-badge">{person.area}</div>
                        </div>
                        <div className="card-bottom-info">
                            <div className="card-header">
                                <h2 className="card-name">{person.name}</h2>
                            </div>
                            <div className="card-meta-row">
                                <span className="card-age">{person.age}</span>
                                <span className="card-separator">•</span>
                                <span className="card-role">{person.role}</span>
                            </div>
                            <div className="card-footer">
                                <span className="card-credits">Foto: {person.credits}</span>
                                <span className="card-date">{person.month}</span>
                            </div>
                        </div>

                    </div>
                </a>
            </div>
        </div>
    );
};

export default Card;
