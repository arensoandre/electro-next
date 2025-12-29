'use client';

import Link from 'next/link';

export default function Sidebar({ activeTab, setActiveTab, logout, isOpen, toggleSidebar }) {
  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link href="/" className="logo">
            Electro<span>.</span>
          </Link>
          <button className="close-sidebar" onClick={toggleSidebar}>
            <i className="fa fa-times"></i>
          </button>
        </div>
        
        <div className="sidebar-menu">
          <div className={`menu-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => { setActiveTab('overview'); if(window.innerWidth < 768) toggleSidebar(); }}>
            <i className="fa fa-tachometer"></i>
            <span>Visão Geral</span>
          </div>
          <div className={`menu-item ${activeTab === 'products' ? 'active' : ''}`} onClick={() => { setActiveTab('products'); if(window.innerWidth < 768) toggleSidebar(); }}>
            <i className="fa fa-cube"></i>
            <span>Produtos</span>
          </div>
          <div className={`menu-item ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => { setActiveTab('orders'); if(window.innerWidth < 768) toggleSidebar(); }}>
            <i className="fa fa-shopping-cart"></i>
            <span>Pedidos</span>
          </div>
          <div className={`menu-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => { setActiveTab('users'); if(window.innerWidth < 768) toggleSidebar(); }}>
            <i className="fa fa-users"></i>
            <span>Usuários</span>
          </div>
          <div className={`menu-item ${activeTab === 'coupons' ? 'active' : ''}`} onClick={() => { setActiveTab('coupons'); if(window.innerWidth < 768) toggleSidebar(); }}>
            <i className="fa fa-tags"></i>
            <span>Cupons</span>
          </div>
          <div className={`menu-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => { setActiveTab('settings'); if(window.innerWidth < 768) toggleSidebar(); }}>
            <i className="fa fa-cog"></i>
            <span>Configurações</span>
          </div>
        </div>
        
        <div className="sidebar-footer">
          <div className="menu-item" onClick={logout}>
            <i className="fa fa-sign-out"></i>
            <span>Sair do Sistema</span>
          </div>
        </div>
      </div>
      
      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}
    </>
  );
}
