'use client';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';

export default function AboutPage() {
  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Sobre Nós" tree={[{ label: 'Início', url: '/' }, { label: 'Sobre Nós', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="section-title">
                <h3 className="title">Bem-vindo à Electro</h3>
              </div>
              <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
                A Electro é a sua loja online definitiva para todas as suas necessidades de tecnologia. 
                Fundada em 2024, nossa missão é fornecer os mais recentes gadgets, eletrônicos e acessórios 
                com preços competitivos e um serviço ao cliente excepcional.
              </p>
              <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
                Trabalhamos diretamente com os principais fabricantes para garantir que você receba produtos 
                genuínos e de alta qualidade. Nossa equipe de especialistas está sempre pronta para ajudar 
                você a encontrar o produto perfeito para suas necessidades.
              </p>
              <p style={{ fontSize: '16px', lineHeight: '1.6' }}>
                Acreditamos na tecnologia como uma ferramenta para melhorar vidas, e estamos comprometidos 
                em tornar a inovação acessível a todos.
              </p>
            </div>
            <div className="col-md-6">
               <div style={{ 
                 height: '300px', 
                 backgroundColor: '#E4E7ED', 
                 display: 'flex', 
                 alignItems: 'center', 
                 justifyContent: 'center',
                 borderRadius: '5px'
               }}>
                  <div style={{ textAlign: 'center', color: '#8D99AE' }}>
                    <i className="fa fa-building-o" style={{ fontSize: '64px', marginBottom: '15px' }}></i>
                    <p>Imagem Institucional / Loja</p>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="row" style={{ marginTop: '50px' }}>
            <div className="col-md-12">
               <div className="section-title text-center">
                <h3 className="title">Nossos Diferenciais</h3>
              </div>
            </div>
            <div className="col-md-4 text-center">
               <div style={{ padding: '20px', border: '1px solid #E4E7ED', borderRadius: '5px' }}>
                  <i className="fa fa-truck" style={{ fontSize: '36px', color: '#D10024', marginBottom: '15px' }}></i>
                  <h4 style={{ fontWeight: 'bold' }}>Entrega Rápida</h4>
                  <p>Entregamos em todo o Brasil com rapidez e segurança.</p>
               </div>
            </div>
            <div className="col-md-4 text-center">
               <div style={{ padding: '20px', border: '1px solid #E4E7ED', borderRadius: '5px' }}>
                  <i className="fa fa-headphones" style={{ fontSize: '36px', color: '#D10024', marginBottom: '15px' }}></i>
                  <h4 style={{ fontWeight: 'bold' }}>Suporte 24/7</h4>
                  <p>Nossa equipe está disponível a qualquer hora para ajudar você.</p>
               </div>
            </div>
            <div className="col-md-4 text-center">
               <div style={{ padding: '20px', border: '1px solid #E4E7ED', borderRadius: '5px' }}>
                  <i className="fa fa-shield" style={{ fontSize: '36px', color: '#D10024', marginBottom: '15px' }}></i>
                  <h4 style={{ fontWeight: 'bold' }}>Garantia Estendida</h4>
                  <p>Todos os nossos produtos possuem garantia de fábrica.</p>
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
