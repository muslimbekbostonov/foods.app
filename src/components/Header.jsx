import { Search } from "lucide-react"

function Header() {
  return (
    <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-0">
      {/* Yuqori qism */}
      <div className="text-white text-center sm:text-left">
        <h1 className="text-2xl sm:text-4xl font-bold pb-1 sm:pb-3">Jaegar Resto</h1>
        <h3 className="text-sm sm:text-base">Tuesday, 2 Feb 2021</h3>
      </div>

      {/* Search box */}
      <div className="flex justify-center items-center gap-3 w-full sm:w-[30%] bg-[#2D303E] rounded-lg p-3">
        <Search size={24} className="text-white sm:text-white" />
        <input
          className="w-full bg-transparent outline-none text-white placeholder-gray-400 text-sm sm:text-base"
          type="text"
          placeholder="Search for food, coffee, etc.."
        />
      </div>
    </div>
  )
}

export default Header
