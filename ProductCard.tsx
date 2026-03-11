import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { type Saree, WHATSAPP_LINK } from '../lib/constants';

const ProductCard = ({ saree }: { saree: Saree }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group bg-white rounded-2xl overflow-hidden border border-amber-100 shadow-sm hover:shadow-xl transition-all"
    >
      <div className="aspect-[3/4] overflow-hidden relative">
        <img 
          src={saree.image} 
          alt={saree.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-amber-900/90 text-amber-100 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
            {saree.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-serif font-bold text-amber-950 mb-2">{saree.name}</h3>
        <p className="text-amber-800/60 text-sm mb-4 line-clamp-2">{saree.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <div>
            <p className="text-xs text-amber-600 uppercase font-bold tracking-wider">Starting from</p>
            <p className="text-2xl font-bold text-amber-900">{saree.price}</p>
          </div>
          
          <a 
            href={WHATSAPP_LINK(`I'm interested in ${saree.name} bulk order.`)}
            target="_blank"
            className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center hover:bg-green-600 hover:text-white transition-all shadow-inner"
          >
            <MessageCircle className="w-6 h-6" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
