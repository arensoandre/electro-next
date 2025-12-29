'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    newsletter: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('As senhas não coincidem!');
      return;
    }

    if (formData.firstName && formData.email && formData.password) {
      await register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password
      });
      // O redirecionamento agora é feito no AuthContext após login com sucesso
    } else {
      alert('Por favor, preencha todos os campos obrigatórios.');
    }
  };

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Cadastro" tree={[{ label: 'Início', url: '/' }, { label: 'Cadastro', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-md-offset-3" style={{ margin: '0 auto', float: 'none' }}>
              <div className="section-title text-center">
                <h3 className="title">Criar Nova Conta</h3>
              </div>
              
              <div className="billing-details" style={{ backgroundColor: '#fff', padding: '30px', border: '1px solid #E4E7ED' }}>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <input 
                      className="input" 
                      type="text" 
                      name="firstName" 
                      placeholder="Nome" 
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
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
                      required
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
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      className="input" 
                      type="password" 
                      name="password" 
                      placeholder="Senha" 
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      className="input" 
                      type="password" 
                      name="confirmPassword" 
                      placeholder="Confirmar Senha" 
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <div className="input-checkbox">
                      <input 
                        type="checkbox" 
                        id="newsletter" 
                        name="newsletter"
                        checked={formData.newsletter}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="newsletter">
                        <span></span>
                        Quero receber ofertas e novidades por email
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="primary-btn" style={{ width: '100%' }}>Cadastrar</button>
                  
                  <div className="text-center" style={{ marginTop: '20px' }}>
                    <p>Já tem uma conta? <Link href="/login" style={{ color: '#D10024', fontWeight: 'bold' }}>Fazer Login</Link></p>
                  </div>
                </form>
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
