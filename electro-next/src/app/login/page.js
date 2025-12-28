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

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
    // Simulate login
    if (formData.email && formData.password) {
      // Create a mock user object based on email
      const mockUser = {
        email: formData.email,
        firstName: formData.email.split('@')[0], // Use part of email as name
        lastName: ''
      };
      
      login(mockUser);
      alert('Login realizado com sucesso! (Simulação)');
      router.push('/my-account');
    } else {
      alert('Por favor, preencha todos os campos.');
    }
  };

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Login" tree={[{ label: 'Início', url: '/' }, { label: 'Login', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-md-offset-3" style={{ margin: '0 auto', float: 'none' }}>
              <div className="section-title text-center">
                <h3 className="title">Acesse sua Conta</h3>
              </div>
              
              <div className="billing-details" style={{ backgroundColor: '#fff', padding: '30px', border: '1px solid #E4E7ED' }}>
                <form onSubmit={handleSubmit}>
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
                  
                  <div className="form-group" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <input type="checkbox" id="remember" />
                      <label htmlFor="remember" style={{ marginLeft: '5px', fontWeight: '500' }}>Lembrar-me</label>
                    </div>
                    <a href="#" style={{ fontSize: '12px', color: '#D10024' }}>Esqueceu sua senha?</a>
                  </div>

                  <button type="submit" className="primary-btn" style={{ width: '100%' }}>Entrar</button>
                  
                  <div className="text-center" style={{ marginTop: '20px' }}>
                    <p>Não tem uma conta? <Link href="/register" style={{ color: '#D10024', fontWeight: 'bold' }}>Cadastre-se aqui</Link></p>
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
