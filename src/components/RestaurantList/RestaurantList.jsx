'use client';

import RestaurantCard from '../RestaurantCard/RestaurantCard';
import restaurantsData from '../../data/restaurants.json';

const RestaurantList = () => {
    return (
        <section className="restaurants-section">
            <h2 className="restaurants-title">Restaurants</h2>
            <div className="restaurants-grid">
                {restaurantsData.restaurants.map(restaurant => (
                    <RestaurantCard
                        key={restaurant.id}
                        restaurant={{
                            ...restaurant,
                            slug: restaurant.slug
                        }}
                    />
                ))}
            </div>
        </section>
    );
};

export default RestaurantList;