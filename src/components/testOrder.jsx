import { ArrowLeft, Minus, Plus, Trash } from "lucide-react";

function TestOrders({ onClose }) {
  return (
    <div className="flex flex-col p-6">
      <div className="flex items-center gap-2 pb-2">
        <button
          onClick={onClose}
          className="text-white hover:text-[#EA7C69] transition cursor-pointer"
        >
          <ArrowLeft />
        </button>
        <h1 className="text-white text-3xl font-bold">TestOrders</h1>
      </div>

      
    </div>
  );
}

export default TestOrders;
