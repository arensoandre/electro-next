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
import CouponsManager from '../components/CouponsManager';

export default function AdminDashboard() {
  const { isAuthenticated, logout, adminProducts, adminOrders, adminUsers, stats, addProduct, updateProduct, deleteProduct, updateOrderStatus } = useAdmin();
  const { user } = useAuth();
  const { formatPrice } = useCurrency();
  const [activeTab, setActiveTab] = useState('overview');
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };
  
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    oldPrice: '',
    category: '',
    image: '',
    stock: 10,
    discount: 0,
    isNew: false,
    rating: 0
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [orderFilter, setOrderFilter] = useState('all');
  
  // Product Filters
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [stockFilter, setStockFilter] = useState('all');
  
  // Bulk Actions
  const [selectedProducts, setSelectedProducts] = useState([]);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, categoryFilter, priceMin, priceMax, stockFilter, activeTab, orderFilter]);
  
  // Order Modal
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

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

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulating network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (editingProduct) {
      updateProduct(editingProduct.id, productForm);
      showToast('Produto atualizado com sucesso!');
    } else {
      addProduct(productForm);
      showToast('Produto adicionado com sucesso!');
    }
    
    setIsSaving(false);
    setShowProductModal(false);
    setEditingProduct(null);
    setProductForm({
      name: '',
      price: '',
      oldPrice: '',
      category: '',
      image: '',
      stock: 10,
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
    setProductForm({ ...product, stock: product.stock !== undefined ? product.stock : 10 });
    setShowProductModal(true);
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedProducts(filteredProducts.map(p => p.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (id) => {
    if (selectedProducts.includes(id)) {
      setSelectedProducts(selectedProducts.filter(pid => pid !== id));
    } else {
      setSelectedProducts([...selectedProducts, id]);
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Tem certeza que deseja excluir ${selectedProducts.length} produtos?`)) {
      selectedProducts.forEach(id => deleteProduct(id));
      setSelectedProducts([]);
      showToast('Produtos excluídos com sucesso!', 'success');
    }
  };

  const filteredProducts = adminProducts.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        p.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = categoryFilter === 'all' || p.category === categoryFilter;
    const matchPriceMin = priceMin === '' || p.price >= parseFloat(priceMin);
    const matchPriceMax = priceMax === '' || p.price <= parseFloat(priceMax);
    
    const stock = p.stock !== undefined ? p.stock : 10;
    let matchStock = true;
    if (stockFilter === 'low') matchStock = stock < 10 && stock > 0;
    if (stockFilter === 'out') matchStock = stock === 0;
    if (stockFilter === 'in') matchStock = stock >= 10;
    
    return matchSearch && matchCategory && matchPriceMin && matchPriceMax && matchStock;
  });

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const filteredOrders = orderFilter === 'all' 
    ? adminOrders 
    : adminOrders.filter(o => o.status === orderFilter);

  const currentOrders = filteredOrders.slice(indexOfFirstItem, indexOfLastItem);
  const totalOrderPages = Math.ceil(filteredOrders.length / itemsPerPage);

  const getPageTitle = () => {
    switch(activeTab) {
      case 'overview': return { title: 'Dashboard', subtitle: 'Visão geral do sistema' };
      case 'products': return { title: 'Gerenciar Produtos', subtitle: 'Adicione ou edite produtos' };
      case 'orders': return { title: 'Gerenciar Pedidos', subtitle: 'Acompanhe os pedidos' };
      case 'users': return { title: 'Gerenciar Usuários', subtitle: 'Lista de clientes' };
      case 'coupons': return { title: 'Gerenciar Cupons', subtitle: 'Códigos de desconto e promoções' };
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
              </div>
              <button className="btn btn-primary" onClick={() => setShowProductModal(true)}>
                <i className="fa fa-plus"></i> <span className="hide-mobile">Novo Produto</span>
              </button>
            </div>

            {/* Filters Row */}
            <div style={{ padding: '0 20px 20px', display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'center', borderBottom: '1px solid #eee', marginBottom: '20px' }}>
                <input 
                  type="text" 
                  placeholder="Buscar..." 
                  className="search-input"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ width: '200px' }}
                />
                
                <select className="status-select" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                    <option value="all">Todas Categorias</option>
                    <option value="Laptops">Laptops</option>
                    <option value="Smartphones">Smartphones</option>
                    <option value="Câmeras">Câmeras</option>
                    <option value="Acessórios">Acessórios</option>
                    <option value="Tablets">Tablets</option>
                </select>
                
                <select className="status-select" value={stockFilter} onChange={e => setStockFilter(e.target.value)}>
                    <option value="all">Todo Estoque</option>
                    <option value="in">Em Estoque</option>
                    <option value="low">Baixo Estoque</option>
                    <option value="out">Sem Estoque</option>
                </select>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <input type="number" placeholder="Min" className="status-select" style={{ width: '80px' }} value={priceMin} onChange={e => setPriceMin(e.target.value)} />
                    <span>-</span>
                    <input type="number" placeholder="Max" className="status-select" style={{ width: '80px' }} value={priceMax} onChange={e => setPriceMax(e.target.value)} />
                </div>
            </div>

            {/* Bulk Actions Bar */}
            {selectedProducts.length > 0 && (
                <div style={{ padding: '10px 20px', background: '#fff3cd', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ffeeba' }}>
                    <span style={{ color: '#856404', fontWeight: '500' }}>{selectedProducts.length} produtos selecionados</span>
                    <button className="btn btn-danger" onClick={handleBulkDelete} style={{ padding: '5px 15px', fontSize: '13px' }}>
                        Excluir Selecionados
                    </button>
                </div>
            )}

            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}>
                        <input type="checkbox" onChange={handleSelectAll} checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0} />
                    </th>
                    <th style={{ width: '60px' }}>Imagem</th>
                    <th>Produto</th>
                    <th>Categoria</th>
                    <th>Preço</th>
                    <th>Estoque</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {currentProducts.map(product => {
                    const stock = product.stock !== undefined ? product.stock : 10;
                    let stockClass = 'status-ativo';
                    let stockText = 'Em Estoque';
                    if (stock === 0) { stockClass = 'status-cancelado'; stockText = 'Esgotado'; }
                    else if (stock < 10) { stockClass = 'status-pendente'; stockText = 'Baixo'; }
                    
                    return (
                    <tr key={product.id} style={selectedProducts.includes(product.id) ? { backgroundColor: '#f9f9f9' } : {}}>
                      <td>
                        <input type="checkbox" checked={selectedProducts.includes(product.id)} onChange={() => handleSelectProduct(product.id)} />
                      </td>
                      <td>
                        <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                      </td>
                      <td>
                         <span className="product-name" style={{ fontWeight: '600' }}>{product.name}</span>
                      </td>
                      <td>{product.category}</td>
                      <td>{formatPrice(product.price)}</td>
                      <td>
                        <span className={`status-badge ${stockClass}`}>
                            {stock} ({stockText})
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <button className="btn btn-icon btn-secondary" onClick={() => handleEditProduct(product)}><i className="fa fa-pencil"></i></button>
                          <button className="btn btn-icon btn-danger" onClick={() => handleDeleteProduct(product.id)}><i className="fa fa-trash"></i></button>
                        </div>
                      </td>
                    </tr>
                  )})}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', gap: '5px', borderTop: '1px solid #eee' }}>
                    <button 
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
                        disabled={currentPage === 1}
                        className="btn btn-secondary"
                        style={{ padding: '5px 10px', opacity: currentPage === 1 ? 0.5 : 1 }}
                    >
                        <i className="fa fa-chevron-left"></i>
                    </button>
                    
                    <div style={{ display: 'flex', gap: '5px' }}>
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            // Logic to show window of pages could be added here, simplified for now
                            // If many pages, maybe just show current range.
                            // For simplicity, let's just show simple Prev/Next and text if pages > 5
                            // Or just show all if small, but user said "100 products" -> 10 pages.
                            return null;
                        })}
                        <span style={{ margin: '0 10px', fontSize: '14px', color: '#666', fontWeight: '500' }}>
                            Página {currentPage} de {totalPages}
                        </span>
                    </div>
                    
                    <button 
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
                        disabled={currentPage === totalPages}
                        className="btn btn-secondary"
                        style={{ padding: '5px 10px', opacity: currentPage === totalPages ? 0.5 : 1 }}
                    >
                        <i className="fa fa-chevron-right"></i>
                    </button>
                </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <>
          {/* Orders Summary Cards */}
          <div className="stats-grid" style={{ marginBottom: '20px' }}>
              <StatsCard title="Pedidos Hoje" value={adminOrders.filter(o => o.date === new Date().toLocaleDateString('pt-BR')).length} icon="fa-calendar-check-o" color="blue" />
              <StatsCard title="Aguardando Envio" value={adminOrders.filter(o => o.status === 'Processando').length} icon="fa-truck" color="orange" />
              <StatsCard title="Devoluções" value={adminOrders.filter(o => o.status === 'Cancelado').length} icon="fa-refresh" color="red" />
          </div>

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
                  {currentOrders.map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.date}</td>
                      <td>{order.customer?.name || 'N/A'}</td>
                      <td>{formatPrice(order.total)}</td>
                      <td><span className={`status-badge status-${(order.status || 'pendente').toLowerCase()}`}>{order.status || 'Pendente'}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <button className="btn btn-sm btn-secondary" onClick={() => handleViewOrder(order)} title="Ver Detalhes" style={{ padding: '5px 10px' }}>
                                <i className="fa fa-eye"></i>
                            </button>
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
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {totalOrderPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', gap: '5px', borderTop: '1px solid #eee' }}>
                    <button 
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
                        disabled={currentPage === 1}
                        className="btn btn-secondary"
                        style={{ padding: '5px 10px', opacity: currentPage === 1 ? 0.5 : 1 }}
                    >
                        <i className="fa fa-chevron-left"></i>
                    </button>
                    
                    <span style={{ margin: '0 10px', fontSize: '14px', color: '#666', fontWeight: '500' }}>
                        Página {currentPage} de {totalOrderPages}
                    </span>
                    
                    <button 
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalOrderPages))} 
                        disabled={currentPage === totalOrderPages}
                        className="btn btn-secondary"
                        style={{ padding: '5px 10px', opacity: currentPage === totalOrderPages ? 0.5 : 1 }}
                    >
                        <i className="fa fa-chevron-right"></i>
                    </button>
                </div>
            )}
          </div>
          </>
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
                    <th>Nível</th>
                    <th>Total Compras</th>
                    <th>Último Login</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {adminUsers.map(user => {
                    const userOrders = adminOrders.filter(o => o.customer?.email === user.email || o.customer?.name === user.name);
                    const totalPurchases = userOrders.length;
                    const totalValue = userOrders.reduce((sum, o) => sum + (o.total || 0), 0);
                    
                    return (
                      <tr key={user.id}>
                        <td>
                            <div style={{ fontWeight: '600' }}>{user.name}</div>
                        </td>
                        <td>{user.email}</td>
                        <td>
                            <span style={{ 
                                padding: '4px 8px', 
                                borderRadius: '4px', 
                                fontSize: '12px',
                                backgroundColor: user.role === 'admin' ? '#D10024' : '#e4e7ed', 
                                color: user.role === 'admin' ? '#fff' : '#333',
                                fontWeight: '500'
                            }}>
                                {user.role === 'admin' ? 'Administrador' : 'Cliente'}
                            </span>
                        </td>
                        <td>
                            <div style={{ fontWeight: '500' }}>{totalPurchases} pedidos</div>
                            <div style={{ fontSize: '12px', color: '#7f8c8d' }}>LTV: {formatPrice(totalValue)}</div>
                        </td>
                        <td>{user.lastLogin || '28/12/2025'}</td>
                        <td><span className="status-badge status-ativo">Ativo</span></td>
                        <td>
                            <button className="btn btn-sm btn-secondary" title="Editar"><i className="fa fa-pencil"></i></button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Coupons Tab */}
        {activeTab === 'coupons' && (
          <CouponsManager />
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
                    <label>Estoque</label>
                    <input type="number" className="form-control" value={productForm.stock} onChange={e => setProductForm({...productForm, stock: parseInt(e.target.value)})} required />
                  </div>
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
                <div className="form-group">
                  <label>URL da Imagem</label>
                  <input type="text" className="form-control" value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} required />
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowProductModal(false)} disabled={isSaving}>Cancelar</button>
                  <button type="submit" className="btn btn-primary" disabled={isSaving}>
                    {isSaving ? (
                        <>
                            <i className="fa fa-spinner fa-spin"></i> Salvando...
                        </>
                    ) : 'Salvar Produto'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Order Modal */}
      {showOrderModal && selectedOrder && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '800px', width: '90%' }}>
            <div className="modal-header">
              <h3 style={{ margin: 0 }}>Pedido #{selectedOrder.id}</h3>
              <button onClick={() => setShowOrderModal(false)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#666' }}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '30px' }}>
                <div>
                  <h4 style={{ fontSize: '16px', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '15px' }}>Informações do Cliente</h4>
                  <p style={{ margin: '5px 0' }}><strong>Nome:</strong> {selectedOrder.customer?.name || 'Cliente Visitante'}</p>
                  <p style={{ margin: '5px 0' }}><strong>Email:</strong> {selectedOrder.customer?.email || 'N/A'}</p>
                  <p style={{ margin: '5px 0' }}><strong>Telefone:</strong> {selectedOrder.customer?.phone || 'N/A'}</p>
                  <div style={{ marginTop: '15px' }}>
                    <strong>Endereço de Entrega:</strong>
                    <p style={{ margin: '5px 0', color: '#555' }}>
                      {selectedOrder.address || 'Endereço não informado'}<br />
                      {selectedOrder.city && `${selectedOrder.city}, `}{selectedOrder.country || ''}
                    </p>
                  </div>
                </div>
                <div>
                  <h4 style={{ fontSize: '16px', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '15px' }}>Resumo do Pedido</h4>
                  <p style={{ margin: '5px 0' }}><strong>Data:</strong> {selectedOrder.date}</p>
                  <p style={{ margin: '5px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <strong>Status:</strong> 
                    <span className={`status-badge status-${(selectedOrder.status || 'pendente').toLowerCase()}`}>
                        {selectedOrder.status || 'Pendente'}
                    </span>
                  </p>
                  <p style={{ margin: '5px 0' }}><strong>Método de Pagamento:</strong> {selectedOrder.paymentMethod || 'Cartão de Crédito'}</p>
                  <p style={{ margin: '15px 0', fontSize: '18px', fontWeight: 'bold', color: '#D10024' }}>
                    Total: {formatPrice(selectedOrder.total)}
                  </p>
                </div>
              </div>
              
              <h4 style={{ fontSize: '16px', marginBottom: '15px' }}>Itens do Pedido</h4>
              <div className="table-responsive">
                <table className="data-table" style={{ marginTop: 0 }}>
                  <thead>
                    <tr>
                      <th style={{ padding: '10px' }}>Produto</th>
                      <th style={{ padding: '10px' }}>Preço Unit.</th>
                      <th style={{ padding: '10px' }}>Qtd</th>
                      <th style={{ padding: '10px' }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(selectedOrder.items || []).map((item, index) => (
                      <tr key={index}>
                        <td style={{ padding: '10px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {item.image && <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #eee' }} /> }
                            <span style={{ fontWeight: '500' }}>{item.name || 'Produto sem nome'}</span>
                          </div>
                        </td>
                        <td style={{ padding: '10px' }}>{formatPrice(item.price)}</td>
                        <td style={{ padding: '10px' }}>{item.quantity}</td>
                        <td style={{ padding: '10px' }}>{formatPrice(item.price * item.quantity)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={() => setShowOrderModal(false)}>Fechar</button>
              <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                <i className="fa fa-print"></i> Imprimir Pedido
              </button>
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
