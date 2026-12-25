import React from 'react';
import './Credits.css';

const Credits: React.FC = () => {
    return (
        <footer className="credits-section">
            <div className="credits-container">
                <h3 className="credits-title">Créditos</h3>

                <div className="credits-list">
                    <div className="credits-row">
                        <span className="credits-label">Edição:</span>
                        <span className="credits-value">Rodrigo Ortega</span>
                    </div>

                    <div className="credits-row">
                        <span className="credits-label">Produção e seleção de fotos:</span>
                        <span className="credits-value">Daniel Silveira</span>
                    </div>

                    <div className="credits-row">
                        <span className="credits-label">Design e desenvolvimento:</span>
                        <span className="credits-value">Gabs</span>
                    </div>

                    <div className="credits-row">
                        <span className="credits-label">Coordenação (design e desenvolvimento):</span>
                        <span className="credits-value">Julio Dubiella</span>
                    </div>
                </div>


            </div>
        </footer>
    );
};

export default Credits;
