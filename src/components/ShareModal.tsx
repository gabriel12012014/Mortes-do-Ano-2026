import React, { useEffect, useState } from 'react';
import { FaFacebookF, FaWhatsapp, FaLink, FaTimes } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './ShareModal.css';

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    url: string;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, url }) => {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const shareLinks = [
        {
            name: 'Facebook',
            icon: <FaFacebookF />,
            action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
        },
        {
            name: 'X (Twitter)',
            icon: <FaXTwitter />,
            action: () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent("Mortes de 2026: veja famosos que morreram  - Retrospectiva G1")}&url=${encodeURIComponent(url)}`, '_blank')
        },
        {
            name: 'WhatsApp',
            icon: <FaWhatsapp />,
            action: () => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent("Mortes de 2026: veja famosos que morreram  - Retrospectiva G1\n" + url)}`, '_blank')
        },
        {
            name: copied ? 'Copiado!' : 'Copiar Link',
            icon: <FaLink />,
            action: handleCopy
        }
    ];

    return (
        <div className="share-modal-overlay" onClick={onClose}>
            <div className="share-modal-content" onClick={e => e.stopPropagation()}>
                <div className="share-modal-header">
                    <div className="share-modal-title-group">
                        <h3>Compartilhar</h3>
                        <p className="share-modal-subtitle">Escolha aonde compartilhar</p>
                    </div>
                    <button className="close-btn" onClick={onClose}>
                        <FaTimes />
                    </button>
                </div>

                <div className="share-options">
                    {shareLinks.map((link, index) => (
                        <button
                            key={index}
                            className="share-option-btn"
                            onClick={link.action}
                            title={link.name}
                        >
                            <span className="share-icon">{link.icon}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ShareModal;
