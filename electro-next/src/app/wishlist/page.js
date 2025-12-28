'use client';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useCart();

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Lista de Desejos" tree={[{ label: 'Início', url: '/' }, { label: 'Favoritos', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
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
                          <h4 className="product-price">R$ {product.price.toFixed(2)} <del className="product-old-price">R$ {product.oldPrice.toFixed(2)}</del></h4>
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
