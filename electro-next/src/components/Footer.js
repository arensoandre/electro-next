import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="footer">
      {/* top footer */}
      <div className="section">
        {/* container */}
        <div className="container">
          {/* row */}
          <div className="row">
            <div className="col-md-3 col-xs-6">
              <div className="footer">
                <h3 className="footer-title">Sobre Nós</h3>
                <p>Somos a sua melhor escolha para eletrônicos. Oferecemos os melhores produtos com os melhores preços e qualidade garantida.</p>
                <ul className="footer-links">
                  <li><a href="#"><i className="fa fa-map-marker"></i>Rua Exemplo, 123 - São Paulo</a></li>
                  <li><a href="#"><i className="fa fa-phone"></i>+55 (11) 9999-9999</a></li>
                  <li><a href="#"><i className="fa fa-envelope-o"></i>email@email.com</a></li>
                </ul>
              </div>
            </div>

            <div className="col-md-3 col-xs-6">
              <div className="footer">
                <h3 className="footer-title">Categorias</h3>
                <ul className="footer-links">
                  <li><Link href="/store">Ofertas</Link></li>
                  <li><Link href="/store?category=Notebooks">Notebooks</Link></li>
                  <li><Link href="/store?category=Smartphones">Smartphones</Link></li>
                  <li><Link href="/store?category=Câmeras">Câmeras</Link></li>
                  <li><Link href="/store?category=Acessórios">Acessórios</Link></li>
                </ul>
              </div>
            </div>

            <div className="clearfix visible-xs"></div>

            <div className="col-md-3 col-xs-6">
              <div className="footer">
                <h3 className="footer-title">Informações</h3>
                <ul className="footer-links">
                  <li><Link href="/about">Sobre Nós</Link></li>
                  <li><Link href="/contact">Fale Conosco</Link></li>
                  <li><Link href="/faq">Perguntas Frequentes</Link></li>
                  <li><Link href="/privacy">Política de Privacidade</Link></li>
                  <li><Link href="/orders-returns">Pedidos e Devoluções</Link></li>
                  <li><Link href="/terms">Termos e Condições</Link></li>
                </ul>
              </div>
            </div>

            <div className="col-md-3 col-xs-6">
              <div className="footer">
                <h3 className="footer-title">Serviços</h3>
                <ul className="footer-links">
                  <li><Link href="/my-account">Minha Conta</Link></li>
                  <li><Link href="/checkout">Ver Carrinho</Link></li>
                  <li><Link href="/wishlist">Lista de Desejos</Link></li>
                  <li><a href="#">Rastrear Pedido</a></li>
                  <li><a href="#">Ajuda</a></li>
                </ul>
              </div>
            </div>
          </div>
          {/* /row */}
        </div>
        {/* /container */}
      </div>
      {/* /top footer */}

      {/* bottom footer */}
      <div id="bottom-footer" className="section">
        <div className="container">
          {/* row */}
          <div className="row">
            <div className="col-md-12 text-center">
              <ul className="footer-payments">
                <li><a href="#"><i className="fa fa-cc-visa"></i></a></li>
                <li><a href="#"><i className="fa fa-credit-card"></i></a></li>
                <li><a href="#"><i className="fa fa-cc-paypal"></i></a></li>
                <li><a href="#"><i className="fa fa-cc-mastercard"></i></a></li>
                <li><a href="#"><i className="fa fa-cc-discover"></i></a></li>
                <li><a href="#"><i className="fa fa-cc-amex"></i></a></li>
              </ul>
            </div>
          </div>
          {/* /row */}
        </div>
        {/* /container */}
      </div>
      {/* /bottom footer */}
    </footer>
  );
}
