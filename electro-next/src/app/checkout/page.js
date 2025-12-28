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
  const { cart, cartTotal, clearCart, removeFromCart, updateQty } = useCart();
  const { addOrder } = useAuth();
  const router = useRouter();
  const { formatPrice } = useCurrency();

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
        total: cartTotal,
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
              <div className="section-title text-center">
                <h3 className="title">Seu Pedido</h3>
              </div>
              <div className="order-summary">
                <div className="order-col">
                  <div><strong>PRODUTO</strong></div>
                  <div><strong>TOTAL</strong></div>
                </div>
                <div className="order-products">
                  {cart.map((item) => (
                    <div className="order-col" key={item.id}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          style={{ border: 'none', background: 'transparent', color: '#D10024', cursor: 'pointer', padding: 0 }}
                          title="Remover item"
                        >
                          <i className="fa fa-trash"></i>
                        </button>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #E4E7ED', borderRadius: '4px', background: '#fff' }}>
                          <button 
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            style={{ border: 'none', background: 'transparent', padding: '2px 8px', cursor: 'pointer', color: '#D10024', fontWeight: 'bold' }}
                            disabled={item.qty <= 1}
                          >
                            -
                          </button>
                          <span style={{ padding: '0 5px', fontSize: '12px', minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
                          <button 
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            style={{ border: 'none', background: 'transparent', padding: '2px 8px', cursor: 'pointer', color: '#D10024', fontWeight: 'bold' }}
                          >
                            +
                          </button>
                        </div>
                        <span style={{ fontSize: '12px' }}>{item.name}</span>
                      </div>
                      <div>{formatPrice(item.price * item.qty)}</div>
                    </div>
                  ))}
                  {cart.length === 0 && (
                     <div className="order-col">
                        <div>Seu carrinho está vazio</div>
                     </div>
                  )}
                </div>
                <div className="order-col">
                  <div>Frete</div>
                  <div><strong>GRÁTIS</strong></div>
                </div>
                <div className="order-col">
                  <div><strong>TOTAL</strong></div>
                  <div><strong className="order-total">{formatPrice(cartTotal)}</strong></div>
                </div>
              </div>
              <div className="payment-method">
                <div className="input-radio">
                  <input type="radio" name="payment" id="payment-1" />
                  <label htmlFor="payment-1">
                    <span></span>
                    Transferência Bancária Direta
                  </label>
                  <div className="caption">
                    <p>Faça seu pagamento diretamente em nossa conta bancária. Por favor, use o ID do seu pedido como referência do pagamento. Seu pedido não será enviado até que os fundos tenham sido compensados em nossa conta.</p>
                  </div>
                </div>
                <div className="input-radio">
                  <input type="radio" name="payment" id="payment-2" />
                  <label htmlFor="payment-2">
                    <span></span>
                    Pagamento em Cheque
                  </label>
                  <div className="caption">
                    <p>Por favor, envie seu cheque para Nome da Loja, Rua da Loja, Cidade da Loja, Estado da Loja, CEP da Loja.</p>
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
              <div className="input-checkbox">
                <input type="checkbox" id="terms" name="terms" checked={formData.terms} onChange={handleInputChange} />
                <label htmlFor="terms">
                  <span></span>
                  Li e aceito os <a href="#">termos e condições</a>
                </label>
              </div>
              <button onClick={handlePlaceOrder} className="primary-btn order-submit">Fazer Pedido</button>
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
