'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductCarousel from '@/components/ProductCarousel';
import { products } from '@/data/products';

export default function Home() {
  const [activeTab, setActiveTab] = useState('tab1');

  const getFilteredProducts = () => {
    switch(activeTab) {
      case 'tab1': return products.filter(p => p.category === 'Notebooks');
      case 'tab2': return products.filter(p => p.category === 'Smartphones');
      case 'tab3': return products.filter(p => p.category === 'Câmeras');
      case 'tab4': return products.filter(p => p.category === 'Acessórios');
      default: return products;
    }
  };

  const filteredProducts = getFilteredProducts();

  return (
    <>
      <Header />
      <Navigation />
      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="title">Novos Produtos</h3>
                <div className="section-nav">
                  <ul className="section-tab-nav tab-nav">
                    <li className={activeTab === 'tab1' ? 'active' : ''}><a onClick={() => setActiveTab('tab1')}>Notebooks</a></li>
                    <li className={activeTab === 'tab2' ? 'active' : ''}><a onClick={() => setActiveTab('tab2')}>Smartphones</a></li>
                    <li className={activeTab === 'tab3' ? 'active' : ''}><a onClick={() => setActiveTab('tab3')}>Câmeras</a></li>
                    <li className={activeTab === 'tab4' ? 'active' : ''}><a onClick={() => setActiveTab('tab4')}>Acessórios</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-12">
              <div className="row">
                <div className="products-tabs">
                  <div id="tab1" className={`tab-pane active`}>
                    <ProductCarousel products={filteredProducts.length > 0 ? filteredProducts : products} />
                    <div id="slick-nav-1" className="products-slick-nav"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
