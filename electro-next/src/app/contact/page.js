'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      alert('Por favor, preencha os campos obrigatórios.');
    }
  };

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Fale Conosco" tree={[{ label: 'Início', url: '/' }, { label: 'Contato', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <div className="billing-details">
                <div className="section-title">
                  <h3 className="title">Envie uma Mensagem</h3>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <input 
                      className="input" 
                      type="text" 
                      name="name" 
                      placeholder="Seu Nome" 
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      className="input" 
                      type="email" 
                      name="email" 
                      placeholder="Seu Email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      className="input" 
                      type="text" 
                      name="subject" 
                      placeholder="Assunto" 
                      value={formData.subject}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <textarea 
                      className="input" 
                      name="message" 
                      placeholder="Sua Mensagem" 
                      style={{ height: '150px', paddingTop: '15px' }}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="primary-btn">Enviar Mensagem</button>
                </form>
              </div>
            </div>

            <div className="col-md-5">
              <div className="section-title">
                <h3 className="title">Informações de Contato</h3>
              </div>
              <div style={{ marginBottom: '30px' }}>
                <ul className="footer-links" style={{ color: '#333' }}>
                  <li style={{ marginBottom: '15px' }}>
                    <a href="#" style={{ color: '#333', fontSize: '16px' }}><i className="fa fa-map-marker" style={{ color: '#D10024', marginRight: '10px' }}></i>Rua Exemplo, 123 - São Paulo, SP</a>
                  </li>
                  <li style={{ marginBottom: '15px' }}>
                    <a href="#" style={{ color: '#333', fontSize: '16px' }}><i className="fa fa-phone" style={{ color: '#D10024', marginRight: '10px' }}></i>+55 (11) 9999-9999</a>
                  </li>
                  <li style={{ marginBottom: '15px' }}>
                    <a href="#" style={{ color: '#333', fontSize: '16px' }}><i className="fa fa-envelope-o" style={{ color: '#D10024', marginRight: '10px' }}></i>contato@electro.com</a>
                  </li>
                  <li style={{ marginBottom: '15px' }}>
                    <a href="#" style={{ color: '#333', fontSize: '16px' }}><i className="fa fa-clock-o" style={{ color: '#D10024', marginRight: '10px' }}></i>Seg - Sex: 09:00 - 18:00</a>
                  </li>
                </ul>
              </div>
              
              <div style={{ 
                 height: '250px', 
                 backgroundColor: '#E4E7ED', 
                 display: 'flex', 
                 alignItems: 'center', 
                 justifyContent: 'center',
                 borderRadius: '5px'
               }}>
                  <div style={{ textAlign: 'center', color: '#8D99AE' }}>
                    <i className="fa fa-map" style={{ fontSize: '48px', marginBottom: '10px' }}></i>
                    <p>Mapa de Localização</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <Newsletter />
      <Footer />
    </>
  );
}
