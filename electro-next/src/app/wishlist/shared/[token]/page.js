'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import { products } from '@/data/products';
import { useCurrency } from '@/context/CurrencyContext';
import Link from 'next/link';

export default function SharedWishlistPage() {
  const params = useParams();
  const { formatPrice } = useCurrency();
  const [sharedProducts, setSharedProducts] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    try {
      const decoded = atob(params.token);
      const wishlistIds = JSON.parse(decoded);
      const foundProducts = wishlistIds
        .map(id => products.find(p => p.id === id))
        .filter(Boolean);
      
      if (foundProducts.length === 0) {
        setError(true);
      } else {
        setSharedProducts(foundProducts);
      }
    } catch (e) {
      setError(true);
    }
  }, [params.token]);

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Lista Compartilhada" tree={[{ label: 'Início', url: '/' }, { label: 'Lista Compartilhada', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              {error ? (
                <div className="alert alert-danger text-center">
                  <h3>Link inválido ou expirado</h3>
                  <p>Não foi possível carregar a lista de desejos compartilhada.</p>
                  <Link href="/store" className="primary-btn">Ir para a Loja</Link>
                </div>
              ) : (
                <>
                  <div className="section-title">
                    <h3 className="title">Lista Compartilhada</h3>
                    <p>{sharedProducts.length} produto(s) nesta lista</p>
                  </div>
                  
                  <div className="row">
                    {sharedProducts.map((product) => (
                      <div className="col-md-3 col-xs-6" key={product.id}>
                        <div className="product">
                          <div className="product-img">
                            <img src={product.image} alt={product.name} />
                            <div className="product-label">
                              {product.sale && <span className="sale">-{product.sale}%</span>}
                              {product.new && <span className="new">NOVO</span>}
                            </div>
                          </div>
                          <div className="product-body">
                            <p className="product-category">{product.category}</p>
                            <h3 className="product-name"><Link href={`/product/${product.id}`}>{product.name}</Link></h3>
                            <h4 className="product-price">{formatPrice(product.price)} <del className="product-old-price">{formatPrice(product.oldPrice)}</del></h4>
                            <div className="product-rating">
                              {[...Array(5)].map((_, i) => (
                                  <i key={i} className={i < product.rating ? "fa fa-star" : "fa fa-star-o"}></i>
                              ))}
                            </div>
                          </div>
                          <div className="add-to-cart">
                            <Link href={`/product/${product.id}`} className="add-to-cart-btn"><i className="fa fa-eye"></i> Ver Detalhes</Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
