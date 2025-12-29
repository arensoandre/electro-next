'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAdmin } from '@/context/AdminContext';
import { useAuth } from '@/context/AuthContext';
import { useCurrency } from '@/context/CurrencyContext';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import AdminHeader from '../components/AdminHeader';
import Toast from '../components/Toast';
import Settings from '../components/Settings';

export default function AdminDashboard() {
  const { isAuthenticated, logout, adminProducts, adminOrders, adminUsers, stats, addProduct, updateProduct, deleteProduct, updateOrderStatus } = useAdmin();
  const { user } = useAuth();
  const { formatPrice } = useCurrency();
  const [activeTab, setActiveTab] = useState('overview');
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };
  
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

  // Ensure hydration matches
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  if (!isAuthenticated) {
    return (
      <div className="unauthorized-container">
        <div className="unauthorized-box">
          <h2>Acesso Restrito</h2>
          <p>Você precisa estar logado como administrador.</p>
          <Link href="/admin" className="btn btn-primary">Ir para Login</Link>
        </div>
      </div>
    );
  }

  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct(editingProduct.id, productForm);
      showToast('Produto atualizado com sucesso!');
    } else {
      addProduct(productForm);
      showToast('Produto adicionado com sucesso!');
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

  const handleDeleteProduct = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este produto?')) {
      deleteProduct(id);
      showToast('Produto removido com sucesso!', 'success');
    }
  };

  const handleStatusUpdate = (id, status) => {
    updateOrderStatus(id, status);
    showToast('Status do pedido atualizado!', 'success');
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

  const getPageTitle = () => {
    switch(activeTab) {
      case 'overview': return { title: 'Dashboard', subtitle: 'Visão geral do sistema' };
      case 'products': return { title: 'Gerenciar Produtos', subtitle: 'Adicione ou edite produtos' };
      case 'orders': return { title: 'Gerenciar Pedidos', subtitle: 'Acompanhe os pedidos' };
      case 'users': return { title: 'Gerenciar Usuários', subtitle: 'Lista de clientes' };
      default: return { title: 'Dashboard', subtitle: 'Visão geral' };
    }
  };

  const { title, subtitle } = getPageTitle();

  return (
    <div className="admin-container">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        logout={logout} 
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="main-content">
        <AdminHeader 
          title={title} 
          subtitle={subtitle} 
          user={user} 
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Dashboard Overview */}
        {activeTab === 'overview' && (
          <>
            <div className="stats-grid">
              <StatsCard title="Produtos Totais" value={stats.totalProducts} icon="fa-cube" color="blue" />
              <StatsCard title="Pedidos Realizados" value={stats.totalOrders} icon="fa-shopping-bag" color="green" />
              <StatsCard title="Receita Total" value={formatPrice(stats.totalRevenue)} icon="fa-dollar" color="red" />
              <StatsCard title="Pendentes" value={stats.pendingOrders} icon="fa-clock-o" color="orange" />
            </div>

            <div className="dashboard-grid">
              <div className="content-box">
                <div className="box-header">
                  <h3 className="box-title">Últimos Pedidos</h3>
                  <button className="btn btn-secondary" onClick={() => setActiveTab('orders')}>Ver Todos</button>
                </div>
                <div className="table-responsive">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Pedido</th>
                        <th>Cliente</th>
                        <th>Valor</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminOrders.slice(0, 5).map(order => (
                        <tr key={order.id}>
                          <td>#{order.id}</td>
                          <td>{order.customer?.name || 'Cliente'}</td>
                          <td>{formatPrice(order.total || 0)}</td>
                          <td><span className={`status-badge status-${(order.status || 'pendente').toLowerCase()}`}>{order.status || 'Pendente'}</span></td>
                        </tr>
                      ))}
                      {adminOrders.length === 0 && (
                        <tr><td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>Nenhum pedido recente</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="content-box">
                <div className="box-header">
                  <h3 className="box-title">Produtos Recentes</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {adminProducts.slice(0, 5).map(product => (
                    <div key={product.id} style={{ display: 'flex', alignItems: 'center', gap: '15px', paddingBottom: '10px', borderBottom: '1px solid #f5f5f5' }}>
                      <img src={product.image} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px', border: '1px solid #eee' }} />
                      <div>
                        <div style={{ fontWeight: '600', color: '#2B2D42' }}>{product.name}</div>
                        <div style={{ fontSize: '13px', color: '#7f8c8d' }}>{formatPrice(product.price)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="content-box">
            <div className="box-header wrap-header">
              <div className="search-wrapper">
                <h3 className="box-title">Lista de Produtos</h3>
                <input 
                  type="text" 
                  placeholder="Buscar produto..." 
                  className="search-input"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="btn btn-primary" onClick={() => setShowProductModal(true)}>
                <i className="fa fa-plus"></i> <span className="hide-mobile">Novo Produto</span>
              </button>
            </div>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Categoria</th>
                    <th>Preço</th>
                    <th>Estoque</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map(product => (
                    <tr key={product.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                          <span className="product-name">{product.name}</span>
                        </div>
                      </td>
                      <td>{product.category}</td>
                      <td>{formatPrice(product.price)}</td>
                      <td><span className="status-badge status-ativo">Em Estoque</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <button className="btn btn-icon btn-secondary" onClick={() => handleEditProduct(product)}><i className="fa fa-pencil"></i></button>
                          <button className="btn btn-icon btn-danger" onClick={() => handleDeleteProduct(product.id)}><i className="fa fa-trash"></i></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="content-box">
            <div className="box-header wrap-header">
              <h3 className="box-title">Gerenciamento de Pedidos</h3>
              <div className="filter-group">
                {['all', 'Pendente', 'Processando', 'Enviado', 'Entregue'].map(status => (
                  <button 
                    key={status}
                    className={`filter-btn ${orderFilter === status ? 'active' : ''}`}
                    onClick={() => setOrderFilter(status)}
                  >
                    {status === 'all' ? 'Todos' : status}
                  </button>
                ))}
              </div>
            </div>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Data</th>
                    <th>Cliente</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.date}</td>
                      <td>{order.customer?.name || 'N/A'}</td>
                      <td>{formatPrice(order.total)}</td>
                      <td><span className={`status-badge status-${(order.status || 'pendente').toLowerCase()}`}>{order.status || 'Pendente'}</span></td>
                      <td>
                        <select 
                          value={order.status || 'Pendente'} 
                          onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                          className="status-select"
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
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="content-box">
            <div className="box-header">
              <h3 className="box-title">Usuários Cadastrados</h3>
            </div>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Email</th>
                    <th>Data Cadastro</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {adminUsers.map(user => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.joinDate || '28/12/2025'}</td>
                      <td><span className="status-badge status-ativo">Ativo</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <Settings showToast={showToast} />
        )}
      </div>

      {/* Product Modal */}
      {showProductModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 style={{ margin: 0 }}>{editingProduct ? 'Editar Produto' : 'Novo Produto'}</h3>
              <button onClick={() => setShowProductModal(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>×</button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleProductSubmit}>
                <div className="form-group">
                  <label>Nome do Produto</label>
                  <input type="text" className="form-control" value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Preço</label>
                    <input type="number" step="0.01" className="form-control" value={productForm.price} onChange={e => setProductForm({...productForm, price: parseFloat(e.target.value)})} required />
                  </div>
                  <div className="form-group">
                    <label>Categoria</label>
                    <select className="form-control" value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value})} required>
                      <option value="">Selecione...</option>
                      <option value="Laptops">Laptops</option>
                      <option value="Smartphones">Smartphones</option>
                      <option value="Câmeras">Câmeras</option>
                      <option value="Acessórios">Acessórios</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>URL da Imagem</label>
                  <input type="text" className="form-control" value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} required />
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowProductModal(false)}>Cancelar</button>
                  <button type="submit" className="btn btn-primary">Salvar Produto</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}
