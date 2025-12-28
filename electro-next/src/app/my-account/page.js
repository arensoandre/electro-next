'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';
import { useAuth } from '@/context/AuthContext';
import { useCurrency } from '@/context/CurrencyContext';

export default function MyAccountPage() {
  const [activeTab, setActiveTab] = useState('orders');
  const { user, orders } = useAuth();
  const { formatPrice } = useCurrency();

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return (
          <div className="billing-details" style={{ backgroundColor: '#fff', padding: '30px', border: '1px solid #E4E7ED' }}>
            <div className="section-title">
              <h3 className="title">Histórico de Pedidos</h3>
            </div>
            <div className="table-responsive">
              {orders.length === 0 ? (
                <p>Você ainda não realizou nenhum pedido.</p>
              ) : (
                <table className="table">
                  <thead>
                    <tr>
                      <th>Pedido</th>
                      <th>Data</th>
                      <th>Status</th>
                      <th>Itens</th>
                      <th>Total</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td><span style={{ fontWeight: 'bold', color: '#D10024' }}>#{order.id}</span></td>
                        <td>{order.date}</td>
                        <td>
                          <span style={{ 
                            padding: '5px 10px', 
                            borderRadius: '20px', 
                            fontSize: '12px',
                            color: '#fff',
                            backgroundColor: 
                              order.status === 'Entregue' ? '#007600' : 
                              order.status === 'Cancelado' ? '#D10024' : '#FFD814',
                            color: order.status === 'Em Trânsito' ? '#333' : '#fff'
                          }}>
                            {order.status}
                          </span>
                        </td>
                        <td>{order.items}</td>
                        <td>{formatPrice(order.total)}</td>
                        <td><a href="#" style={{ fontSize: '12px', textDecoration: 'underline' }}>Ver Detalhes</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        );
      case 'address':
        return (
          <div className="billing-details" style={{ backgroundColor: '#fff', padding: '30px', border: '1px solid #E4E7ED' }}>
             <div className="section-title">
              <h3 className="title">Endereços Cadastrados</h3>
            </div>
            <div className="row">
                <div className="col-md-6">
                    <div style={{ border: '1px solid #E4E7ED', padding: '15px', borderRadius: '4px' }}>
                        <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px' }}>Endereço Principal</h4>
                        <p>{user?.name || 'Usuário'}</p>
                        <p>{user?.email || 'email@exemplo.com'}</p>
                        <p>+55 (11) 99999-9999</p>
                        <div style={{ marginTop: '10px' }}>
                            <a href="#" style={{ color: '#D10024', marginRight: '15px', fontSize: '12px' }}>Editar</a>
                            <a href="#" style={{ color: '#333', fontSize: '12px' }}>Excluir</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                     <div style={{ border: '1px dashed #E4E7ED', padding: '15px', borderRadius: '4px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        <div style={{ textAlign: 'center', color: '#8D99AE' }}>
                            <i className="fa fa-plus" style={{ fontSize: '24px', marginBottom: '5px' }}></i>
                            <p>Adicionar Endereço</p>
                        </div>
                     </div>
                </div>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="billing-details" style={{ backgroundColor: '#fff', padding: '30px', border: '1px solid #E4E7ED' }}>
            <div className="section-title">
              <h3 className="title">Detalhes da Conta</h3>
            </div>
            <form>
                <div className="form-group">
                    <label>Nome Completo</label>
                    <input className="input" type="text" defaultValue={user?.name} />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input className="input" type="email" defaultValue={user?.email} disabled style={{ backgroundColor: '#f9f9f9' }} />
                </div>
                <div className="form-group">
                    <label>Telefone</label>
                    <input className="input" type="tel" defaultValue={user?.phone || ''} placeholder="Adicione seu telefone" />
                </div>
                <div className="form-group">
                    <label>Alterar Senha</label>
                    <input className="input" type="password" placeholder="Nova senha (deixe em branco para manter)" />
                </div>
                <button className="primary-btn">Salvar Alterações</button>
            </form>
          </div>
        );
      default:
        return null;
    }
  };

  if (!user) {
    return (
        <>
        <Header />
        <Navigation />
        <Breadcrumb title="Minha Conta" tree={[{ label: 'Início', url: '/' }, { label: 'Minha Conta', active: true }]} />
        <div className="section">
            <div className="container">
                <div className="row">
                    <div className="col-md-12 text-center">
                        <h3>Você precisa estar logado para ver esta página.</h3>
                        <Link href="/login" className="primary-btn" style={{ marginTop: '20px', display: 'inline-block' }}>Fazer Login</Link>
                    </div>
                </div>
            </div>
        </div>
        <Footer />
        </>
    );
  }

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Minha Conta" tree={[{ label: 'Início', url: '/' }, { label: 'Minha Conta', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            {/* Sidebar */}
            <div className="col-md-3">
              <div style={{ backgroundColor: '#fff', border: '1px solid #E4E7ED', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ padding: '20px', backgroundColor: '#FBFBFC', borderBottom: '1px solid #E4E7ED' }}>
                    <div style={{ fontSize: '12px', color: '#8D99AE' }}>Bem-vindo,</div>
                    <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{user.name}</div>
                </div>
                <ul className="account-nav">
                    <li style={{ borderBottom: '1px solid #E4E7ED' }}>
                        <a 
                            onClick={() => setActiveTab('orders')} 
                            style={{ 
                                display: 'block', 
                                padding: '15px 20px', 
                                cursor: 'pointer',
                                color: activeTab === 'orders' ? '#D10024' : '#333',
                                fontWeight: activeTab === 'orders' ? 'bold' : 'normal',
                                backgroundColor: activeTab === 'orders' ? '#f9f9f9' : 'transparent',
                                borderLeft: activeTab === 'orders' ? '3px solid #D10024' : '3px solid transparent'
                            }}
                        >
                            <i className="fa fa-shopping-bag" style={{ width: '20px', marginRight: '10px' }}></i> Meus Pedidos
                        </a>
                    </li>
                    <li style={{ borderBottom: '1px solid #E4E7ED' }}>
                        <a 
                            onClick={() => setActiveTab('address')} 
                            style={{ 
                                display: 'block', 
                                padding: '15px 20px', 
                                cursor: 'pointer',
                                color: activeTab === 'address' ? '#D10024' : '#333',
                                fontWeight: activeTab === 'address' ? 'bold' : 'normal',
                                backgroundColor: activeTab === 'address' ? '#f9f9f9' : 'transparent',
                                borderLeft: activeTab === 'address' ? '3px solid #D10024' : '3px solid transparent'
                            }}
                        >
                            <i className="fa fa-map-marker" style={{ width: '20px', marginRight: '10px' }}></i> Endereços
                        </a>
                    </li>
                    <li style={{ borderBottom: '1px solid #E4E7ED' }}>
                        <a 
                            onClick={() => setActiveTab('profile')} 
                            style={{ 
                                display: 'block', 
                                padding: '15px 20px', 
                                cursor: 'pointer',
                                color: activeTab === 'profile' ? '#D10024' : '#333',
                                fontWeight: activeTab === 'profile' ? 'bold' : 'normal',
                                backgroundColor: activeTab === 'profile' ? '#f9f9f9' : 'transparent',
                                borderLeft: activeTab === 'profile' ? '3px solid #D10024' : '3px solid transparent'
                            }}
                        >
                            <i className="fa fa-user" style={{ width: '20px', marginRight: '10px' }}></i> Detalhes da Conta
                        </a>
                    </li>
                    <li>
                        <Link 
                            href="/login" 
                            style={{ 
                                display: 'block', 
                                padding: '15px 20px', 
                                color: '#333' 
                            }}
                        >
                            <i className="fa fa-sign-out" style={{ width: '20px', marginRight: '10px' }}></i> Sair
                        </Link>
                    </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="col-md-9">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>

      <Newsletter />
      <Footer />
    </>
  );
}
