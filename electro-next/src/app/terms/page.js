'use client';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';

export default function TermsPage() {
  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Termos e Condições" tree={[{ label: 'Início', url: '/' }, { label: 'Termos e Condições', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="title">Termos e Condições</h3>
              </div>
              <div className="terms-content" style={{ fontSize: '16px', lineHeight: '1.6' }}>
                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>1. Aceitação dos Termos</h4>
                <p style={{ marginBottom: '15px' }}>
                  Ao acessar e usar este site, você aceita e concorda em estar vinculado aos termos e disposições deste acordo. Se você não concordar em cumprir estes termos, por favor, não use este site.
                </p>
                
                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>2. Uso do Site</h4>
                <p style={{ marginBottom: '15px' }}>
                  Este site e seu conteúdo são destinados apenas para uso pessoal e não comercial. É proibido modificar, copiar, distribuir, transmitir, exibir, executar, reproduzir, publicar, licenciar, criar trabalhos derivados, transferir ou vender qualquer informação, software, produtos ou serviços obtidos deste site.
                </p>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>3. Cadastro do Usuário</h4>
                <p style={{ marginBottom: '15px' }}>
                  Para acessar alguns recursos do site, você pode ser solicitado a se registrar e fornecer certas informações. Você concorda em fornecer informações verdadeiras, precisas, atuais e completas sobre si mesmo e manter essas informações atualizadas.
                </p>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>4. Propriedade Intelectual</h4>
                <p style={{ marginBottom: '15px' }}>
                  Todo o conteúdo incluído neste site, como texto, gráficos, logotipos, ícones de botões, imagens, clipes de áudio, downloads digitais e compilações de dados, é propriedade da Electro ou de seus fornecedores de conteúdo e protegido pelas leis de direitos autorais.
                </p>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>5. Limitação de Responsabilidade</h4>
                <p style={{ marginBottom: '15px' }}>
                  Em nenhuma circunstância a Electro será responsável por quaisquer danos diretos, indiretos, incidentais, especiais ou consequentes resultantes do uso ou da incapacidade de usar este site ou pelos custos de aquisição de bens e serviços substitutos.
                </p>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>6. Alterações nos Termos</h4>
                <p style={{ marginBottom: '15px' }}>
                  Reservamo-nos o direito de alterar estes termos e condições a qualquer momento sem aviso prévio. Seu uso contínuo do site após quaisquer alterações constitui sua aceitação dos novos termos.
                </p>

                <h4 style={{ fontWeight: 'bold', marginTop: '20px' }}>7. Lei Aplicável</h4>
                <p style={{ marginBottom: '15px' }}>
                  Estes termos e condições são regidos e interpretados de acordo com as leis do Brasil e você se submete irrevogavelmente à jurisdição exclusiva dos tribunais naquele estado ou localidade.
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
