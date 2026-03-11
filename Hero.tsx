import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Hero = () => {
  return (
    <div id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-saree.jpg" 
          alt="Saree Collection" 
          className="w-full h-full object-cover brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block py-1 px-4 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 font-medium mb-6">
            Wholesale & Bulk Supplier
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Exquisite Sarees for Your <span className="text-amber-400 italic">Boutique</span>
          </h1>
          <p className="text-xl text-amber-50/80 mb-10 leading-relaxed max-w-lg">
            Direct from manufacturers. Premium Banarasi, Kanjivaram, and Handloom collections at unbeatable wholesale prices.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={WHATSAPP_LINK("Hi, I want to see your bulk catalog.")}
              target="_blank"
              className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-xl shadow-green-900/20"
            >
              <MessageCircle className="w-6 h-6" />
              Get Wholesale Catalog
            </a>
            <a 
              href="#collections"
              className="px-8 py-4 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all"
            >
              View Collections
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
