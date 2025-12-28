'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import Link from 'next/link';

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useCart();
  const { formatPrice } = useCurrency();
  const [copied, setCopied] = useState(false);

  const shareWishlist = () => {
    const wishlistData = wishlist.map(item => item.id);
    const encoded = btoa(JSON.stringify(wishlistData));
    const shareUrl = `${window.location.origin}/wishlist/shared/${encoded}`;
    
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }).catch(() => {
      prompt('Copie o link:', shareUrl);
    });
  };

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Lista de Desejos" tree={[{ label: 'Início', url: '/' }, { label: 'Favoritos', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="title">Lista de Desejos</h3>
                {wishlist.length > 0 && (
                  <button onClick={shareWishlist} className="btn btn-primary">
                    <i className="fa fa-share-alt"></i> {copied ? 'Link Copiado!' : 'Compartilhar Lista'}
                  </button>
                )}
              </div>
              
              {wishlist.length === 0 ? (
                <div className="text-center">
                  <h3>Sua lista de favoritos está vazia.</h3>
                  <Link href="/store" className="primary-btn">Ir para a Loja</Link>
                </div>
              ) : (
                <div className="row">
                  {wishlist.map((product) => (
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
                          <div className="product-btns">
                            <button onClick={() => removeFromWishlist(product.id)} className="main-btn icon-btn"><i className="fa fa-trash"></i></button>
                          </div>
                        </div>
                        <div className="add-to-cart">
                            <button className="add-to-cart-btn" onClick={() => addToCart(product)}><i className="fa fa-shopping-cart"></i> Adicionar</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
