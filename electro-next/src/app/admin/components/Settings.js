'use client';

import { useState } from 'react';

export default function Settings({ showToast }) {
  const [activeTab, setActiveTab] = useState('payments');
  const [activeModal, setActiveModal] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  
  // Payment Settings State
  const [stripeConfig, setStripeConfig] = useState({ publicKey: '', secretKey: '', enabled: false });
  const [mpConfig, setMpConfig] = useState({ publicKey: '', accessToken: '', enabled: false });
  const [pagseguroConfig, setPagseguroConfig] = useState({ email: '', token: '', enabled: false });

  // Shipping Settings State
  const [shippingConfig, setShippingConfig] = useState({
    correiosOriginCep: '',
    correiosServices: { sedex: true, pac: true },
    carriers: [], 
    freeShippingThreshold: ''
  });

  // Carrier State for Form
  const [newCarrier, setNewCarrier] = useState({ name: '', endpoint: '', token: '' });

  // Notification Settings State
  const [notificationConfig, setNotificationConfig] = useState({
    smtpHost: '',
    smtpPort: '',
    smtpUser: '',
    smtpPass: '',
    smsProvider: '',
    smsApiKey: ''
  });

  const handleSave = async (section) => {
    setIsSaving(true);
    // Simulating network request
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Here you would typically save to backend
    console.log(`Saving ${section} settings...`);
    showToast(`${section} configurações salvas com sucesso!`, 'success');
    
    setIsSaving(false);
    setActiveModal(null);
  };

  const addCarrier = () => {
    if (newCarrier.name && newCarrier.endpoint) {
      setShippingConfig({
        ...shippingConfig,
        carriers: [...shippingConfig.carriers, { ...newCarrier, id: Date.now() }]
      });
      setNewCarrier({ name: '', endpoint: '', token: '' });
    }
  };

  const removeCarrier = (id) => {
    setShippingConfig({
      ...shippingConfig,
      carriers: shippingConfig.carriers.filter(c => c.id !== id)
    });
  };

  const ConfigCard = ({ title, icon, color, description, onClick, enabled }) => (
    <div className="config-card" onClick={onClick}>
      <div className="card-top">
        <div className="card-icon" style={{ backgroundColor: `${color}15`, color: color }}>
          <i className={`fa ${icon}`}></i>
        </div>
        <div className="card-status-badge">
             <span className={`status-dot ${enabled ? 'active' : ''}`}></span>
             {enabled ? 'Ativo' : 'Inativo'}
        </div>
      </div>
      <div className="card-info">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
      <button className="btn-config" style={{ color: color, borderColor: `${color}30` }}>
        Configurar <i className="fa fa-arrow-right"></i>
      </button>
    </div>
  );

  return (
    <div className="settings-container">
      {/* Settings Navigation */}
      <div className="settings-nav">
        <button 
          className={`nav-btn ${activeTab === 'payments' ? 'active' : ''}`}
          onClick={() => setActiveTab('payments')}
        >
          Pagamentos
        </button>
        <button 
          className={`nav-btn ${activeTab === 'shipping' ? 'active' : ''}`}
          onClick={() => setActiveTab('shipping')}
        >
          Frete e Entrega
        </button>
        <button 
          className={`nav-btn ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          Notificações
        </button>
      </div>

      {/* Main Grid Content */}
      <div className="settings-grid fade-in">
        {activeTab === 'payments' && (
          <>
            <ConfigCard 
              title="Stripe" 
              icon="fa-cc-stripe" 
              color="#635BFF" 
              description="Pagamentos com cartão de crédito internacional."
              enabled={stripeConfig.enabled}
              onClick={() => setActiveModal('stripe')}
            />
            <ConfigCard 
              title="Mercado Pago" 
              icon="fa-handshake-o" 
              color="#009EE3" 
              description="Checkout transparente e Pix."
              enabled={mpConfig.enabled}
              onClick={() => setActiveModal('mercadopago')}
            />
            <ConfigCard 
              title="PagSeguro" 
              icon="fa-money" 
              color="#96c12e" 
              description="Solução completa de pagamentos UOL."
              enabled={pagseguroConfig.enabled}
              onClick={() => setActiveModal('pagseguro')}
            />
          </>
        )}

        {activeTab === 'shipping' && (
          <>
            <ConfigCard 
              title="Correios" 
              icon="fa-envelope" 
              color="#FFD700" 
              description="Cálculo de frete SEDEX e PAC."
              enabled={true}
              onClick={() => setActiveModal('correios')}
            />
            <ConfigCard 
              title="Frete Grátis" 
              icon="fa-gift" 
              color="#D10024" 
              description="Regras para envio gratuito."
              enabled={!!shippingConfig.freeShippingThreshold}
              onClick={() => setActiveModal('freeshipping')}
            />
             <ConfigCard 
              title="Transportadoras" 
              icon="fa-truck" 
              color="#2B2D42" 
              description="Gerenciar APIs de outras transportadoras."
              enabled={shippingConfig.carriers.length > 0}
              onClick={() => setActiveModal('carriers')}
            />
          </>
        )}

        {activeTab === 'notifications' && (
          <>
            <ConfigCard 
              title="Servidor SMTP" 
              icon="fa-server" 
              color="#6c5ce7" 
              description="Configurações de envio de e-mail."
              enabled={!!notificationConfig.smtpHost}
              onClick={() => setActiveModal('smtp')}
            />
            <ConfigCard 
              title="SMS / WhatsApp" 
              icon="fa-whatsapp" 
              color="#25D366" 
              description="Integração Twilio ou Zenvia."
              enabled={!!notificationConfig.smsProvider}
              onClick={() => setActiveModal('sms')}
            />
          </>
        )}
      </div>

      {/* Configuration Modals */}
      {activeModal && (
        <div className="config-modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="config-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {activeModal === 'stripe' && 'Configurar Stripe'}
                {activeModal === 'mercadopago' && 'Configurar Mercado Pago'}
                {activeModal === 'pagseguro' && 'Configurar PagSeguro'}
                {activeModal === 'correios' && 'Configurar Correios'}
                {activeModal === 'freeshipping' && 'Regras de Frete Grátis'}
                {activeModal === 'carriers' && 'Gerenciar Transportadoras'}
                {activeModal === 'smtp' && 'Configurar E-mail (SMTP)'}
                {activeModal === 'sms' && 'Configurar SMS/WhatsApp'}
              </h3>
              <button className="close-btn" onClick={() => setActiveModal(null)}>&times;</button>
            </div>
            
            <div className="modal-body">
              {/* Stripe Form */}
              {activeModal === 'stripe' && (
                <>
                  <div className="form-group toggle-group">
                    <label>Ativar Stripe</label>
                    <label className="switch">
                      <input type="checkbox" checked={stripeConfig.enabled} onChange={e => setStripeConfig({...stripeConfig, enabled: e.target.checked})} />
                      <span className="slider round"></span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label>Chave Pública (Public Key)</label>
                    <input type="text" className="form-control" value={stripeConfig.publicKey} onChange={e => setStripeConfig({...stripeConfig, publicKey: e.target.value})} placeholder="pk_test_..." />
                  </div>
                  <div className="form-group">
                    <label>Chave Secreta (Secret Key)</label>
                    <input type="password" className="form-control" value={stripeConfig.secretKey} onChange={e => setStripeConfig({...stripeConfig, secretKey: e.target.value})} placeholder="sk_test_..." />
                  </div>
                  <button className="btn btn-primary btn-block" onClick={() => handleSave('Stripe')} disabled={isSaving}>
                    {isSaving ? <><i className="fa fa-spinner fa-spin"></i> Salvando...</> : 'Salvar Alterações'}
                  </button>
                </>
              )}

              {/* Mercado Pago Form */}
              {activeModal === 'mercadopago' && (
                <>
                  <div className="form-group toggle-group">
                    <label>Ativar Mercado Pago</label>
                    <label className="switch">
                      <input type="checkbox" checked={mpConfig.enabled} onChange={e => setMpConfig({...mpConfig, enabled: e.target.checked})} />
                      <span className="slider round"></span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label>Public Key</label>
                    <input type="text" className="form-control" value={mpConfig.publicKey} onChange={e => setMpConfig({...mpConfig, publicKey: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Access Token</label>
                    <input type="password" className="form-control" value={mpConfig.accessToken} onChange={e => setMpConfig({...mpConfig, accessToken: e.target.value})} />
                  </div>
                  <button className="btn btn-primary btn-block" onClick={() => handleSave('Mercado Pago')} disabled={isSaving}>
                    {isSaving ? <><i className="fa fa-spinner fa-spin"></i> Salvando...</> : 'Salvar Alterações'}
                  </button>
                </>
              )}

              {/* PagSeguro Form */}
              {activeModal === 'pagseguro' && (
                 <>
                  <div className="form-group toggle-group">
                    <label>Ativar PagSeguro</label>
                    <label className="switch">
                      <input type="checkbox" checked={pagseguroConfig.enabled} onChange={e => setPagseguroConfig({...pagseguroConfig, enabled: e.target.checked})} />
                      <span className="slider round"></span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label>E-mail da Conta</label>
                    <input type="email" className="form-control" value={pagseguroConfig.email} onChange={e => setPagseguroConfig({...pagseguroConfig, email: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Token de Acesso</label>
                    <input type="password" className="form-control" value={pagseguroConfig.token} onChange={e => setPagseguroConfig({...pagseguroConfig, token: e.target.value})} />
                  </div>
                  <button className="btn btn-primary btn-block" onClick={() => handleSave('PagSeguro')} disabled={isSaving}>
                    {isSaving ? <><i className="fa fa-spinner fa-spin"></i> Salvando...</> : 'Salvar Alterações'}
                  </button>
                </>
              )}

              {/* Correios Form */}
              {activeModal === 'correios' && (
                <>
                  <div className="form-group">
                    <label>CEP de Origem</label>
                    <input type="text" className="form-control" value={shippingConfig.correiosOriginCep} onChange={e => setShippingConfig({...shippingConfig, correiosOriginCep: e.target.value})} placeholder="00000-000" />
                  </div>
                  <div className="form-group">
                    <label style={{display:'block', marginBottom:'10px'}}>Serviços Disponíveis</label>
                    <div className="checkbox-row">
                      <label className="checkbox-label">
                        <input type="checkbox" checked={shippingConfig.correiosServices.sedex} onChange={e => setShippingConfig({...shippingConfig, correiosServices: {...shippingConfig.correiosServices, sedex: e.target.checked}})} /> 
                        SEDEX
                      </label>
                      <label className="checkbox-label">
                        <input type="checkbox" checked={shippingConfig.correiosServices.pac} onChange={e => setShippingConfig({...shippingConfig, correiosServices: {...shippingConfig.correiosServices, pac: e.target.checked}})} /> 
                        PAC
                      </label>
                    </div>
                  </div>
                  <button className="btn btn-primary btn-block" onClick={() => handleSave('Correios')} disabled={isSaving}>
                    {isSaving ? <><i className="fa fa-spinner fa-spin"></i> Salvando...</> : 'Salvar Alterações'}
                  </button>
                </>
              )}

              {/* Free Shipping Form */}
              {activeModal === 'freeshipping' && (
                <>
                  <div className="form-group">
                    <label>Valor Mínimo do Pedido para Frete Grátis (R$)</label>
                    <input type="number" className="form-control" value={shippingConfig.freeShippingThreshold} onChange={e => setShippingConfig({...shippingConfig, freeShippingThreshold: e.target.value})} placeholder="0.00" />
                    <small className="form-text text-muted">Deixe em branco para desativar o frete grátis.</small>
                  </div>
                  <button className="btn btn-primary btn-block" onClick={() => handleSave('Frete Grátis')} disabled={isSaving}>
                    {isSaving ? <><i className="fa fa-spinner fa-spin"></i> Salvando...</> : 'Salvar Alterações'}
                  </button>
                </>
              )}

              {/* Carriers Form */}
              {activeModal === 'carriers' && (
                <>
                  <div className="carriers-list">
                    {shippingConfig.carriers.length === 0 ? (
                      <div className="empty-state">
                        <i className="fa fa-truck"></i>
                        <p>Nenhuma transportadora adicionada</p>
                      </div>
                    ) : (
                      shippingConfig.carriers.map(carrier => (
                        <div key={carrier.id} className="carrier-item">
                          <div className="carrier-info">
                            <strong>{carrier.name}</strong>
                            <small>{carrier.endpoint}</small>
                          </div>
                          <button className="btn-icon delete" onClick={() => removeCarrier(carrier.id)} title="Remover">
                            <i className="fa fa-trash"></i>
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="add-carrier-form">
                    <h4>Adicionar Nova Transportadora</h4>
                    <div className="form-group">
                      <label>Nome da Transportadora</label>
                      <input type="text" className="form-control" value={newCarrier.name} onChange={e => setNewCarrier({...newCarrier, name: e.target.value})} placeholder="Ex: Jadlog" />
                    </div>
                    <div className="form-group">
                      <label>Endpoint da API</label>
                      <input type="text" className="form-control" value={newCarrier.endpoint} onChange={e => setNewCarrier({...newCarrier, endpoint: e.target.value})} placeholder="https://api.transportadora.com/v1/calculate" />
                    </div>
                    <div className="form-group">
                      <label>Token de Acesso (Opcional)</label>
                      <input type="password" className="form-control" value={newCarrier.token} onChange={e => setNewCarrier({...newCarrier, token: e.target.value})} />
                    </div>
                    <button className="btn btn-secondary btn-block" onClick={addCarrier} disabled={!newCarrier.name || !newCarrier.endpoint}>
                      <i className="fa fa-plus"></i> Adicionar Transportadora
                    </button>
                  </div>
                  <div className="divider"></div>
                  <button className="btn btn-primary btn-block" onClick={() => handleSave('Transportadoras')} disabled={isSaving}>
                    {isSaving ? <><i className="fa fa-spinner fa-spin"></i> Salvando...</> : 'Salvar Alterações'}
                  </button>
                </>
              )}

              {/* SMTP Form */}
              {activeModal === 'smtp' && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Host SMTP</label>
                      <input type="text" className="form-control" value={notificationConfig.smtpHost} onChange={e => setNotificationConfig({...notificationConfig, smtpHost: e.target.value})} placeholder="smtp.gmail.com" />
                    </div>
                    <div className="form-group">
                      <label>Porta</label>
                      <input type="text" className="form-control" value={notificationConfig.smtpPort} onChange={e => setNotificationConfig({...notificationConfig, smtpPort: e.target.value})} placeholder="587" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Usuário</label>
                    <input type="text" className="form-control" value={notificationConfig.smtpUser} onChange={e => setNotificationConfig({...notificationConfig, smtpUser: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Senha</label>
                    <input type="password" className="form-control" value={notificationConfig.smtpPass} onChange={e => setNotificationConfig({...notificationConfig, smtpPass: e.target.value})} />
                  </div>
                  <button className="btn btn-primary btn-block" onClick={() => handleSave('SMTP')} disabled={isSaving}>
                    {isSaving ? <><i className="fa fa-spinner fa-spin"></i> Salvando...</> : 'Salvar Alterações'}
                  </button>
                </>
              )}

              {/* SMS Form */}
              {activeModal === 'sms' && (
                <>
                  <div className="form-group">
                    <label>Provedor</label>
                    <select className="form-control" value={notificationConfig.smsProvider} onChange={e => setNotificationConfig({...notificationConfig, smsProvider: e.target.value})}>
                      <option value="">Selecione...</option>
                      <option value="twilio">Twilio</option>
                      <option value="zenvia">Zenvia</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>API Key / Token</label>
                    <input type="password" className="form-control" value={notificationConfig.smsApiKey} onChange={e => setNotificationConfig({...notificationConfig, smsApiKey: e.target.value})} />
                  </div>
                  <button className="btn btn-primary btn-block" onClick={() => handleSave('SMS')} disabled={isSaving}>
                    {isSaving ? <><i className="fa fa-spinner fa-spin"></i> Salvando...</> : 'Salvar Alterações'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .settings-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .settings-nav {
          display: flex;
          gap: 20px;
          margin-bottom: 30px;
          border-bottom: 1px solid #eee;
          padding-bottom: 15px;
        }

        .nav-btn {
          background: none;
          border: none;
          padding: 10px 20px;
          font-size: 16px;
          color: #7f8c8d;
          cursor: pointer;
          font-weight: 600;
          border-radius: 20px;
          transition: all 0.3s;
        }

        .nav-btn:hover {
          background: #f8f9fa;
          color: #2B2D42;
        }

        .nav-btn.active {
          background: #2B2D42;
          color: white;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 25px;
        }

        .config-card {
          background: white;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
          cursor: pointer;
          transition: all 0.3s;
          border: 1px solid transparent;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .config-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          border-color: #eee;
        }

        .card-icon {
          width: 50px;
          height: 50px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
        }

        .card-info h4 {
          margin: 0 0 5px;
          color: #2B2D42;
          font-size: 18px;
        }

        .card-info p {
          margin: 0;
          color: #7f8c8d;
          font-size: 13px;
          line-height: 1.4;
        }

        .card-status {
          margin-top: auto;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: #666;
          font-weight: 500;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #ccc;
        }

        .status-dot.active {
          background: #27ae60;
          box-shadow: 0 0 0 2px rgba(39, 174, 96, 0.2);
        }

        /* Modal Styles */
        .config-modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          backdrop-filter: blur(3px);
          animation: fadeIn 0.2s ease;
        }

        .config-modal {
          background: white;
          width: 90%;
          max-width: 500px;
          border-radius: 15px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.2);
          overflow: hidden;
          animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          max-height: 90vh;
          display: flex;
          flex-direction: column;
        }

        .modal-header {
          padding: 20px 25px;
          border-bottom: 1px solid #eee;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #f8f9fa;
          flex-shrink: 0;
        }

        .modal-header h3 { margin: 0; font-size: 18px; color: #2B2D42; }
        
        .close-btn {
          background: none;
          border: none;
          font-size: 24px;
          color: #999;
          cursor: pointer;
          padding: 0;
          line-height: 1;
        }

        .modal-body {
          padding: 25px;
          overflow-y: auto;
        }

        .form-group { margin-bottom: 20px; }
        
        .toggle-group {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 8px;
          margin-bottom: 25px;
        }
        .toggle-group label { margin: 0; font-weight: 600; color: #2B2D42; }

        .checkbox-row {
          display: flex;
          gap: 20px;
        }
        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .btn-block { width: 100%; justify-content: center; margin-top: 10px; }

        /* Carriers List Styles */
        .carriers-list {
          margin-bottom: 25px;
          border: 1px solid #eee;
          border-radius: 8px;
          overflow: hidden;
        }

        .empty-state {
          padding: 30px;
          text-align: center;
          color: #999;
          background: #f8f9fa;
        }
        
        .empty-state i {
          font-size: 32px;
          margin-bottom: 10px;
          color: #ddd;
        }
        
        .empty-state p { margin: 0; }

        .carrier-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          border-bottom: 1px solid #eee;
          background: #fff;
        }
        
        .carrier-item:last-child { border-bottom: none; }
        
        .carrier-info {
          display: flex;
          flex-direction: column;
        }
        
        .carrier-info strong { color: #2B2D42; font-size: 14px; }
        .carrier-info small { color: #7f8c8d; font-size: 12px; }

        .add-carrier-form {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
        }
        
        .add-carrier-form h4 {
          margin: 0 0 15px;
          font-size: 16px;
          color: #2B2D42;
        }

        .divider {
          height: 1px;
          background: #eee;
          margin: 25px 0;
        }
        
        .btn-icon.delete {
          color: #e74c3c;
          background: rgba(231, 76, 60, 0.1);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .btn-icon.delete:hover {
          background: #e74c3c;
          color: white;
        }

        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        /* Toggle Switch */
        .switch {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 26px;
        }

        .switch input { 
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          -webkit-transition: .4s;
          transition: .4s;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 4px;
          bottom: 4px;
          background-color: white;
          -webkit-transition: .4s;
          transition: .4s;
        }

        input:checked + .slider {
          background-color: #D10024;
        }

        input:focus + .slider {
          box-shadow: 0 0 1px #D10024;
        }

        input:checked + .slider:before {
          -webkit-transform: translateX(24px);
          -ms-transform: translateX(24px);
          transform: translateX(24px);
        }

        .slider.round {
          border-radius: 34px;
        }

        .slider.round:before {
          border-radius: 50%;
        }

        /* New Card Styles */
        .card-top {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 15px;
        }
        
        .card-status-badge {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 11px;
            padding: 4px 8px;
            border-radius: 12px;
            background: #f8f9fa;
            color: #666;
            font-weight: 600;
        }
        
        .btn-config {
            margin-top: auto;
            background: none;
            border: 1px solid;
            padding: 8px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
            font-size: 13px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: all 0.2s;
        }
        
        .btn-config:hover {
            background: #f8f9fa;
        }
      `}</style>
    </div>
  );
}
