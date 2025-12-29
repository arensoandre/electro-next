'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useCurrency } from '@/context/CurrencyContext';

export default function Checkout() {
  const { cart, cartTotal, total, discount, coupon, applyCoupon, removeCoupon, clearCart, removeFromCart, updateQty } = useCart();
  const { addOrder } = useAuth();
  const router = useRouter();
  const { formatPrice } = useCurrency();

  const [couponCode, setCouponCode] = useState('');
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    country: '',
    zipCode: '',
    tel: '',
    createAccount: false,
    shipingDifferent: false,
    orderNotes: '',
    terms: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert('Seu carrinho está vazio!');
      return;
    }

    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = true;
    if (!formData.email) newErrors.email = true;
    if (!formData.address) newErrors.address = true;
    if (!formData.city) newErrors.city = true;
    if (!formData.country) newErrors.country = true;
    if (!formData.zipCode) newErrors.zipCode = true;
    if (!formData.tel) newErrors.tel = true;
    if (!formData.terms) newErrors.terms = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      alert('Por favor, preencha os campos obrigatórios e aceite os termos.');
      return;
    }

    // Simulate order processing
    setTimeout(() => {
      // Create Order
      const itemsString = cart.map(item => item.name).join(', ');
      addOrder({
        total: total,
        subTotal: cartTotal,
        discount: discount,
        couponCode: coupon ? coupon.code : null,
        items: itemsString.length > 30 ? itemsString.substring(0, 30) + '...' : itemsString,
        status: 'Em Trânsito' // Start as "Em Trânsito" for demo purposes
      });

      clearCart();
      router.push('/checkout/success');
    }, 1000);
  };

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Finalizar Compra" tree={[{ label: 'Finalizar Compra', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              {/* Billing Details */}
              <div className="billing-details">
                <div className="section-title">
                  <h3 className="title">Endereço de Cobrança</h3>
                </div>
                <div className="form-group">
                  <input 
                    className="input" 
                    type="text" 
                    name="firstName" 
                    placeholder="Nome" 
                    value={formData.firstName} 
                    onChange={handleInputChange} 
                    style={{ borderColor: errors.firstName ? '#D10024' : '' }}
                  />
                </div>
                <div className="form-group">
                  <input 
                    className="input" 
                    type="text" 
                    name="lastName" 
                    placeholder="Sobrenome" 
                    value={formData.lastName} 
                    onChange={handleInputChange} 
                  />
                </div>
                <div className="form-group">
                  <input 
                    className="input" 
                    type="email" 
                    name="email" 
                    placeholder="Email" 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    style={{ borderColor: errors.email ? '#D10024' : '' }}
                  />
                </div>
                <div className="form-group">
                  <input 
                    className="input" 
                    type="text" 
                    name="address" 
                    placeholder="Endereço" 
                    value={formData.address} 
                    onChange={handleInputChange} 
                    style={{ borderColor: errors.address ? '#D10024' : '' }}
                  />
                </div>
                <div className="form-group">
                  <input 
                    className="input" 
                    type="text" 
                    name="city" 
                    placeholder="Cidade" 
                    value={formData.city} 
                    onChange={handleInputChange} 
                    style={{ borderColor: errors.city ? '#D10024' : '' }}
                  />
                </div>
                <div className="form-group">
                  <input 
                    className="input" 
                    type="text" 
                    name="country" 
                    placeholder="País" 
                    value={formData.country} 
                    onChange={handleInputChange} 
                    style={{ borderColor: errors.country ? '#D10024' : '' }}
                  />
                </div>
                <div className="form-group">
                  <input 
                    className="input" 
                    type="text" 
                    name="zipCode" 
                    placeholder="CEP" 
                    value={formData.zipCode} 
                    onChange={handleInputChange} 
                    style={{ borderColor: errors.zipCode ? '#D10024' : '' }}
                  />
                </div>
                <div className="form-group">
                  <input 
                    className="input" 
                    type="tel" 
                    name="tel" 
                    placeholder="Telefone" 
                    value={formData.tel} 
                    onChange={handleInputChange} 
                    style={{ borderColor: errors.tel ? '#D10024' : '' }}
                  />
                </div>
                <div className="form-group">
                  <div className="input-checkbox">
                    <input type="checkbox" id="create-account" />
                    <label htmlFor="create-account">
                      <span></span>
                      Criar uma conta?
                    </label>
                    <div className="caption">
                      <p>Crie uma conta para acompanhar seus pedidos e agilizar compras futuras.</p>
                      <input className="input" type="password" name="password" placeholder="Digite sua senha" />
                    </div>
                  </div>
                </div>
              </div>
              {/* /Billing Details */}

              {/* Shiping Details */}
              <div className="shiping-details">
                <div className="section-title">
                  <h3 className="title">Endereço de Entrega</h3>
                </div>
                <div className="input-checkbox">
                  <input type="checkbox" id="shiping-address" />
                  <label htmlFor="shiping-address">
                    <span></span>
                    Entregar em um endereço diferente?
                  </label>
                  <div className="caption">
                    <div className="form-group">
                      <input className="input" type="text" name="first-name" placeholder="Nome" />
                    </div>
                    <div className="form-group">
                      <input className="input" type="text" name="last-name" placeholder="Sobrenome" />
                    </div>
                    <div className="form-group">
                      <input className="input" type="email" name="email" placeholder="Email" />
                    </div>
                    <div className="form-group">
                      <input className="input" type="text" name="address" placeholder="Endereço" />
                    </div>
                    <div className="form-group">
                      <input className="input" type="text" name="city" placeholder="Cidade" />
                    </div>
                    <div className="form-group">
                      <input className="input" type="text" name="country" placeholder="País" />
                    </div>
                    <div className="form-group">
                      <input className="input" type="text" name="zip-code" placeholder="CEP" />
                    </div>
                  </div>
                </div>
              </div>
              {/* /Shiping Details */}

              {/* Order notes */}
              <div className="order-notes">
                <textarea className="input" placeholder="Notas do Pedido"></textarea>
              </div>
              {/* /Order notes */}
            </div>

            {/* Order Details */}
            <div className="col-md-5 order-details">
              {/* Using cart-summary style here to match Cart page */}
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
                         onClick={() => applyCoupon(couponCode)}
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
                
                {/* Payment Methods */}
                <div className="payment-method" style={{ marginBottom: '20px', borderTop: '1px solid #ddd', paddingTop: '15px' }}>
                    <div className="input-radio">
                      <input type="radio" name="payment" id="payment-1" />
                      <label htmlFor="payment-1">
                        <span></span>
                        Transferência Bancária Direta
                      </label>
                      <div className="caption">
                        <p>Faça seu pagamento diretamente em nossa conta bancária. Por favor, use o ID do seu pedido como referência do pagamento.</p>
                      </div>
                    </div>
                    <div className="input-radio">
                      <input type="radio" name="payment" id="payment-2" />
                      <label htmlFor="payment-2">
                        <span></span>
                        Pagamento em Cheque
                      </label>
                      <div className="caption">
                        <p>Por favor, envie seu cheque para nosso endereço.</p>
                      </div>
                    </div>
                    <div className="input-radio">
                      <input type="radio" name="payment" id="payment-3" />
                      <label htmlFor="payment-3">
                        <span></span>
                        Sistema Paypal
                      </label>
                      <div className="caption">
                        <p>Pague via PayPal; você pode pagar com seu cartão de crédito se não tiver uma conta no PayPal.</p>
                      </div>
                    </div>
                </div>

                <div className="input-checkbox" style={{ marginBottom: '20px' }}>
                    <input type="checkbox" id="terms" name="terms" checked={formData.terms} onChange={handleInputChange} />
                    <label htmlFor="terms">
                      <span></span>
                      Li e aceito os <a href="#">termos e condições</a>
                    </label>
                </div>

                <button onClick={handlePlaceOrder} className="primary-btn order-submit" style={{ width: '100%', display: 'block', borderRadius: '8px', fontSize: '14px', textTransform: 'none' }}>
                    Fazer Pedido
                </button>
                
                <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', backgroundColor: '#FFF', borderRadius: '4px' }}>
                    <h5 style={{ fontSize: '14px', fontWeight: 'bold' }}>Itens do Pedido</h5>
                    <div className="order-products" style={{ marginTop: '10px', maxHeight: '200px', overflowY: 'auto' }}>
                        {cart.map((item) => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                                <div>
                                    <span style={{ fontSize: '12px' }}>{item.qty}x {item.name}</span>
                                </div>
                                <div style={{ fontSize: '12px', fontWeight: 'bold' }}>
                                    {formatPrice(item.price * item.qty)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

              </div>
            </div>
            {/* /Order Details */}
          </div>
        </div>
      </div>
      
      <Newsletter />
      <Footer />
    </>
  );
}
