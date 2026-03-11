import { ShoppingBag, Instagram, Facebook, Twitter, Mail, Phone } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../lib/constants';

const Footer = () => {
  return (
    <footer className="bg-amber-950 text-amber-50 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <ShoppingBag className="text-amber-400 w-8 h-8" />
              <span className="text-2xl font-serif font-bold tracking-tight">SareeWholesale</span>
            </div>
            <p className="text-amber-200/60 leading-relaxed mb-6">
              Leading wholesale supplier of premium traditional sarees. Empowering boutique owners and retailers worldwide.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-600 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-600 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-600 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-amber-200/60">
              <li><a href="#home" className="hover:text-amber-400 transition-colors">Home</a></li>
              <li><a href="#collections" className="hover:text-amber-400 transition-colors">New Arrivals</a></li>
              <li><a href="#wholesale" className="hover:text-amber-400 transition-colors">Wholesale Policy</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Catalog Download</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-amber-200/60">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Quality Assurance</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">FAQs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-amber-200/60">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-400 shrink-0" />
                <span>WhatsApp: {WHATSAPP_NUMBER}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 shrink-0" />
                <span>sales@sareewholesale.com</span>
              </li>
              <li className="mt-6">
                <p className="text-sm italic">Visit our warehouse:</p>
                <p className="mt-1">Surat Textile Market, Tower B, Gujarat, India</p>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:row justify-between items-center gap-4 text-sm text-amber-200/40">
          <p>© 2024 SareeWholesale. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
