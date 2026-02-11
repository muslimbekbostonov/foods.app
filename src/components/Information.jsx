import { Phone, MapPin, Mail, Globe, ArrowLeft } from 'lucide-react';
import { FaWhatsapp, FaFacebookF, FaTelegramPlane, FaInstagram } from 'react-icons/fa';

function Information({ onClose }) {
  return (
    <>
    <div className='flex flex-col p-6'>

        <div className="flex items-center gap-2 pb-2">
            <button 
              onClick={onClose}
              className="text-white hover:text-[#EA7C69] transition cursor-pointer"
            >
              <ArrowLeft />
            </button>
            <h1 className="text-white text-3xl font-bold">Information</h1>
        </div>

        <div className='bg-[#252836] p-6 rounded-lg'>
            <div className='flex flex-col gap-6'>
                <div className='flex items-center gap-6 text-white font-bold hover:text-[#EA7C69] transition'>
                    <Phone size={25} />
                    <p>+998 71 000 00 71</p>
                </div>

                <div className='flex items-center gap-6 text-white font-bold hover:text-[#EA7C69] transition'>
                    <MapPin size={25} />
                    <p>Tashkent, str. Amir Temur 15</p>
                </div>

                <div className='flex items-center gap-6 text-white font-bold hover:text-[#EA7C69] transition'>
                    <Mail size={25} />
                    <p>F.P.D_77@gmail.com</p>
                </div>

                <div className='flex items-center gap-6 text-white font-bold hover:text-[#EA7C69] transition'>
                    <Globe size={25} />
                    <p>www.F.P.D_77.com</p>
                </div>

                <div className='flex p-2 gap-7 text-[#EA7C69] text-[25px]'>
                    <FaWhatsapp />
                    <FaFacebookF />
                    <FaTelegramPlane />
                    <FaInstagram />
                </div>
            </div>
        </div>
    </div>
    </>
  );
}

export default Information;