import { SAREES } from '../lib/constants';
import ProductCard from './ProductCard';

const ProductGrid = () => {
  return (
    <section id="collections" className="py-24 bg-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-amber-950 mb-4">Our Trending Collections</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full mb-6" />
          <p className="text-amber-800/70 max-w-2xl mx-auto text-lg">
            Explore our curated selection of premium sarees. These are our best-sellers for bulk orders.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SAREES.map((saree) => (
            <ProductCard key={saree.id} saree={saree} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
