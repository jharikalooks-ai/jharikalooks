import { ShoppingBag, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-amber-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-800 rounded-lg flex items-center justify-center">
              <ShoppingBag className="text-amber-100 w-6 h-6" />
            </div>
            <span className="text-2xl font-serif font-bold text-amber-900 tracking-tight">SareeWholesale</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-amber-900 font-medium">
            <a href="#home" className="hover:text-amber-600 transition-colors">Home</a>
            <a href="#collections" className="hover:text-amber-600 transition-colors">Collections</a>
            <a href="#wholesale" className="hover:text-amber-600 transition-colors">Wholesale info</a>
            <a href={WHATSAPP_LINK("Hi, I'm interested in wholesale saree bulk buying.")} 
               target="_blank" 
               className="bg-green-600 text-white px-6 py-2.5 rounded-full flex items-center gap-2 hover:bg-green-700 transition-all shadow-lg shadow-green-200">
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
