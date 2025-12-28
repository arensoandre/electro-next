'use client';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Política de Privacidade" tree={[{ label: 'Início', url: '/' }, { label: 'Política de Privacidade', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="title">Política de Privacidade</h3>
              </div>
              <div className="privacy-content" style={{ fontSize: '16px', lineHeight: '1.6' }}>
                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>1. Coleta de Informações</h4>
                <p style={{ marginBottom: '15px' }}>
                  Coletamos informações pessoais quando você se cadastra em nosso site, faz um pedido, assina nossa newsletter ou preenche um formulário. As informações coletadas podem incluir seu nome, endereço de e-mail, endereço de correspondência, número de telefone e dados do cartão de crédito.
                </p>
                
                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>2. Uso das Informações</h4>
                <p style={{ marginBottom: '15px' }}>
                  Qualquer informação que coletamos de você pode ser usada para:
                </p>
                <ul style={{ paddingLeft: '20px', marginBottom: '15px', listStyleType: 'disc' }}>
                  <li>Personalizar sua experiência e responder melhor às suas necessidades individuais</li>
                  <li>Melhorar nosso site com base nas informações e feedback que recebemos de você</li>
                  <li>Melhorar o atendimento ao cliente e as necessidades de suporte</li>
                  <li>Processar transações de forma rápida e segura</li>
                  <li>Enviar e-mails periódicos com informações sobre seu pedido ou promoções</li>
                </ul>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>3. Proteção das Informações</h4>
                <p style={{ marginBottom: '15px' }}>
                  Implementamos uma variedade de medidas de segurança para manter a segurança de suas informações pessoais. Utilizamos criptografia de ponta para proteger informações sensíveis transmitidas online e também protegemos suas informações offline.
                </p>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>4. Uso de Cookies</h4>
                <p style={{ marginBottom: '15px' }}>
                  Sim, usamos cookies para melhorar a experiência do usuário, entender e salvar suas preferências para visitas futuras e compilar dados agregados sobre o tráfego e a interação no site.
                </p>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>5. Divulgação a Terceiros</h4>
                <p style={{ marginBottom: '15px' }}>
                  Nós não vendemos, trocamos ou transferimos suas informações pessoais identificáveis para terceiros. Isso não inclui terceiros de confiança que nos auxiliam na operação de nosso site, condução de nossos negócios ou atendimento a você, desde que essas partes concordem em manter essas informações confidenciais.
                </p>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>6. Consentimento</h4>
                <p style={{ marginBottom: '15px' }}>
                  Ao usar nosso site, você concorda com nossa política de privacidade online.
                </p>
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
