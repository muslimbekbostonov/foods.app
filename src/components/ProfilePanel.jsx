import { ArrowLeft, Clock4 } from "lucide-react";

function ProfilePanel({ onClose }) {
  return (
    <>
    <div className="p-6 space-y-5">

      <div className="flex items-center gap-2 pb-2">
        <button 
          onClick={onClose}
          className="text-white hover:text-[#EA7C69] transition cursor-pointer"
        >
          <ArrowLeft />
        </button>
        <h1 className="text-white text-3xl font-bold">Profile</h1>
      </div>

      <div className="bg-[#252836] p-2 rounded-lg">
        <div className="flex items-center gap-4 text-white">
          <div className="flex items-center justify-center text-5xl rounded-[50%] bg-[#1F1D2B] w-[80px] h-[80px]">D</div>
          <h2 className="text-3xl font-bold">Denis</h2>
        </div>
        
        <p className="text-red-500 flex justify-end cursor-pointer hover:text-red-400 transition">Edit profile</p>
      </div>

      <div className="bg-[#EA7C6942] p-2 py-6 rounded-lg text-white flex items-center gap-4 cursor-pointer hover:bg-[#EA7C69] transition">
        <Clock4 />
        <p>Order history</p>
      </div>
    </div>
    </>
  );
}

export default ProfilePanel;