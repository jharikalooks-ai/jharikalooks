import { useState, useEffect } from 'react';
import { type Product, type Category, type SiteConfig, INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_CONFIG } from './store';

export function useData() {
  // Ultra-safe localStorage getter
  const getSafe = (key: string, fallback: any) => {
    if (typeof window === 'undefined') return fallback;
    try {
      const saved = localStorage.getItem(key);
      if (!saved) return fallback;
      const parsed = JSON.parse(saved);
      return parsed || fallback;
    } catch (e) {
      console.warn(`Local storage error for ${key}:`, e);
      return fallback;
    }
  };

  const [products, setProducts] = useState<Product[]>(() => {
    const data = getSafe('jl_products', INITIAL_PRODUCTS);
    return Array.isArray(data) ? data : INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const data = getSafe('jl_categories', INITIAL_CATEGORIES);
    return Array.isArray(data) ? data : INITIAL_CATEGORIES;
  });
  
  const [config, setConfig] = useState<SiteConfig>(() => {
    const saved = getSafe('jl_config', null);
    
    // If no saved config, use defaults
    if (!saved) return INITIAL_CONFIG;

    // Start with a clean copy of the initial config to ensure all fields exist
    const merged = { ...INITIAL_CONFIG, ...saved };
    
    // Migration: banner (old) -> banners (new)
    if (saved.banner && (!saved.banners || !Array.isArray(saved.banners))) {
      merged.banners = [saved.banner];
    }

    // Final sanity check for banners
    if (!Array.isArray(merged.banners) || merged.banners.length === 0) {
      merged.banners = INITIAL_CONFIG.banners;
    }

    // Ensure midBanner exists
    if (!merged.midBanner) {
      merged.midBanner = INITIAL_CONFIG.midBanner;
    }

    return merged;
  });

  // Safe persistence
  useEffect(() => {
    try {
      localStorage.setItem('jl_products', JSON.stringify(products));
    } catch (e) {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('jl_categories', JSON.stringify(categories));
    } catch (e) {}
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem('jl_config', JSON.stringify(config));
    } catch (e) {}
  }, [config]);

  return {
    products, setProducts,
    categories, setCategories,
    config, setConfig
  };
}
