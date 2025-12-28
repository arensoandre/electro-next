'use client';

import { useState, Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import ProductCard from '@/components/ProductCard';
import Newsletter from '@/components/Newsletter';
import { products } from '@/data/products';

function StoreContent() {
  const searchParams = useSearchParams();
  const search = searchParams.get('search');
  const urlCategory = searchParams.get('category');
  
  const [priceRange, setPriceRange] = useState({ min: 1, max: 999 });
  const [selectedCategories, setSelectedCategories] = useState([]);

  // All available categories
  const allCategories = ['Notebooks', 'Smartphones', 'Câmeras', 'Acessórios', 'Tablets'];

  // Sync state with URL
  useEffect(() => {
    if (urlCategory) {
      setSelectedCategories([urlCategory]);
    } else {
        // If no category in URL and no search, reset (e.g. clicking "Loja" in breadcrumb)
        // If there is a search, we might want to keep categories cleared or not.
        // For now, if URL has no category, we assume "All Categories" unless user manually selects later.
        // But since this effect runs on mount/update of urlCategory, it's safe to reset.
        if (!search) {
             setSelectedCategories([]); 
        }
    }
  }, [urlCategory, search]);

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev => {
      if (prev.includes(category)) {
        return prev.filter(c => c !== category);
      } else {
        return [...prev, category];
      }
    });
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    // 1. Filter by Search
    if (search) {
       const lowerSearch = search.toLowerCase();
       return (
         product.name.toLowerCase().includes(lowerSearch) ||
         product.category.toLowerCase().includes(lowerSearch) ||
         (product.description && product.description.toLowerCase().includes(lowerSearch))
       );
    }

    // 2. Filter by Selected Categories
    if (selectedCategories.length > 0) {
      return selectedCategories.includes(product.category);
    }

    // 3. Price Filter
    if (product.price < priceRange.min || product.price > priceRange.max) return false;

    return true;
  });

  const handlePriceChange = (e, type) => {
    const val = parseInt(e.target.value) || 0;
    setPriceRange(prev => ({
      ...prev,
      [type]: val
    }));
  };

  const updatePrice = (type, change) => {
    setPriceRange(prev => ({
      ...prev,
      [type]: Math.max(0, prev[type] + change)
    }));
  };

  // Calculate counts
  const getCategoryCount = (catName) => {
    return products.filter(p => p.category === catName).length;
  };


  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb 
        title={selectedCategories.length > 0 ? selectedCategories.join(', ') : (search ? "Busca" : "Loja")} 
        tree={[
          { label: 'Início', url: '/' },
          { label: 'Loja', url: '/store' },
          { label: selectedCategories.length > 0 ? selectedCategories.join(', ') : (search ? `Busca: ${search}` : 'Todos os Produtos'), active: true }
        ]} 
      />

      <div className="section">
        <div className="container">
          <div className="row">
            {/* ASIDE */}
            <div id="aside" className="col-md-3">
              {/* aside Widget */}
              <div className="aside">
                <h3 className="aside-title">Categorias</h3>
                <div className="checkbox-filter">
                  {allCategories.map((cat, i) => (
                    <div key={i} className="input-checkbox">
                      <input 
                        type="checkbox" 
                        id={`category-${i}`} 
                        checked={selectedCategories.includes(cat)}
                        onChange={() => handleCategoryChange(cat)}
                      />
                      <label htmlFor={`category-${i}`}>
                        <span></span>
                        {cat}
                        <small>({getCategoryCount(cat)})</small>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              {/* /aside Widget */}

              {/* aside Widget */}
              <div className="aside">
                <h3 className="aside-title">Preço</h3>
                <div className="price-filter">
                  <div style={{ marginBottom: '15px' }}>
                    <input 
                      type="range" 
                      min="0" 
                      max="5000" 
                      value={priceRange.max} 
                      onChange={(e) => handlePriceChange(e, 'max')}
                      style={{ width: '100%' }}
                    />
                  </div>
                  <div className="input-number price-min">
                    <input 
                      id="price-min" 
                      type="number" 
                      value={priceRange.min} 
                      onChange={(e) => handlePriceChange(e, 'min')}
                    />
                    <span className="qty-up" onClick={() => updatePrice('min', 10)}>+</span>
                    <span className="qty-down" onClick={() => updatePrice('min', -10)}>-</span>
                  </div>
                  <span>-</span>
                  <div className="input-number price-max">
                    <input 
                      id="price-max" 
                      type="number" 
                      value={priceRange.max} 
                      onChange={(e) => handlePriceChange(e, 'max')}
                    />
                    <span className="qty-up" onClick={() => updatePrice('max', 10)}>+</span>
                    <span className="qty-down" onClick={() => updatePrice('max', -10)}>-</span>
                  </div>
                </div>
              </div>
              {/* /aside Widget */}
            </div>
            {/* /ASIDE */}

            {/* STORE */}
            <div id="store" className="col-md-9">
              {/* store top filter */}
              <div className="store-filter clearfix">
                <div className="store-sort">
                  <label>
                    Ordenar por:
                    <select className="input-select">
                      <option value="0">Populares</option>
                      <option value="1">Posição</option>
                    </select>
                  </label>
                  <label>
                    Mostrar:
                    <select className="input-select">
                      <option value="0">20</option>
                      <option value="1">50</option>
                    </select>
                  </label>
                </div>
                <ul className="store-grid">
                  <li className="active"><i className="fa fa-th"></i></li>
                  <li><a href="#"><i className="fa fa-th-list"></i></a></li>
                </ul>
              </div>
              {/* /store top filter */}

              {/* store products */}
              <div className="row">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map(product => (
                    <div key={product.id} className="col-md-4 col-xs-6">
                      <ProductCard {...product} />
                    </div>
                  ))
                ) : (
                  <div className="col-md-12">
                    <p>No products found matching your search.</p>
                  </div>
                )}
              </div>
              {/* /store products */}

              {/* store bottom filter */}
              <div className="store-filter clearfix">
                <span className="store-qty">Showing 20-100 products</span>
                <ul className="store-pagination">
                  <li className="active">1</li>
                  <li><a href="#">2</a></li>
                  <li><a href="#">3</a></li>
                  <li><a href="#">4</a></li>
                  <li><a href="#"><i className="fa fa-angle-right"></i></a></li>
                </ul>
              </div>
              {/* /store bottom filter */}
            </div>
            {/* /STORE */}
          </div>
          {/* /row */}
        </div>
        {/* /container */}
      </div>
      <Newsletter />
      <Footer />
    </>
  );
}

export default function Store() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <StoreContent />
    </Suspense>
  );
}
