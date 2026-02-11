function CategoryTabs({ activeCategory, onCategoryChange }) {
  const categories = [
    "Hot Dishes",
    "Cold Dishes",
    "Soup",
    "Grill",
    "Appetizer",
    "Dessert",
  ];

  return (
    <div className="border-b border-[#393C49]">
      <div className="flex gap-4 sm:justify-between overflow-x-auto scrollbar-hide font-bold">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => onCategoryChange(item)}
            className={`relative pb-2 sm:pb-2 shrink-0
              ${activeCategory === item ? "text-[#EA7C69]" : "text-white"} 
              text-sm sm:text-xl
            `}
          >
            {item}

            {activeCategory === item && (
              <span className="absolute left-0 bottom-0 w-full h-1 bg-[#EA7C69] rounded-full"></span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryTabs;