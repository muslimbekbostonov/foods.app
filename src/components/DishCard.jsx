function DishCard({ dish, onAddToCart }) {
  
  const handleAddClick = () => {
    if (onAddToCart) {
      onAddToCart(dish);
    }
  };

  return (
    <div className="pb-10">
      <div className="flex flex-col items-center bg-[#1F1D2B] rounded-lg mt-20">
        {/* Ovqat rasmi */}
        <img
          className="w-35 h-35 sm:w-50 sm:h-50 rounded-full -mt-16 sm:-mt-18 object-cover"
          src={dish.image}
          alt={dish.name}
        />

        {/* Content */}
        <div className="flex flex-col items-center text-center text-white space-y-3 p-5">
          {/* Ovqat nomi */}
          <h2 className="text-base sm:text-lg font-medium">
            {dish.name}
          </h2>

          {/* Narx */}
          <p className="text-lg font-semibold">
            ${dish.price.toFixed(2)}
          </p>
          
          {/* Bowls soni */}
          <p className="text-[#ABBBC2]">
            {dish.bowls} Bowls available
          </p>

          {/* Add tugmasi */}
          <button 
            onClick={handleAddClick}
            className="font-bold bg-[#EA7C69] w-[90%] py-2 my-5 rounded-lg border-2 border-transparent hover:border-white transition-all duration-300"
          >
            Add
          </button> 
        </div>
      </div>
    </div>
  );
}

export default DishCard;