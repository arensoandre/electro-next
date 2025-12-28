'use client';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Link from 'next/link';

export default function OrderSuccessPage() {
  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Pedido Confirmado" tree={[{ label: 'Pedido Confirmado', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">
              <div style={{ padding: '50px 0' }}>
                <i className="fa fa-check-circle" style={{ fontSize: '60px', color: '#D10024', marginBottom: '20px' }}></i>
                <h2 className="text-uppercase">Obrigado pelo seu pedido!</h2>
                <p style={{ fontSize: '18px', margin: '20px 0' }}>Seu pedido foi recebido com sucesso e está sendo processado.</p>
                <Link href="/store" className="primary-btn">Continuar Comprando</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
