import { BrowserRouter, Routes, Route, Link, useParams, Navigate } from 'react-router-dom';
import { useState, useMemo, useEffect } from 'react';
import { MessageCircle, ArrowLeft, Plus, Trash2, LogIn, Settings, Image as ImageIcon, X } from 'lucide-react';
import { useData } from './lib/useData';
import { type Product, type Category } from './lib/store';
import BannerCarousel from './components/BannerCarousel';

// --- Error Boundary Fallback ---
const ErrorFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
    <div className="text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops! Something went wrong.</h2>
      <p className="text-gray-600 mb-6">We're sorry for the inconvenience. Please try refreshing the page.</p>
      <button 
        onClick={() => window.location.reload()}
        className="px-6 py-3 bg-rose-600 text-white rounded-xl font-bold"
      >
        Refresh Page
      </button>
    </div>
  </div>
);

// --- Shared Components ---

const Header = () => {
  const { config } = useData();
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={config?.logo || ''} alt="Jharika Looks" className="h-10 w-10 rounded-full object-cover" />
          <span className="text-xl font-bold text-gray-900">Jharika Looks ✨</span>
        </Link>
        <Link to="/admin" className="text-gray-400 hover:text-gray-600">
          <Settings className="w-5 h-5" />
        </Link>
      </div>
    </header>
  );
};

