'use client';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';

export default function OrdersReturnsPage() {
  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Pedidos e Devoluções" tree={[{ label: 'Início', url: '/' }, { label: 'Pedidos e Devoluções', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="title">Pedidos e Devoluções</h3>
              </div>
              <div className="orders-returns-content" style={{ fontSize: '16px', lineHeight: '1.6' }}>
                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>1. Política de Entrega</h4>
                <p style={{ marginBottom: '15px' }}>
                  O prazo de entrega varia de acordo com o endereço de envio e a opção de frete selecionada. Após a confirmação do pagamento, seu pedido será processado e despachado em até 2 dias úteis. Você receberá um código de rastreamento para acompanhar sua entrega.
                </p>
                
                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>2. Acompanhamento de Pedidos</h4>
                <p style={{ marginBottom: '15px' }}>
                  Você pode acompanhar o status do seu pedido através da seção "Minha Conta" em nosso site ou utilizando o código de rastreamento fornecido no e-mail de confirmação de envio.
                </p>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>3. Política de Devolução e Troca</h4>
                <p style={{ marginBottom: '15px' }}>
                  Queremos que você esteja totalmente satisfeito com sua compra. Se por algum motivo você não estiver, aceitamos devoluções e trocas dentro de 7 dias corridos após o recebimento do produto, conforme o Código de Defesa do Consumidor.
                </p>
                <p style={{ marginBottom: '15px' }}>Para ser elegível para devolução, o item deve estar:</p>
                <ul style={{ paddingLeft: '20px', marginBottom: '15px', listStyleType: 'disc' }}>
                  <li>Sem uso e nas mesmas condições em que você o recebeu</li>
                  <li>Na embalagem original</li>
                  <li>Acompanhado do recibo ou comprovante de compra</li>
                </ul>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>4. Processo de Reembolso</h4>
                <p style={{ marginBottom: '15px' }}>
                  Uma vez que sua devolução seja recebida e inspecionada, enviaremos um e-mail para notificá-lo sobre a aprovação ou rejeição do seu reembolso.
                </p>
                <p style={{ marginBottom: '15px' }}>
                  Se aprovado, o reembolso será processado e um crédito será aplicado automaticamente ao seu cartão de crédito ou método original de pagamento, dentro de um determinado número de dias.
                </p>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>5. Itens com Defeito</h4>
                <p style={{ marginBottom: '15px' }}>
                  Se você recebeu um item com defeito ou danificado, entre em contato conosco imediatamente através da nossa página de Fale Conosco para organizarmos a troca sem custos adicionais.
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
