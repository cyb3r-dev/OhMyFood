import restaurantsData from '../../../data/restaurants.json';
import MenuItem from '../../../components/MenuItem/MenuItem';
import RestaurantHeader from '../../../components/RestaurantHeader/RestaurantHeader';
import { notFound } from 'next/navigation';

export default async function RestaurantPage({ params }) {
    const { slug } = await params;
    
    const restaurant = restaurantsData.restaurants.find(restaurant => restaurant.slug === slug);
    
    if (!restaurant) {
        notFound();
    }
    
    return (
        <div className="restaurant-page">
            <div className="heroImage">
                <img 
                    src={restaurant.image} 
                    alt={restaurant.name}
                    className="image"
                />
            </div>
            <div className="mainWrapper">
                <div className="contentWrapper">
                    <RestaurantHeader name={restaurant.name} />
                    <div className="menu">
                        {restaurant.menu.entrées && restaurant.menu.entrées.length > 0 && (
                            <div className="menu-section">
                                <h3 className="sectionTitle">Entrées</h3>
                                <div className="menu-items">
                                    {restaurant.menu.entrées.map((item, index) => (
                                        <MenuItem 
                                            key={index}
                                            item={item}
                                            index={index}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                        {restaurant.menu.plats && restaurant.menu.plats.length > 0 && (
                            <div className="menu-section">
                                <h3 className="sectionTitle">Plats</h3>
                                <div className="menu-items">
                                    {restaurant.menu.plats.map((item, index) => (
                                        <MenuItem 
                                            key={index}
                                            item={item}
                                            index={index}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                        {restaurant.menu.desserts && restaurant.menu.desserts.length > 0 && (
                            <div className="menu-section">
                                <h3 className="sectionTitle">Desserts</h3>
                                <div className="menu-items">
                                    {restaurant.menu.desserts.map((item, index) => (
                                        <MenuItem 
                                            key={index}
                                            item={item}
                                            index={index}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    <button className="orderButton">
                        Commander
                    </button>
                </div>
            </div>
        </div>
    );
}