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
              
              <div style={{ height: '250px', width: '100%', marginBottom: '20px' }}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197586021727!2d-46.65654118502227!3d-23.561347684682855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.+Paulista%2C+S%C3%A3o+Paulo+-+SP!5e0!3m2!1spt-BR!2sbr!4v1558622639832!5m2!1spt-BR!2sbr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, borderRadius: '5px' }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade">
                </iframe>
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
