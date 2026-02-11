import { BadgePercent } from "lucide-react"
import { BiBell, BiHomeAlt } from "react-icons/bi"
import { CgShoppingBag } from "react-icons/cg"
import { HiOutlineChartPie, HiOutlineUser } from "react-icons/hi2"
import { IoMenu } from "react-icons/io5"
import { LuShoppingCart } from "react-icons/lu"

function Sidebar({ onInfoClick, onOrdersClick, onProfileClick, onTestClick, cartItemsCount = 0 }) {

  return (
    <>
    {/* Desktop Sidebar - chap tomonda */}
      <aside className="hidden lg:flex lg:flex-col lg:w-33 bg-[#1F1D2B] p-8 gap-8 items-center">
        
        {/* Menu - INFORMATION */}
        <button 
          onClick={onInfoClick}
          className="flex justify-center items-center w-20 h-20 rounded-[10px] text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white transition-colors duration-300"
        >
            <IoMenu size={30} />
        </button>

        {/* Home */}
        <button className="flex justify-center items-center w-20 h-20 rounded-[10px] text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white transition-colors duration-300">
            <BiHomeAlt size={30} />
        </button>

        {/* Discount */}
        <button className="flex justify-center items-center w-20 h-20 rounded-[10px] text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white transition-colors duration-300">
            <BadgePercent size={30} />
        </button>

        {/* Analytics */}
        <button className="flex justify-center items-center w-20 h-20 rounded-[10px] text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white transition-colors duration-300">
            <HiOutlineChartPie size={30} />
        </button>

        {/* Shopping Bag */}
        <button className="flex justify-center items-center w-20 h-20 rounded-[10px] text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white transition-colors duration-300">
            <CgShoppingBag size={30} />
        </button>

        {/* Notifications */}
        <button
            onClick={onTestClick} 
            className="flex justify-center items-center w-20 h-20 rounded-[10px] text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white transition-colors duration-300">
            <BiBell size={30} />
        </button>

        {/* Cart - ORDERS */}
        <button 
          onClick={onOrdersClick}
          className="relative flex justify-center items-center w-20 h-20 rounded-[10px] text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white transition-colors duration-300"
        >
            <LuShoppingCart size={30} />
            {cartItemsCount > 0 && (
              <span className="absolute top-2 right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
        </button>

        {/* User - PROFILE */}
        <button 
          onClick={onProfileClick}
          className="flex justify-center items-center w-20 h-20 rounded-[10px] text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white transition-colors duration-300"
        >
            <HiOutlineUser size={30} />
        </button>
      </aside>


      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#1F1D2B] lg:hidden border-t border-gray-800 z-50">
        <div className="flex flex-row justify-between items-center px-6 h-20">
          
          {/* Menu */}
          <button 
            onClick={onInfoClick}
            className="flex items-center justify-center w-12 h-12 text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white rounded-xl transition-colors duration-300"
          >
            <IoMenu size={26} />
          </button>

          {/* Analytics */}
          <button className="flex items-center justify-center w-12 h-12 text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white rounded-xl transition-colors duration-300">
            <HiOutlineChartPie size={26} />
          </button>

          {/* Home */}
          <button className="flex items-center justify-center w-12 h-12 text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white rounded-xl transition-colors duration-300">
            <BiHomeAlt size={26} />
          </button>

          {/* Cart */}
          <button 
            onClick={onOrdersClick}
            className="relative flex items-center justify-center w-12 h-12 text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white rounded-xl transition-colors duration-300"
          >
            <LuShoppingCart size={26} />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* User */}
          <button 
            onClick={onProfileClick}
            className="flex items-center justify-center w-12 h-12 text-[#EA7C69] hover:bg-[#EA7C69] hover:text-white rounded-xl transition-colors duration-300"
          >
            <HiOutlineUser size={26} />
          </button>
        </div>
      </nav>
    </>
  )
}

export default Sidebar