const Footer = () => {
  const { config } = useData();
  if (!config) return null;
  return (
    <footer className="bg-gray-50 border-t py-12 px-4 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-4">Jharika Looks ✨</h3>
          <p className="text-gray-600 mb-2">{config.address}</p>
          <p className="text-gray-600">Email: {config.email}</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Connect with us</h3>
          <a 
            href={`https://wa.me/${config.whatsapp.replace(/\D/g, '')}`} 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-green-600 font-bold"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp: {config.whatsapp}
          </a>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

const HomePage = () => {
  const { products, config } = useData();
  const newProducts = useMemo(() => products.filter(p => p.isNew), [products]);

  return (
    <div className="space-y-12">
      <BannerCarousel banners={config.banners} />

      {/* Main Categories */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 gap-4">
        <Link 
          to="/category/Saree"
          className="aspect-square relative rounded-2xl overflow-hidden group border border-rose-100"
        >
          <img src={config.sareeImage} alt="Saree" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-2">
            <span className="text-2xl font-bold text-white">Saree</span>
          </div>
        </Link>
        <Link 
          to="/category/Readymade"
          className="aspect-square relative rounded-2xl overflow-hidden group border border-teal-100"
        >
          <img src={config.readymadeImage} alt="Readymade" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-2">
            <span className="text-2xl font-bold text-white">Readymade</span>
          </div>
        </Link>
      </div>

      {/* New Added Section */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900">New Arrivals ✨</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {newProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Middle Promo Banner */}
      <div className="max-w-7xl mx-auto px-4 h-[200px] md:h-[350px] overflow-hidden rounded-2xl">
        <img src={config.midBanner} alt="Promo Banner" className="w-full h-full object-cover" />
      </div>

      {/* All Products Section */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900">All Products 🛍️</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

const CategoryPage = () => {
  const { type } = useParams();
  const { categories } = useData();
  const subCats = useMemo(() => categories.filter(c => c.parent === type), [categories, type]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/" className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h2 className="text-3xl font-bold text-gray-900">{type} Categories</h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {subCats.map(cat => (
          <Link 
            key={cat.id} 
            to={`/products/${cat.name}`}
            className="group block"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-3 border border-gray-100 shadow-sm">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <h3 className="text-center font-bold text-lg text-gray-800">{cat.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

const ProductListPage = () => {
  const { subCat } = useParams();
  const { products } = useData();
  const filteredProducts = useMemo(() => products.filter(p => p.subCategory === subCat), [products, subCat]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link to={-1 as any} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h2 className="text-3xl font-bold text-gray-900">{subCat} Collection</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const { products, config } = useData();
  const product = products.find(p => p.id === id);
  const [qty, setQty] = useState(product?.moq || 1);

  if (!product) return <div className="p-10 text-center">Product not found</div>;

  const handleWhatsApp = () => {
    const message = `*Inquiry from Jharika Looks*\n\nProduct: ${product.name}\nPrice: ₹${product.price}\nQuantity: ${qty}\nSub-Category: ${product.subCategory}\n\nImage: ${product.image}`;
    window.open(`https://wa.me/${config.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-[3/4] rounded-3xl overflow-hidden border">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col">
          <Link to={-1 as any} className="flex items-center gap-2 text-gray-500 mb-6 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4" /> Back to collection
          </Link>
          <span className="text-rose-600 font-bold mb-2">{product.subCategory}</span>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <p className="text-2xl font-bold text-gray-900 mb-6">₹{product.price}</p>
          <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>
          
          <div className="bg-gray-50 p-6 rounded-2xl mb-8 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-gray-700">Quantity</span>
              <span className="text-sm text-rose-600 font-medium">Min Buy: {product.moq}</span>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setQty(Math.max(product.moq, qty - 1))}
                className="w-12 h-12 rounded-xl border-2 border-gray-200 flex items-center justify-center text-2xl hover:border-gray-900 transition-colors"
              >
                -
              </button>
              <input 
                type="number" 
                value={qty} 
                onChange={(e) => setQty(Math.max(product.moq, parseInt(e.target.value) || product.moq))}
                className="w-20 text-center text-xl font-bold bg-transparent border-b-2 border-gray-900 focus:outline-none"
              />
              <button 
                onClick={() => setQty(qty + 1)}
                className="w-12 h-12 rounded-xl border-2 border-gray-200 flex items-center justify-center text-2xl hover:border-gray-900 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <button 
            onClick={handleWhatsApp}
            disabled={qty < product.moq}
            className="w-full py-5 bg-green-600 text-white rounded-2xl font-bold text-xl flex items-center justify-center gap-3 hover:bg-green-700 transition-all shadow-xl shadow-green-900/10 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <MessageCircle className="w-6 h-6" />
            Buy Now on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product }: { product: Product }) => (
  <Link to={`/product/${product.id}`} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="aspect-[3/4] overflow-hidden relative">
      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      {product.isNew && (
        <span className="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">New</span>
      )}
    </div>
    <div className="p-3">
      <h4 className="font-bold text-gray-900 truncate mb-1">{product.name}</h4>
      <div className="flex items-center justify-between">
        <span className="text-rose-600 font-bold">₹{product.price}</span>
        <span className="text-[10px] text-gray-400 font-medium">Min Buy: {product.moq}</span>
      </div>
    </div>
  </Link>
);

// --- Admin Panel ---

const AdminLogin = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'jharikalooks@gmail.com' && pass === 'Abhay@9006') {
      onLogin();
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <form onSubmit={handleLogin} className="w-full max-w-md bg-white p-8 rounded-3xl border shadow-xl">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600">
            <LogIn className="w-8 h-8" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center mb-8">Admin Access</h2>
        {error && <p className="text-red-500 text-sm text-center mb-4 bg-red-50 py-2 rounded-lg">{error}</p>}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-rose-500 outline-none" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              value={pass} 
              onChange={e => setPass(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-rose-500 outline-none" 
            />
          </div>
          <button className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors">
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

const AdminDashboard = () => {
  const { products, setProducts, categories, setCategories, config, setConfig } = useData();
  const [activeTab, setActiveTab] = useState<'products' | 'categories' | 'settings'>('products');

  const addProduct = () => {
    const newP: Product = {
      id: Date.now().toString(),
      name: 'New Product',
      price: 0,
      image: 'https://images.pexels.com/photos/6069565/pexels-photo-6069565.jpeg',
      category: 'Saree',
      subCategory: categories[0]?.name || '',
      moq: 1,
      description: '',
      isNew: true
    };
    setProducts([newP, ...products]);
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const addCategory = () => {
    const newC: Category = {
      id: Date.now().toString(),
      name: 'New Category',
      parent: 'Saree',
      image: 'https://images.pexels.com/photos/6069565/pexels-photo-6069565.jpeg'
    };
    setCategories([...categories, newC]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:row items-center justify-between mb-8 gap-4">
        <h2 className="text-3xl font-bold">Admin Dashboard</h2>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('products')}
            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'products' ? 'bg-white shadow-sm text-rose-600' : 'text-gray-500'}`}
          >
            Products
          </button>
          <button 
            onClick={() => setActiveTab('categories')}
            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'categories' ? 'bg-white shadow-sm text-rose-600' : 'text-gray-500'}`}
          >
            Categories
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'settings' ? 'bg-white shadow-sm text-rose-600' : 'text-gray-500'}`}
          >
            Settings
          </button>
        </div>
      </div>

      {activeTab === 'products' && (
        <div className="space-y-6">
          <button onClick={addProduct} className="flex items-center gap-2 px-6 py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700">
            <Plus className="w-5 h-5" /> Add New Product
          </button>
          <div className="grid grid-cols-1 gap-4">
            {products.map(p => (
              <div key={p.id} className="bg-white p-6 rounded-2xl border shadow-sm flex flex-col lg:row gap-6">
                <div className="w-full lg:w-32 h-32 rounded-xl overflow-hidden border shrink-0">
                  <img src={p.image} className="w-full h-full object-cover" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 flex-grow">
                  <input 
                    value={p.name} 
                    onChange={e => updateProduct(p.id, { name: e.target.value })}
                    placeholder="Product Name"
                    className="px-4 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-rose-500"
                  />
                  <input 
                    type="number"
                    value={p.price} 
                    onChange={e => updateProduct(p.id, { price: parseInt(e.target.value) || 0 })}
                    placeholder="Price"
                    className="px-4 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-rose-500"
                  />
                  <select 
                    value={p.subCategory}
                    onChange={e => updateProduct(p.id, { subCategory: e.target.value })}
                    className="px-4 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                  <input 
                    type="number"
                    value={p.moq} 
                    onChange={e => updateProduct(p.id, { moq: parseInt(e.target.value) || 1 })}
                    placeholder="MOQ"
                    className="px-4 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-rose-500"
                  />
                  <input 
                    value={p.image} 
                    onChange={e => updateProduct(p.id, { image: e.target.value })}
                    placeholder="Image URL"
                    className="px-4 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-rose-500 md:col-span-2 lg:col-span-3"
                  />
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={p.isNew} 
                      onChange={e => updateProduct(p.id, { isNew: e.target.checked })}
                      className="w-5 h-5 accent-rose-600"
                    />
                    <span className="text-sm font-bold text-gray-700">New Arrival</span>
                  </label>
                </div>
                <button onClick={() => deleteProduct(p.id)} className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors shrink-0 self-start lg:self-center">
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'categories' && (
        <div className="space-y-6">
          <button onClick={addCategory} className="flex items-center gap-2 px-6 py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700">
            <Plus className="w-5 h-5" /> Add Sub-Category
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map(c => (
              <div key={c.id} className="bg-white p-6 rounded-2xl border shadow-sm flex gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden border shrink-0">
                  <img src={c.image} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow space-y-3">
                  <input 
                    value={c.name} 
                    onChange={e => setCategories(categories.map(cat => cat.id === c.id ? { ...cat, name: e.target.value } : cat))}
                    className="w-full px-4 py-2 rounded-lg border"
                  />
                  <select 
                    value={c.parent}
                    onChange={e => setCategories(categories.map(cat => cat.id === c.id ? { ...cat, parent: e.target.value as any } : cat))}
                    className="w-full px-4 py-2 rounded-lg border"
                  >
                    <option value="Saree">Saree</option>
                    <option value="Readymade">Readymade</option>
                  </select>
                  <input 
                    value={c.image} 
                    onChange={e => setCategories(categories.map(cat => cat.id === c.id ? { ...cat, image: e.target.value } : cat))}
                    className="w-full px-4 py-2 rounded-lg border text-xs"
                    placeholder="Image URL"
                  />
                </div>
                <button 
                  onClick={() => setCategories(categories.filter(cat => cat.id !== c.id))}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg h-fit"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="max-w-2xl bg-white p-8 rounded-3xl border shadow-sm space-y-6">
          <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-rose-600" /> Branding & Home Images
            </h3>
            <div>
              <label className="block text-sm font-medium mb-1">Logo URL</label>
              <input value={config.logo} onChange={e => setConfig({ ...config, logo: e.target.value })} className="w-full px-4 py-2 rounded-lg border mb-4" />
              
              <label className="block text-sm font-medium mb-1">Saree Category Photo (Home Page)</label>
              <input value={config.sareeImage} onChange={e => setConfig({ ...config, sareeImage: e.target.value })} className="w-full px-4 py-2 rounded-lg border mb-4" />
              
              <label className="block text-sm font-medium mb-1">Readymade Category Photo (Home Page)</label>
              <input value={config.readymadeImage} onChange={e => setConfig({ ...config, readymadeImage: e.target.value })} className="w-full px-4 py-2 rounded-lg border mb-4" />

              <label className="block text-sm font-medium mb-1">Middle Promo Banner Photo</label>
              <input value={config.midBanner} onChange={e => setConfig({ ...config, midBanner: e.target.value })} className="w-full px-4 py-2 rounded-lg border" />
            </div>
            
            <div className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium">Carousel Banners</label>
                <button 
                  onClick={() => setConfig({ ...config, banners: [...config.banners, ''] })}
                  className="text-xs bg-rose-600 text-white px-2 py-1 rounded"
                >
                  Add Banner
                </button>
              </div>
              <div className="space-y-2">
                {config.banners.map((b, i) => (
                  <div key={i} className="flex gap-2">
                    <input 
                      value={b} 
                      onChange={e => {
                        const newBanners = [...config.banners];
                        newBanners[i] = e.target.value;
                        setConfig({ ...config, banners: newBanners });
                      }} 
                      className="flex-grow px-4 py-2 rounded-lg border text-sm" 
                      placeholder="Banner Image URL"
                    />
                    <button 
                      onClick={() => {
                        const newBanners = config.banners.filter((_, idx) => idx !== i);
                        setConfig({ ...config, banners: newBanners });
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="space-y-4 pt-6 border-t">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Settings className="w-5 h-5 text-rose-600" /> Contact Info
            </h3>
            <div>
              <label className="block text-sm font-medium mb-1">WhatsApp Number</label>
              <input value={config.whatsapp} onChange={e => setConfig({ ...config, whatsapp: e.target.value })} className="w-full px-4 py-2 rounded-lg border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input value={config.email} onChange={e => setConfig({ ...config, email: e.target.value })} className="w-full px-4 py-2 rounded-lg border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Address</label>
              <textarea value={config.address} onChange={e => setConfig({ ...config, address: e.target.value })} className="w-full px-4 py-2 rounded-lg border h-24" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AdminPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return isLoggedIn ? <AdminDashboard /> : <AdminLogin onLogin={() => setIsLoggedIn(true)} />;
};

// --- App Root ---

function App() {
  const { config } = useData();
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = (e: ErrorEvent) => {
      console.error("Caught global error:", e);
      setHasError(true);
    };
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) return <ErrorFallback />;
  if (!config) return <div className="min-h-screen flex items-center justify-center">Loading site configuration...</div>;

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:type" element={<CategoryPage />} />
            <Route path="/products/:subCat" element={<ProductListPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
