'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import ProductCard from '@/components/ProductCard';
import Newsletter from '@/components/Newsletter';
import Link from 'next/link';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useReviews } from '@/context/ReviewsContext';
import { useAuth } from '@/context/AuthContext';
import { useCurrency } from '@/context/CurrencyContext';

export default function ProductDetails() {
  const params = useParams();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [mainImage, setMainImage] = useState('');
  const [activeTab, setActiveTab] = useState('tab1');
  const [zoomOrigin, setZoomOrigin] = useState('center center');
  const [isZoomed, setIsZoomed] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const { addToCart, wishlist, addToWishlist, removeFromWishlist, compare, addToCompare, removeFromCompare } = useCart();
  const { getProductReviews, getProductRating, getProductRatingCounts, addReview, markHelpful, deleteReview } = useReviews();
  const { user } = useAuth();
  const { formatPrice } = useCurrency();
  
  // Find product by ID from params
  const productData = products.find(p => p.id === parseInt(params.id));
  
  const isInWishlist = productData && wishlist.some(item => item.id === productData.id);
  const isInCompare = productData && compare.some(item => item.id === productData.id);
  
  // Filter related products (same category, excluding current product)
  const relatedProducts = productData 
    ? products.filter(p => p.category === productData.category && p.id !== productData.id).slice(0, 4)
    : [];

  // Initialize main image when productData loads
  useEffect(() => {
    if (productData && productData.images && productData.images.length > 0) {
      setMainImage(productData.images[0]);
    } else if (productData) {
      setMainImage(productData.image);
    }
  }, [productData]);

  if (!productData) {
    return (
      <>
        <Header />
        <Navigation />
        <div className="section">
          <div className="container">
            <h3>Product not found</h3>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    addToCart(productData, qty);
  };

  const handleBuyNow = () => {
    addToCart(productData, qty);
    router.push('/checkout');
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
    setZoomOrigin('center center');
  };

  // Calculate generic delivery dates
  const today = new Date();
  const deliveryStart = new Date(today);
  deliveryStart.setDate(today.getDate() + 3);
  const deliveryEnd = new Date(today);
  deliveryEnd.setDate(today.getDate() + 5);
  const options = { day: 'numeric', month: 'short' };

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title={productData.name} tree={[{ label: 'Início', url: '/' }, { label: 'Categorias', url: '/store' }, { label: productData.category, url: '/store' }, { label: productData.name, active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            {/* Left Column: Images & Description */}
            <div className="col-md-7">
              <div className="row">
                {/* Thumbnails */}
                <div className="col-md-2">
                  <div id="product-imgs" className="product-imgs-vertical">
                    {productData.images && productData.images.map((img, index) => (
                      <div key={index} className={`product-preview ${mainImage === img ? 'product-preview-active' : ''}`} onClick={() => setMainImage(img)}>
                        <img src={img} alt="" />
                      </div>
                    ))}
                  </div>
                </div>
                {/* Main Image */}
                <div className="col-md-10">
                  <div id="product-main-img">
                    <div 
                      className="product-preview img-zoom-container"
                      onMouseMove={handleMouseMove}
                      onMouseLeave={handleMouseLeave}
                    >
                      <img 
                        src={mainImage || productData.image} 
                        alt={productData.name} 
                        style={{ 
                          transformOrigin: zoomOrigin, 
                          transform: isZoomed ? 'scale(2)' : 'scale(1)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Info Section - "What you need to know" */}
              <div className="product-info-section" style={{ marginTop: '40px' }}>
                <h4 className="title">O que você precisa saber sobre este produto</h4>
                <ul className="product-highlights">
                  <li>Alta qualidade e durabilidade garantida.</li>
                  <li>Design moderno e funcional para o dia a dia.</li>
                  <li>Compatível com as principais tecnologias do mercado.</li>
                  <li>Garantia de fábrica inclusa.</li>
                  <li>Excelente custo-benefício.</li>
                </ul>
                <div style={{ marginTop: '20px' }}>
                   <a href="#product-tab" onClick={(e) => { e.preventDefault(); document.getElementById('product-tab').scrollIntoView({ behavior: 'smooth' }); }} style={{color: '#3483fa', fontSize: '14px', fontWeight: '500'}}>Ver todas as características</a>
                </div>
              </div>
            </div>

            {/* Right Column: Buy Box & Details */}
            <div className="col-md-4 col-md-offset-1">
              <div className="product-details-right">
                <span className="product-condition">Novo | +100 vendidos</span>
                <h2 className="product-name" style={{ marginTop: '10px', fontSize: '22px' }}>{productData.name}</h2>
                
                <div className="product-rating" style={{ marginBottom: '15px' }}>
                   {[...Array(5)].map((_, i) => (
                      <i key={i} className={i < Math.round(getProductRating(productData.id)) ? "fa fa-star" : "fa fa-star-o"} style={{ color: '#D10024' }}></i>
                   ))}
                   <span style={{ marginLeft: '10px', color: '#8D99AE', fontSize: '12px' }}>{getProductReviews(productData.id).length} Avaliações</span>
                </div>

                {/* Price Section */}
                <div className="price-box" style={{ marginBottom: '20px' }}>
                  {productData.oldPrice > productData.price && (
                    <del className="product-old-price" style={{ color: '#999', fontSize: '14px' }}>{formatPrice(productData.oldPrice)}</del>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h3 className="product-price" style={{ fontSize: '32px', margin: '0', fontWeight: '300' }}>{formatPrice(productData.price)}</h3>
                    {productData.oldPrice > productData.price && (
                      <span className="discount-tag" style={{ color: '#00a650', fontSize: '16px', fontWeight: '500' }}>
                        {Math.round(((productData.oldPrice - productData.price) / productData.oldPrice) * 100)}% OFF
                      </span>
                    )}
                  </div>
                  <p style={{ marginTop: '5px', fontSize: '14px', color: '#00a650' }}>em 10x {formatPrice(productData.price / 10)} sem juros</p>
                  <a href="#" style={{ fontSize: '12px', color: '#3483fa' }}>Ver os meios de pagamento</a>
                </div>

                {/* Buy Box Card */}
                <div className="buy-box" style={{ border: '1px solid #e6e6e6', borderRadius: '8px', padding: '20px', backgroundColor: '#fff' }}>
                  
                  {/* Shipping */}
                  <div className="shipping-info" style={{ marginBottom: '20px' }}>
                    <p style={{ color: '#00a650', fontWeight: '600', marginBottom: '2px' }}>
                      <i className="fa fa-truck" style={{ marginRight: '8px' }}></i>
                      Chegará grátis entre {deliveryStart.toLocaleDateString('pt-BR', options)} e {deliveryEnd.toLocaleDateString('pt-BR', options)}
                    </p>
                    <a href="#" style={{ fontSize: '12px', color: '#3483fa', marginLeft: '24px' }}>Mais formas de entrega</a>
                  </div>

                  {/* Stock */}
                  <div className="stock-info" style={{ marginBottom: '20px' }}>
                    <span style={{ fontWeight: '600' }}>Estoque disponível</span>
                    <p style={{ fontSize: '12px', color: '#999', marginTop: '2px' }}>Quantidade: 1 unidade ({Math.floor(Math.random() * 50) + 1} disponíveis)</p>
                  </div>

                  {/* Quantity Selector */}
                  <div className="qty-selector" style={{ marginBottom: '20px' }}>
                     <div className="input-number" style={{ width: '100px' }}>
                        <input type="number" value={qty} readOnly />
                        <span className="qty-up" onClick={() => setQty(q => q + 1)}>+</span>
                        <span className="qty-down" onClick={() => setQty(q => Math.max(1, q - 1))}>-</span>
                     </div>
                  </div>

                  {/* Buttons */}
                  <div className="action-buttons">
                    <button onClick={handleBuyNow} className="primary-btn" style={{ width: '100%', marginBottom: '10px', borderRadius: '6px', height: '48px', fontSize: '16px' }}>
                      Comprar agora
                    </button>
                    <button onClick={handleAddToCart} className="secondary-btn" style={{ width: '100%', borderRadius: '6px', height: '48px', fontSize: '16px', backgroundColor: 'rgba(65,137,230,.15)', color: '#3483fa', border: 'none', fontWeight: '600' }}>
                      Adicionar ao carrinho
                    </button>
                  </div>

                  {/* Security / Seller */}
                  <div className="seller-info" style={{ marginTop: '20px', fontSize: '12px', color: '#999' }}>
                    <p><i className="fa fa-shield" style={{ marginRight: '5px' }}></i> Compra Garantida, receba o produto que está esperando ou devolvemos o dinheiro.</p>
                    <p style={{ marginTop: '10px' }}><i className="fa fa-trophy" style={{ marginRight: '5px' }}></i> Mercado Pontos. Você acumula pontos a cada compra.</p>
                  </div>
                </div>
                
                {/* Wishlist/Compare */}
                <div style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>
                  <button onClick={(e) => { e.preventDefault(); isInWishlist ? removeFromWishlist(productData.id) : addToWishlist(productData); }} style={{ background: 'none', border: 'none', color: '#3483fa', fontSize: '14px', cursor: 'pointer' }}>
                    {isInWishlist ? '❤️ Remov. da lista' : '💙 Adicionar à lista'}
                  </button>
                  <button onClick={(e) => { e.preventDefault(); isInCompare ? removeFromCompare(productData.id) : addToCompare(productData); }} style={{ background: 'none', border: 'none', color: '#3483fa', fontSize: '14px', cursor: 'pointer' }}>
                    {isInCompare ? '✓ Comparado' : '⇄ Comparar'}
                  </button>
                </div>

              </div>
            </div>
            {/* /Right Column */}

            {/* Product Tabs (Description, Details, Reviews) - Full Width Below */}
            <div className="col-md-12" style={{ marginTop: '60px' }}>
              <div id="product-tab">
                {/* product tab nav */}
                <ul className="tab-nav">
                  <li className={activeTab === 'tab1' ? 'active' : ''}><a onClick={(e) => { e.preventDefault(); setActiveTab('tab1'); }} href="#tab1">Descrição</a></li>
                  <li className={activeTab === 'tab2' ? 'active' : ''}><a onClick={(e) => { e.preventDefault(); setActiveTab('tab2'); }} href="#tab2">Detalhes</a></li>
                  <li className={activeTab === 'tab3' ? 'active' : ''}><a onClick={(e) => { e.preventDefault(); setActiveTab('tab3'); }} href="#tab3">Avaliações ({getProductReviews(productData.id).length})</a></li>
                </ul>
                {/* /product tab nav */}

                {/* product tab content */}
                <div className="tab-content">
                  {/* tab1  */}
                  <div id="tab1" className={`tab-pane fade ${activeTab === 'tab1' ? 'in active' : ''}`}>
                    <div className="row">
                      <div className="col-md-12">
                        <p>{productData.description}</p>
                      </div>
                    </div>
                  </div>
                  {/* /tab1  */}

                  {/* tab2  */}
                  <div id="tab2" className={`tab-pane fade ${activeTab === 'tab2' ? 'in active' : ''}`}>
                    <div className="row">
                      <div className="col-md-12">
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                      </div>
                    </div>
                  </div>
                  {/* /tab2  */}

                  {/* tab3  */}
                  <div id="tab3" className={`tab-pane fade ${activeTab === 'tab3' ? 'in active' : ''}`}>
                    <div className="row">
                      {/* Rating */}
                      <div className="col-md-3">
                        <div id="rating">
                          <div className="rating-avg">
                            <span>{getProductRating(productData.id)}</span>
                            <div className="rating-stars">
                              {[...Array(5)].map((_, i) => (
                                <i key={i} className={i < Math.round(getProductRating(productData.id)) ? "fa fa-star" : "fa fa-star-o"}></i>
                              ))}
                            </div>
                          </div>
                          <ul className="rating">
                            {[5, 4, 3, 2, 1].map(star => {
                              const counts = getProductRatingCounts(productData.id);
                              const total = getProductReviews(productData.id).length;
                              const percentage = total > 0 ? (counts[star] / total) * 100 : 0;
                              return (
                                <li key={star}>
                                  <div className="rating-stars">
                                    {[...Array(5)].map((_, i) => (
                                      <i key={i} className={i < star ? "fa fa-star" : "fa fa-star-o"}></i>
                                    ))}
                                  </div>
                                  <div className="rating-progress">
                                    <div style={{width: `${percentage}%`}}></div>
                                  </div>
                                  <span className="sum">{counts[star]}</span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                      {/* /Rating */}

                      {/* Reviews */}
                      <div className="col-md-6">
                        <div id="reviews">
                          <ul className="reviews">
                            {getProductReviews(productData.id).length > 0 ? (
                              getProductReviews(productData.id).map(review => (
                                <li key={review.id}>
                                  <div className="review-heading">
                                    <h5 className="name">{review.userName}</h5>
                                    <p className="date">{review.date}</p>
                                    <div className="review-rating">
                                      {[...Array(5)].map((_, i) => (
                                        <i key={i} className={i < review.rating ? "fa fa-star" : "fa fa-star-o empty"}></i>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="review-body">
                                    <p>{review.comment}</p>
                                  </div>
                                  <div style={{ marginTop: '10px', fontSize: '12px' }}>
                                    <button onClick={() => markHelpful(review.id)} style={{ border: 'none', background: 'none', color: '#3483fa', cursor: 'pointer', marginRight: '15px' }}>
                                      👍 Útil ({review.helpful})
                                    </button>
                                    {user && user.name === review.userName && (
                                      <button onClick={() => deleteReview(review.id)} style={{ border: 'none', background: 'none', color: '#D10024', cursor: 'pointer' }}>
                                        🗑️ Excluir
                                      </button>
                                    )}
                                  </div>
                                </li>
                              ))
                            ) : (
                              <li style={{ padding: '20px', textAlign: 'center' }}>
                                <p>Seja o primeiro a avaliar este produto!</p>
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>
                      {/* /Reviews */}

                      {/* Review Form */}
                      <div className="col-md-3">
                        <div id="review-form">
                          {user ? (
                            showReviewForm ? (
                              <form className="review-form" onSubmit={(e) => {
                                e.preventDefault();
                                const formData = new FormData(e.target);
                                const comment = formData.get('comment');
                                const rating = parseInt(formData.get('rating'));
                                if (comment && rating) {
                                  addReview({
                                    productId: productData.id,
                                    userName: user.name,
                                    rating,
                                    comment
                                  });
                                  setShowReviewForm(false);
                                  e.target.reset();
                                }
                              }}>
                                <input className="input" type="text" value={user.name} disabled />
                                <textarea className="input" name="comment" placeholder="Sua Avaliação" required></textarea>
                                <div className="input-rating">
                                  <span>Sua Nota: </span>
                                  <div className="stars">
                                    {[5, 4, 3, 2, 1].map(star => (
                                      <span key={star}>
                                        <input id={`star${star}`} name="rating" value={star} type="radio" required />
                                        <label htmlFor={`star${star}`} onClick={() => document.getElementById(`star${star}`).checked = true}></label>
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <button type="submit" className="primary-btn">ENVIAR</button>
                                <button type="button" className="secondary-btn" onClick={() => setShowReviewForm(false)} style={{ marginTop: '10px', marginLeft: '10px' }}>Cancelar</button>
                              </form>
                            ) : (
                              <button className="primary-btn" onClick={() => setShowReviewForm(true)} style={{ width: '100%' }}>Escrever Avaliação</button>
                            )
                          ) : (
                            <div style={{ textAlign: 'center', padding: '20px' }}>
                              <p>Faça login para avaliar este produto</p>
                              <Link href="/login" className="primary-btn" style={{ display: 'block', textDecoration: 'none', padding: '10px', textAlign: 'center' }}>Entrar</Link>
                            </div>
                          )}
                        </div>
                      </div>
                      {/* /Review Form */}
                    </div>
                  </div>
                  {/* /tab3  */}
                </div>
                {/* /product tab content  */}
              </div>
            </div>
            {/* /product tab */}
          </div>
          {/* /row */}
        </div>
        {/* /container */}
      </div>

      {/* Section */}
      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title text-center">
                <h3 className="title">Produtos Relacionados</h3>
              </div>
            </div>

            {relatedProducts.map(product => (
              <div key={product.id} className="col-md-3 col-xs-6">
                <ProductCard {...product} />
              </div>
            ))}

          </div>
        </div>
      </div>
      {/* /Section */}
    </>
  );
}