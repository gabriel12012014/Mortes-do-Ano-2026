import React from 'react';
import { Person } from '../services/csvService';
import Card from './Card';
import './MasonryGrid.css';

interface MasonryGridProps {
    people: Person[];
}

const MasonryGrid: React.FC<MasonryGridProps> = ({ people }) => {
    if (people.length === 0) {
        return (
            <div className="empty-state">
                <p>Nenhum registro encontrado.</p>
            </div>
        );
    }

    return (
        <div className="masonry-grid">
            {people.map((person) => (
                <Card key={person.id} person={person} />
            ))}
        </div>
    );
};

export default MasonryGrid;
