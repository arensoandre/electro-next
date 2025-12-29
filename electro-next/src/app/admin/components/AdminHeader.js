'use client';

export default function AdminHeader({ title, subtitle, user, toggleSidebar }) {
  return (
    <div className="header-bar">
      <div className="header-left">
        <button className="menu-toggle" onClick={toggleSidebar}>
          <i className="fa fa-bars"></i>
        </button>
        <div className="page-title">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>
      
      <div className="user-profile">
        <div className="user-info">
          <span className="user-name">{user?.name || 'Administrador'}</span>
          <span className="user-role">Super Admin</span>
        </div>
        <div className="user-avatar">
          {user?.name?.charAt(0) || 'A'}
        </div>
      </div>
    </div>
  );
}
