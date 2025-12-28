'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAdmin } from '@/context/AdminContext';
import { useAuth } from '@/context/AuthContext';
import { useCurrency } from '@/context/CurrencyContext';

export default function AdminDashboard() {
  const { isAuthenticated, logout, adminProducts, adminOrders, adminUsers, stats, addProduct, updateProduct, deleteProduct, updateOrderStatus } = useAdmin();
  const { user } = useAuth();
  const { formatPrice } = useCurrency();
  const [activeTab, setActiveTab] = useState('overview');
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    oldPrice: '',
    category: '',
    image: '',
    discount: 0,
    isNew: false,
    rating: 0
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [orderFilter, setOrderFilter] = useState('all');

  if (!isAuthenticated) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Acesso não autorizado</h2>
        <Link href="/admin">Ir para login</Link>
      </div>
    );
  }

  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct(editingProduct.id, productForm);
    } else {
      addProduct(productForm);
    }
    setShowProductModal(false);
    setEditingProduct(null);
    setProductForm({
      name: '',
      price: '',
      oldPrice: '',
      category: '',
      image: '',
      discount: 0,
      isNew: false,
      rating: 0
    });
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({ ...product });
    setShowProductModal(true);
  };

  const filteredProducts = adminProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredOrders = orderFilter === 'all' 
    ? adminOrders 
    : adminOrders.filter(o => o.status === orderFilter);

  return (
    <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <style jsx>{`
        .admin-sidebar {
          width: 250px;
          background: #2c3e50;
          min-height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          padding: 20px 0;
        }
        .admin-main {
          margin-left: 250px;
          padding: 30px;
        }
        .stat-card {
          background: white;
          border-radius: 8px;
          padding: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          transition: transform 0.2s;
        }
        .stat-card:hover {
          transform: translateY(-5px);
        }
        .stat-value {
          font-size: 28px;
          font-weight: 700;
          color: #2c3e50;
        }
        .stat-label {
          color: #7f8c8d;
          font-size: 14px;
        }
        .nav-item {
          padding: 12px 25px;
          color: #ecf0f1;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: background 0.2s;
        }
        .nav-item:hover, .nav-item.active {
          background: #34495e;
        }
        .nav-item i {
          width: 20px;
        }
        .data-table {
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .data-table table {
          width: 100%;
          border-collapse: collapse;
        }
        .data-table th, .data-table td {
          padding: 15px;
          text-align: left;
          border-bottom: 1px solid #eee;
        }
        .data-table th {
          background: #f8f9fa;
          font-weight: 600;
          color: #2c3e50;
        }
        .status-badge {
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        .status-pending { background: #fff3cd; color: #856404; }
        .status-processing { background: #cce5ff; color: #004085; }
        .status-shipped { background: #d4edda; color: #155724; }
        .status-delivered { background: #d1ecf1; color: #0c5460; }
        .status-cancelled { background: #f8d7da; color: #721c24; }
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          zIndex: 1000;
        }
        .modal-content {
          background: white;
          border-radius: 8px;
          width: 100%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
        }
        .form-group {
          margin-bottom: 15px;
        }
        .form-group label {
          display: block;
          margin-bottom: 5px;
          color: #2c3e50;
          font-weight: 500;
        }
        .form-control {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
        }
        .btn {
          padding: 10px 20px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
        }
        .btn-primary { background: #D10024; color: white; }
        .btn-secondary { background: #95a5a6; color: white; }
        .btn-danger { background: #e74c3c; color: white; }
        .btn-success { background: #27ae60; color: white; }
        .btn-sm { padding: 5px 10px; font-size: 12px; }
      `}</style>

      <div className="admin-sidebar">
        <div style={{ padding: '0 25px 30px', borderBottom: '1px solid #34495e', marginBottom: '20px' }}>
          <img src="/img/logo.png" alt="Electro" style={{ height: '40px', marginBottom: '10px' }} />
          <p style={{ color: '#95a5a6', fontSize: '12px', margin: 0 }}>Painel Administrativo</p>
        </div>
        
        <nav>
          <div className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            <i className="fa fa-tachometer"></i>
            <span>Visão Geral</span>
          </div>
          <div className={`nav-item ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>
            <i className="fa fa-box"></i>
            <span>Produtos</span>
          </div>
          <div className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
            <i className="fa fa-shopping-bag"></i>
            <span>Pedidos</span>
          </div>
          <div className={`nav-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
            <i className="fa fa-users"></i>
            <span>Usuários</span>
          </div>
        </nav>
        
        <div style={{ position: 'absolute', bottom: '20px', left: '0', right: '0', padding: '0 25px' }}>
          <Link href="/" className="nav-item" style={{ textDecoration: 'none', color: '#ecf0f1' }}>
            <i className="fa fa-arrow-left"></i>
            <span>Voltar para Loja</span>
          </Link>
          <div className="nav-item" onClick={logout}>
            <i className="fa fa-sign-out"></i>
            <span>Sair</span>
          </div>
        </div>
      </div>

      <div className="admin-main">
        <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: '0', color: '#2c3e50' }}>Bem-vindo, {user?.name}</h1>
            <p style={{ color: '#7f8c8d', margin: '5px 0 0' }}>Gerencie sua loja de eletrônicos</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#7f8c8d', fontSize: '14px' }}>{new Date().toLocaleDateString('pt-BR')}</span>
          </div>
        </div>

        {activeTab === 'overview' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
              <div className="stat-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div className="stat-value">{stats.totalProducts}</div>
                    <div className="stat-label">Produtos</div>
                  </div>
                  <i className="fa fa-box" style={{ fontSize: '40px', color: '#D10024', opacity: 0.3 }}></i>
                </div>
              </div>
              <div className="stat-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div className="stat-value">{stats.totalOrders}</div>
                    <div className="stat-label">Pedidos</div>
                  </div>
                  <i className="fa fa-shopping-bag" style={{ fontSize: '40px', color: '#27ae60', opacity: 0.3 }}></i>
                </div>
              </div>
              <div className="stat-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div className="stat-value">{formatPrice(stats.totalRevenue)}</div>
                    <div className="stat-label">Receita Total</div>
                  </div>
                  <i className="fa fa-dollar" style={{ fontSize: '40px', color: '#3498db', opacity: 0.3 }}></i>
                </div>
              </div>
              <div className="stat-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div className="stat-value">{stats.pendingOrders}</div>
                    <div className="stat-label">Pedidos Pendentes</div>
                  </div>
                  <i className="fa fa-clock-o" style={{ fontSize: '40px', color: '#f39c12', opacity: 0.3 }}></i>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
              <div className="data-table">
                <div style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
                  <h3 style={{ margin: 0, color: '#2c3e50' }}>Últimos Pedidos</h3>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>Pedido</th>
                      <th>Cliente</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminOrders.slice(0, 5).map(order => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td>{order.customer?.name || 'N/A'}</td>
                        <td>{formatPrice(order.total || 0)}</td>
                        <td><span className={`status-badge status-${(order.status || 'pending').toLowerCase()}`}>{order.status || 'Pendente'}</span></td>
                      </tr>
                    ))}
                    {adminOrders.length === 0 && (
                      <tr>
                        <td colSpan="4" style={{ textAlign: 'center', color: '#7f8c8d' }}>Nenhum pedido encontrado</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="data-table">
                <div style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
                  <h3 style={{ margin: 0, color: '#2c3e50' }}>Produtos Recentes</h3>
                </div>
                <div style={{ padding: '15px' }}>
                  {adminProducts.slice(0, 5).map(product => (
                    <div key={product.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                      <img src={product.image} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px', marginRight: '15px' }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '14px', fontWeight: 500, color: '#2c3e50' }}>{product.name}</div>
                        <div style={{ fontSize: '12px', color: '#7f8c8d' }}>{formatPrice(product.price)}</div>
                      </div>
                    </div>
                  ))}
                  {adminProducts.length === 0 && (
                    <p style={{ textAlign: 'center', color: '#7f8c8d' }}>Nenhum produto encontrado</p>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'products' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <input
                type="text"
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ padding: '10px 15px', border: '1px solid #ddd', borderRadius: '4px', width: '300px' }}
              />
              <button className="btn btn-primary" onClick={() => setShowProductModal(true)}>
                <i className="fa fa-plus"></i> Adicionar Produto
              </button>
            </div>

            <div className="data-table">
              <table>
                <thead>
                  <tr>
                    <th>Imagem</th>
                    <th>Nome</th>
                    <th>Categoria</th>
                    <th>Preço</th>
                    <th>Desconto</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map(product => (
                    <tr key={product.id}>
                      <td>
                        <img src={product.image} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                      </td>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>{formatPrice(product.price)}</td>
                      <td>{product.discount > 0 ? `${product.discount}%` : '-'}</td>
                      <td>
                        <button className="btn btn-sm btn-secondary" onClick={() => handleEditProduct(product)} style={{ marginRight: '5px' }}>
                          <i className="fa fa-edit"></i>
                        </button>
                        <button className="btn btn-sm btn-danger" onClick={() => deleteProduct(product.id)}>
                          <i className="fa fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: '#7f8c8d' }}>Nenhum produto encontrado</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'orders' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className={`btn ${orderFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setOrderFilter('all')}>Todos</button>
                <button className={`btn ${orderFilter === 'Pendente' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setOrderFilter('Pendente')}>Pendentes</button>
                <button className={`btn ${orderFilter === 'Processando' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setOrderFilter('Processando')}>Processando</button>
                <button className={`btn ${orderFilter === 'Enviado' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setOrderFilter('Enviado')}>Enviados</button>
                <button className={`btn ${orderFilter === 'Entregue' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setOrderFilter('Entregue')}>Entregues</button>
              </div>
            </div>

            <div className="data-table">
              <table>
                <thead>
                  <tr>
                    <th>Pedido</th>
                    <th>Cliente</th>
                    <th>Data</th>
                    <th>Itens</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.customer?.name || 'N/A'}</td>
                      <td>{order.date}</td>
                      <td>{order.items?.length || 0}</td>
                      <td>{formatPrice(order.total || 0)}</td>
                      <td><span className={`status-badge status-${(order.status || 'pending').toLowerCase()}`}>{order.status || 'Pendente'}</span></td>
                      <td>
                        <select
                          value={order.status || 'Pendente'}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          style={{ padding: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
                        >
                          <option value="Pendente">Pendente</option>
                          <option value="Processando">Processando</option>
                          <option value="Enviado">Enviado</option>
                          <option value="Entregue">Entregue</option>
                          <option value="Cancelado">Cancelado</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', color: '#7f8c8d' }}>Nenhum pedido encontrado</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'users' && (
          <>
            <div className="data-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Email</th>
                    <th>Data de Cadastro</th>
                    <th>Status</th>
                    <th>Pedidos</th>
                  </tr>
                </thead>
                <tbody>
                  {adminUsers.map(user => (
                    <tr key={user.id}>
                      <td>#{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.joinDate || '-'}</td>
                      <td><span className={`status-badge status-${(user.status || 'active')}`}>{user.status || 'Ativo'}</span></td>
                      <td>{adminOrders.filter(o => o.userId === user.id).length}</td>
                    </tr>
                  ))}
                  {adminUsers.length === 0 && (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: '#7f8c8d' }}>Nenhum usuário encontrado</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {showProductModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div style={{ padding: '20px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, color: '#2c3e50' }}>{editingProduct ? 'Editar Produto' : 'Adicionar Produto'}</h3>
                <button onClick={() => {
                  setShowProductModal(false);
                  setEditingProduct(null);
                  setProductForm({
                    name: '',
                    price: '',
                    oldPrice: '',
                    category: '',
                    image: '',
                    discount: 0,
                    isNew: false,
                    rating: 0
                  });
                }} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#7f8c8d' }}>×</button>
              </div>
              <form onSubmit={handleProductSubmit} style={{ padding: '20px' }}>
                <div className="form-group">
                  <label>Nome do Produto *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    required
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div className="form-group">
                    <label>Preço *</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Preço Antigo</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      value={productForm.oldPrice}
                      onChange={(e) => setProductForm({ ...productForm, oldPrice: parseFloat(e.target.value) })}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Categoria *</label>
                  <select
                    className="form-control"
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    required
                  >
                    <option value="">Selecione...</option>
                    <option value="Laptops">Laptops</option>
                    <option value="Smartphones">Smartphones</option>
                    <option value="Câmeras">Câmeras</option>
                    <option value="Acessórios">Acessórios</option>
                    <option value="Áudio">Áudio</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>URL da Imagem *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                    placeholder="/img/product01.jpg"
                    required
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div className="form-group">
                    <label>Desconto (%)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={productForm.discount}
                      onChange={(e) => setProductForm({ ...productForm, discount: parseInt(e.target.value) })}
                      min="0"
                      max="100"
                    />
                  </div>
                  <div className="form-group">
                    <label>Avaliação</label>
                    <input
                      type="number"
                      className="form-control"
                      value={productForm.rating}
                      onChange={(e) => setProductForm({ ...productForm, rating: parseFloat(e.target.value) })}
                      min="0"
                      max="5"
                      step="0.5"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={productForm.isNew}
                      onChange={(e) => setProductForm({ ...productForm, isNew: e.target.checked })}
                      style={{ marginRight: '10px' }}
                    />
                    Produto Novo
                  </label>
                </div>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowProductModal(false)}>Cancelar</button>
                  <button type="submit" className="btn btn-primary">Salvar</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}