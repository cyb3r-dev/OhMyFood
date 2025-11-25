'use client';

import RestaurantCard from '../RestaurantCard/RestaurantCard';

const RestaurantList = () => {
    const restaurants = [
        {
            id: '1',
            name: 'La palette du goût',
            location: 'Ménilmontant',
            image: '/images/restaurants/jay-wennington-N_Y88TWmGwA-unsplash.jpg',
            isNew: true,
            link: '/restaurants/la-palette-du-gout'
        },
        {
            id: '3',
            name: 'La note enchantée',
            location: 'Charonne',
            image: '/images/restaurants/stil-u2Lp8tXIcjw-unsplash.jpg',
            isNew: true,
            link: '/restaurants/la-note-enchantee'
        },
        {
            id: '2',
            name: 'À la française',
            location: 'Cité Rouge',
            image: '/images/restaurants/toa-heftiba-DQKerTsQwi0-unsplash.jpg',
            isNew: false,
            link: '/restaurants/a-la-francaise'
        },

        {
            id: '4',
            name: 'Le délice des sens',
            location: 'Folie-Méricourt',
            image: '/images/restaurants/louis-hansel-shotsoflouis-qNBGVyOCY8Q-unsplash.jpg',
            isNew: false,
            link: '/restaurants/le-delice-des-sens'
        }
    ];

    return (
        <section className="restaurants-section">
            <h2 className="restaurants-title">Restaurants</h2>
            <div className="restaurants-grid">
                {restaurants.map(restaurant => (
                    <RestaurantCard
                        key={restaurant.id}
                        restaurant={restaurant}
                    />
                ))}
            </div>
        </section>
    );
};

export default RestaurantList;