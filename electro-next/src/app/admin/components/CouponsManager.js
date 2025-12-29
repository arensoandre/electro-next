'use client';

import { useState, useEffect } from 'react';
import { useAdmin } from '@/context/AdminContext';
import { useCurrency } from '@/context/CurrencyContext';

export default function CouponsManager() {
  const { adminCoupons, addCoupon, updateCoupon, deleteCoupon } = useAdmin();
  const { formatPrice } = useCurrency();
  const [showModal, setShowModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Fechar modal com ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setShowModal(false);
    };
    if (showModal) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [showModal]);

  const [formData, setFormData] = useState({
    code: '',
    type: 'percentage', // percentage, fixed
    value: '',
    minPurchase: '',
    usageLimit: '',
    onePerUser: false,
    expiryDate: '',
    status: 'active'
  });

  // Helper para formatar BRL especificamente
  const formatBRL = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const handleOpenModal = (coupon = null) => {
    if (coupon) {
      setEditingCoupon(coupon);
      setFormData({
        code: coupon.code,
        type: coupon.type,
        value: coupon.value,
        minPurchase: coupon.minPurchase || '',
        usageLimit: coupon.usageLimit || '',
        onePerUser: coupon.onePerUser || false,
        expiryDate: coupon.expiryDate || '',
        status: coupon.status
      });
    } else {
      setEditingCoupon(null);
      setFormData({
        code: '',
        type: 'percentage',
        value: '',
        minPurchase: '',
        usageLimit: '',
        onePerUser: false,
        expiryDate: '',
        status: 'active'
      });
    }
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const couponData = {
      ...formData,
      value: parseFloat(formData.value),
      minPurchase: formData.minPurchase ? parseFloat(formData.minPurchase) : 0,
      usageLimit: formData.usageLimit ? parseInt(formData.usageLimit) : null,
      code: formData.code.toUpperCase()
    };

    if (editingCoupon) {
      updateCoupon(editingCoupon.id, couponData);
    } else {
      addCoupon(couponData);
    }
    setShowModal(false);
  };

  const filteredCoupons = adminCoupons.filter(c => 
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch(status) {
      case 'active': return <span className="status-badge status-ativo">Ativo</span>;
      case 'inactive': return <span className="status-badge status-cancelado">Inativo</span>;
      case 'expired': return <span className="status-badge status-pendente">Expirado</span>;
      default: return <span className="status-badge">{status}</span>;
    }
  };

  return (
    <div className="coupons-manager">
      <div className="content-box">
        <div className="box-header">
          <div className="search-wrapper">
            <input 
              type="text" 
              placeholder="Buscar cupom..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={() => handleOpenModal()}>
            <i className="fa fa-plus"></i> Novo Cupom
          </button>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Tipo</th>
                <th>Valor</th>
                <th>Mínimo</th>
                <th>Uso / Limite</th>
                <th>Validade</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredCoupons.length > 0 ? (
                filteredCoupons.map(coupon => (
                  <tr key={coupon.id}>
                    <td><strong>{coupon.code}</strong></td>
                    <td>{coupon.type === 'percentage' ? 'Porcentagem' : 'Valor Fixo'}</td>
                    <td>
                      {coupon.type === 'percentage' 
                        ? `${coupon.value}%` 
                        : formatBRL(coupon.value)
                      }
                    </td>
                    <td>{coupon.minPurchase > 0 ? formatBRL(coupon.minPurchase) : '-'}</td>
                    <td>
                      {coupon.usedCount || 0} 
                      {coupon.usageLimit ? ` / ${coupon.usageLimit}` : ' (Ilimitado)'}
                      {coupon.onePerUser && (
                        <div style={{ fontSize: '11px', color: '#666', marginTop: '2px' }}>
                          <i className="fa fa-user"></i> 1 por usuário
                        </div>
                      )}
                    </td>
                    <td>{coupon.expiryDate ? new Date(coupon.expiryDate).toLocaleDateString('pt-BR') : 'Sem validade'}</td>
                    <td>{getStatusBadge(coupon.status)}</td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="action-buttons" style={{ display: 'inline-flex', gap: '5px' }}>
                        <button 
                          className="btn btn-secondary btn-icon"
                          onClick={() => handleOpenModal(coupon)}
                          title="Editar"
                        >
                          <i className="fa fa-edit"></i>
                        </button>
                        <button 
                          className="btn btn-danger btn-icon"
                          onClick={() => {
                            if(window.confirm('Excluir este cupom?')) deleteCoupon(coupon.id);
                          }}
                          title="Excluir"
                        >
                          <i className="fa fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center" style={{ padding: '20px', color: '#777' }}>
                    Nenhum cupom encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ margin: 0, fontSize: '18px' }}>{editingCoupon ? 'Editar Cupom' : 'Novo Cupom'}</h3>
              <button className="close-btn" onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Código do Cupom</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    required 
                    value={formData.code}
                    onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                    placeholder="EX: VERAO2025"
                    style={{ borderColor: '#ced4da', backgroundColor: '#fff' }}
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Tipo de Desconto</label>
                    <select 
                      className="form-control" 
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      style={{ borderColor: '#ced4da', backgroundColor: '#fff' }}
                    >
                      <option value="percentage">Porcentagem (%)</option>
                      <option value="fixed">Valor Fixo (R$)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Valor do Desconto</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      required 
                      min="0"
                      step="0.01"
                      value={formData.value}
                      onChange={(e) => setFormData({...formData, value: e.target.value})}
                      style={{ borderColor: '#ced4da', backgroundColor: '#fff' }}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Compra Mínima (R$)</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      min="0"
                      step="0.01"
                      value={formData.minPurchase}
                      onChange={(e) => setFormData({...formData, minPurchase: e.target.value})}
                      placeholder="0,00"
                      style={{ borderColor: '#ced4da', backgroundColor: '#fff' }}
                    />
                  </div>
                  <div className="form-group">
                    <label>Limite de Usos Global</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      min="1"
                      value={formData.usageLimit}
                      onChange={(e) => setFormData({...formData, usageLimit: e.target.value})}
                      placeholder="Total de usos permitidos"
                      style={{ borderColor: '#ced4da', backgroundColor: '#fff' }}
                    />
                    <div className="checkbox-wrapper" style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input 
                        type="checkbox" 
                        id="onePerUser"
                        checked={formData.onePerUser}
                        onChange={(e) => setFormData({...formData, onePerUser: e.target.checked})}
                        style={{ width: 'auto', margin: 0 }}
                      />
                      <label htmlFor="onePerUser" style={{ margin: 0, fontWeight: 'normal', fontSize: '13px' }}>
                        Limitar a 1 uso por cliente (Requer login)
                      </label>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Data de Validade</label>
                    <input 
                      type="date" 
                      className="form-control" 
                      value={formData.expiryDate}
                      onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                      style={{ borderColor: '#ced4da', backgroundColor: '#fff' }}
                    />
                  </div>
                  <div className="form-group">
                    <label>Status</label>
                    <select 
                      className="form-control" 
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                      style={{ borderColor: '#ced4da', backgroundColor: '#fff' }}
                    >
                      <option value="active">Ativo</option>
                      <option value="inactive">Inativo</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Salvar Cupom</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
