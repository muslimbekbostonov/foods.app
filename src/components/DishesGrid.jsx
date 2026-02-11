import DishCard from './DishCard';
import { dishes } from '../data/dishes';

function DishesGrid({ activeCategory, onAddToCart, onCategoryChange }) {

  const filteredDishes = dishes.filter(
    dish => dish.category === activeCategory
  );

  return (
    <div className="flex flex-col items-center space-y-3">
      <div className="flex w-full items-center justify-between">
        <h2 className="text-white text-2xl font-semibold">Choose Dishes</h2>

        <select 
          value={activeCategory}
          onChange={(e) => onCategoryChange && onCategoryChange(e.target.value)}
          className="bg-[#1F1D2B] text-white rounded-lg p-3 outline-none"
        >
          <option>Hot Dishes</option>
          <option>Cold Dishes</option>
          <option>Soup</option>
          <option>Grill</option>
          <option>Appetizer</option>
          <option>Dessert</option>
        </select>
      </div>

      <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {filteredDishes.length === 0 ? (
          <p className="text-white col-span-full text-center">No dishes found</p>
        ) : (
          filteredDishes.map((dish) => (
            <DishCard 
              key={dish.id} 
              dish={dish}
              onAddToCart={onAddToCart}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default DishesGrid;