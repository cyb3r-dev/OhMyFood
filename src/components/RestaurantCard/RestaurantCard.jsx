'use client';

import { useState } from 'react';
import Link from 'next/link';

const RestaurantCard = ({ restaurant }) => {
    const [isLiked, setIsLiked] = useState(false);
    const {
        name = '',
        location = '',
        image = '',
        isNew = false,
        slug = ''
    } = restaurant || {};

    const handleHeartClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsLiked(!isLiked);
    };

    return (
        <article className="restaurant-card">
            <Link href={`/restaurant/${slug}`} className="restaurant-card__link">
                <div className="restaurant-card__image">
                    <img src={image} alt={name} />
                    {isNew && (
                        <div className="restaurant-card__badge">
                            <span>Nouveau</span>
                        </div>
                    )}
                </div>

                <div className="restaurant-card__content">
                    <div className="restaurant-card__info">
                        <h3 className="restaurant-card__title">{name}</h3>
                        <p className="restaurant-card__location">{location}</p>
                    </div>

                    <button
                        className={`restaurant-card__heart ${isLiked ? 'liked' : ''}`}
                        onClick={handleHeartClick}
                        aria-label={isLiked ? "Retirer des favoris" : "Ajouter aux favoris"}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill={isLiked ? "url(#gradient)" : "none"}
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#FF79DA" />
                                    <stop offset="100%" stopColor="#9356DC" />
                                </linearGradient>
                            </defs>
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                    </button>
                </div>
            </Link>
        </article>
    );
};

export default RestaurantCard;