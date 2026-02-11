import { ArrowLeft, Plus, Minus, Trash } from 'lucide-react';
import { useState } from 'react';

function Orders({ orderItems = [], onUpdateQty, onRemoveItem, onUpdateNote, onClose }) {
  
  const [activeTab, setActiveTab] = useState('Dine In');

  // Bo'sh savat holati
  const isEmpty = orderItems.length === 0;

  // Hisoblash
  const discount = 0;
  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="h-full bg-[#1F1D2B] flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <button 
            onClick={onClose}
            className="text-white hover:text-[#EA7C69] transition cursor-pointer"
          >
            <ArrowLeft />
          </button>
          <h2 className="text-white text-2xl font-semibold">
            {isEmpty ? 'Orders' : 'Orders #34562'}
          </h2>
        </div>
      </div>

      {isEmpty ? (
        // BO'SH HOLAT
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24 lg:pb-6">
          <div className="flex flex-col text-center pt-15">
            <img src="/imgs/to_order.png" alt="No orders" />
            <h2 className="text-white text-2xl pt-8">No Order</h2>
            <p className="text-[#E0E6E9] pt-2 pb-20">Go find the products you like</p>
            <button 
              onClick={onClose}
              className="font-bold text-white bg-[#EA7C69] w-full py-2 my-5 rounded-lg border-2 border-transparent hover:border-white transition-all duration-300"
            >
              To Order
            </button> 
          </div>
        </div>
      ) : (
        // TO'LIQ HOLAT
        <>
          {/* Tabs */}
          <div className="px-6 flex gap-2 py-3">
            {['Dine In', 'To Go', 'Delivery'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg p-1 px-4 duration-300 ${
                  activeTab === tab
                    ? 'bg-[#EA7C69] text-white'
                    : 'bg-[#252836] text-[#EA7C69] hover:text-white hover:bg-[#EA7C69]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Header */}
          <div className="px-6 flex justify-between text-white font-bold p-1">
            <p>item</p>
            <div className="flex gap-15">
              <p>qty</p>
              <p>price</p>
            </div>
          </div>

          {/* Mahsulotlar ro'yxati - SCROLL */}
          <div className="flex-1 overflow-y-auto px-6 pt-5 space-y-5 scrollbar-hide pb-4">
            {orderItems.map(item => (
              <div key={item.id}>
                {/* Mahsulot ma'lumoti */}
                <div className="flex justify-between">
                  <img
                    className="rounded-full w-25 h-25 object-cover"
                    src={item.image}
                    alt={item.name}
                  />
                  <div className="flex flex-col justify-between text-white w-[55%]">
                    <p>{item.name}</p>
                    <p className="text-end">$ {item.price.toFixed(2)}</p>
                  </div>
                </div>

                {/* Miqdor va narx */}
                <div className="flex justify-between py-3">
                  <div className="text-white flex justify-between items-center w-[30%]">
                    <button 
                      onClick={() => onUpdateQty(item.id, item.qty - 1)}
                      className="bg-[#252836] p-1 rounded-xl hover:text-[#EA7C69] duration-200"
                    >
                      <Minus />
                    </button>
                    <p>{item.qty}</p>
                    <button 
                      onClick={() => onUpdateQty(item.id, item.qty + 1)}
                      className="bg-[#252836] p-1 rounded-xl hover:text-[#EA7C69] duration-200"
                    >
                      <Plus />
                    </button>
                  </div>
                  <p className="text-white">$ {(item.price * item.qty).toFixed(2)}</p>
                </div>

                {/* Izoh va o'chirish */}
                <div className="flex justify-between">
                  <input
                    type="text"
                    value={item.note}
                    onChange={(e) => onUpdateNote(item.id, e.target.value)}
                    placeholder="Order note..."
                    className="bg-[#393C49] border-2 border-[#4f525f85] py-2 text-start px-2 rounded-lg w-[80%] text-[#c6c9d4] outline-none"
                  />
                  <button 
                    onClick={() => onRemoveItem(item.id)}
                    className="border-2 border-[#EA7C69] text-[#EA7C69] p-2 rounded-lg hover:bg-[#EA7C69] hover:text-white duration-300"
                  >
                    <Trash />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Footer - DOIM PASTDA + MOBILE UCHUN PADDING */}
          <div className="px-6 border-t border-white/10 bg-[#1F1D2B] pb-24 lg:pb-6">
            {/* Hisob */}
            <div className="flex flex-col space-y-2 pt-6 text-xl">
              <div className="flex justify-between">
                <p className="text-[#ABBBC2]">Discount</p>
                <p className="text-white">$ {discount.toFixed(2)}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-[#ABBBC2]">Sub total</p>
                <p className="text-white">$ {subtotal.toFixed(2)}</p>
              </div>
            </div>

            {/* To'lov tugmasi */}
            <div className="pt-4">
              <button className="font-bold text-white bg-[#EA7C69] w-full py-3 rounded-lg border-2 border-transparent hover:border-white transition-all duration-200">
                Continue to Payment
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Orders;