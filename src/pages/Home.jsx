import { useState } from 'react';
import Header from '../components/Header';
import CategoryTabs from '../components/CategoryTabs';
import DishesGrid from '../components/DishesGrid';

function Home({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('Hot Dishes');

  return (
    <div className="min-h-screen bg-[#252836] px-4 sm:px-8 md:px-10 pt-6 sm:pt-10 space-y-10">
      <Header />
      
      <CategoryTabs 
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      
      <DishesGrid 
        activeCategory={activeCategory}
        onAddToCart={onAddToCart}
        onCategoryChange={setActiveCategory}
      />
    </div>
  );
}

export default Home;