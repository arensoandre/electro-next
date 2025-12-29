'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';

export default function CartPage() {
  const { cart, cartTotal, total, discount, coupon, applyCoupon, removeCoupon, removeFromCart, updateQty } = useCart();
  const { formatPrice } = useCurrency();
  const [couponCode, setCouponCode] = useState('');

  const handleApplyCoupon = () => {
    applyCoupon(couponCode);
  };

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Carrinho de Compras" tree={[{ label: 'Início', url: '/' }, { label: 'Carrinho', active: true }]} />

      <div className="section" style={{ paddingTop: '10px' }}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title" style={{ marginTop: '0px' }}>
                <p style={{ textAlign: 'right', fontSize: '12px', color: '#565959' }}>Preço</p>
                <div style={{ borderBottom: '1px solid #ddd', marginTop: '5px' }}></div>
              </div>
            </div>

            {cart.length === 0 ? (
              <div className="col-md-12 text-center">
                <h3>Seu carrinho está vazio.</h3>
                <br />
                <Link href="/store" className="primary-btn">Continuar Comprando</Link>
              </div>
            ) : (
              <>
                <div className="col-md-9">
                  <div className="cart-list-view">
                    {cart.map((item) => (
                      <div className="product-widget" key={item.id} style={{ display: 'flex', alignItems: 'flex-start', padding: '20px 0', borderBottom: '1px solid #E4E7ED', backgroundColor: '#FFF', margin: 0 }}>
                        
                        {/* Image Column */}
                        <div className="product-img" style={{ position: 'relative', width: '180px', marginRight: '20px', flexShrink: 0, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
                          <img src={item.image} alt={item.name} style={{ maxHeight: '150px', maxWidth: '100%' }} />
                        </div>

                        {/* Details Column */}
                        <div className="product-body" style={{ flexGrow: 1, textAlign: 'left', padding: 0, minHeight: 'auto' }}>
                          
                          {/* Title & Price Row */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <div style={{ paddingRight: '20px' }}>
                                <h3 className="product-name" style={{ fontSize: '18px', marginBottom: '5px', lineHeight: '1.3' }}>
                                    <Link href={`/product/${item.id}`} style={{ fontWeight: '500' }}>{item.name}</Link>
                                </h3>
                                <div style={{ fontSize: '12px', color: '#007600', marginBottom: '5px' }}>Em estoque</div>
                                <div style={{ fontSize: '12px', color: '#565959', marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                                    <input type="checkbox" style={{ marginRight: '5px' }} /> Este pedido é para presente
                                </div>
                              </div>
                              
                              <div style={{ textAlign: 'right', minWidth: '100px' }}>
                                <h4 className="product-price" style={{ color: '#333', fontSize: '18px', fontWeight: 'bold', display: 'block', marginBottom: '0' }}>
                                    {formatPrice(item.price)}
                                </h4>
                                {item.oldPrice > item.price && (
                                    <div style={{ color: '#565959', textDecoration: 'line-through', fontSize: '12px' }}>
                                        {formatPrice(item.oldPrice)}
                                    </div>
                                )}
                              </div>
                          </div>

                          {/* Actions Row */}
                          <div className="cart-options" style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '10px' }}>
                             <div className="qty-control" style={{ display: 'flex', alignItems: 'center', border: '1px solid #E4E7ED', borderRadius: '8px', padding: '5px 10px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
                                <span style={{ fontSize: '12px', color: '#565959', marginRight: '5px' }}>Qtd:</span>
                                <button 
                                  onClick={() => updateQty(item.id, item.qty - 1)}
                                  disabled={item.qty <= 1}
                                  style={{ border: 'none', background: 'transparent', fontSize: '14px', color: '#333', cursor: 'pointer', padding: '0 5px' }}
                                >-</button>
                                <span style={{ margin: '0 5px', minWidth: '15px', textAlign: 'center', fontWeight: 'bold' }}>{item.qty}</span>
                                <button 
                                  onClick={() => updateQty(item.id, item.qty + 1)}
                                  style={{ border: 'none', background: 'transparent', fontSize: '14px', color: '#333', cursor: 'pointer', padding: '0 5px' }}
                                >+</button>
                             </div>
                             
                             <div style={{ height: '15px', borderLeft: '1px solid #ddd' }}></div>

                             <div className="delete-option">
                                <button onClick={() => removeFromCart(item.id)} style={{ border: 'none', background: 'transparent', color: '#007185', cursor: 'pointer', fontSize: '12px' }}>
                                    Excluir
                                </button>
                             </div>

                             <div style={{ height: '15px', borderLeft: '1px solid #ddd' }}></div>

                             <div className="save-option">
                                <button style={{ border: 'none', background: 'transparent', color: '#007185', cursor: 'pointer', fontSize: '12px' }}>
                                    Salvar para mais tarde
                                </button>
                             </div>
                             
                             <div style={{ height: '15px', borderLeft: '1px solid #ddd' }}></div>

                             <div className="share-option">
                                <button style={{ border: 'none', background: 'transparent', color: '#007185', cursor: 'pointer', fontSize: '12px' }}>
                                    Compartilhar
                                </button>
                             </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                     <div style={{ textAlign: 'right', marginTop: '20px', fontSize: '18px' }}>
                        Subtotal ({cart.reduce((a, c) => a + c.qty, 0)} itens): <strong style={{ fontWeight: 'bold' }}>{formatPrice(cartTotal)}</strong>
                     </div>

                  </div>
                </div>

                <div className="col-md-3">
                    <div className="cart-summary" style={{ backgroundColor: '#f3f3f3', padding: '20px', border: '1px solid #ddd', borderRadius: '4px' }}>
                        <div style={{ marginBottom: '15px', color: '#007600', fontSize: '12px' }}>
                            <i className="fa fa-check-circle"></i> Seu pedido se qualifica para frete GRÁTIS.
                        </div>
                        
                        <div className="order-col" style={{ marginBottom: '10px' }}>
                            <div style={{ fontSize: '14px', display: 'flex', justifyContent: 'space-between' }}>
                                <span>Subtotal ({cart.reduce((a, c) => a + c.qty, 0)} itens):</span>
                                <strong>{formatPrice(cartTotal)}</strong>
                            </div>
                        </div>

                        {discount > 0 && (
                           <div className="order-col" style={{ marginBottom: '10px' }}>
                               <div style={{ fontSize: '14px', display: 'flex', justifyContent: 'space-between', color: '#D10024' }}>
                                   <span>Desconto ({coupon?.code}):</span>
                                   <strong>- {formatPrice(discount)}</strong>
                               </div>
                           </div>
                        )}

                        <div className="order-col" style={{ marginBottom: '20px', paddingTop: '10px', borderTop: '1px solid #ddd' }}>
                            <div style={{ fontSize: '18px', display: 'flex', justifyContent: 'space-between' }}>
                                <strong>Total:</strong>
                                <strong style={{ color: '#D10024' }}>{formatPrice(total)}</strong>
                            </div>
                        </div>

                        {/* Coupon Section */}
                        <div className="coupon-section" style={{ marginBottom: '20px' }}>
                           {!coupon ? (
                             <div style={{ display: 'flex', gap: '5px' }}>
                               <input 
                                 type="text" 
                                 placeholder="Cupom de desconto" 
                                 className="input" 
                                 value={couponCode}
                                 onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                 style={{ fontSize: '13px', padding: '0 10px', height: '35px', flex: 1 }}
                               />
                               <button 
                                 onClick={handleApplyCoupon}
                                 className="primary-btn" 
                                 style={{ padding: '0 15px', height: '35px', lineHeight: '35px', fontSize: '12px' }}
                               >
                                 Aplicar
                               </button>
                             </div>
                           ) : (
                             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', padding: '10px', border: '1px dashed #D10024', borderRadius: '4px' }}>
                               <span style={{ fontSize: '13px', color: '#D10024', fontWeight: 'bold' }}>
                                 <i className="fa fa-tag"></i> {coupon.code}
                               </span>
                               <button 
                                 onClick={removeCoupon}
                                 style={{ border: 'none', background: 'none', color: '#666', fontSize: '18px', cursor: 'pointer', lineHeight: 1 }}
                                 title="Remover cupom"
                               >
                                 &times;
                               </button>
                             </div>
                           )}
                        </div>

                        <div style={{ marginBottom: '20px', fontSize: '12px' }}>
                             <input type="checkbox" style={{ marginRight: '5px' }} /> Este pedido contém um presente
                        </div>
                        <Link href="/checkout" className="primary-btn order-submit" style={{ width: '100%', display: 'block', borderRadius: '8px', fontSize: '14px', textTransform: 'none' }}>
                            Fechar pedido
                        </Link>
                        
                        <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', backgroundColor: '#FFF', borderRadius: '4px' }}>
                            <h5 style={{ fontSize: '14px', fontWeight: 'bold' }}>Relacionado aos itens que você visualizou</h5>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                <div style={{ width: '60px', height: '60px', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <i className="fa fa-image" style={{ color: '#ccc' }}></i>
                                </div>
                                <div>
                                    <div style={{ fontSize: '12px', color: '#007185' }}>Produto Sugerido Exemplo</div>
                                    <div style={{ color: '#B12704', fontSize: '12px', fontWeight: 'bold' }}>{formatPrice(199.00)}</div>
                                    <button style={{ fontSize: '10px', padding: '2px 5px', border: '1px solid #ddd', background: '#FFD814', borderRadius: '10px', marginTop: '5px' }}>Adicionar ao carrinho</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <Newsletter />
      <Footer />
    </>
  );
}
