import Link from 'next/link';

export default function Navigation() {
  return (
    <nav id="navigation">
      {/* container */}
      <div className="container">
        {/* responsive-nav */}
        <div id="responsive-nav">
          {/* NAV */}
          <ul className="main-nav nav navbar-nav">
            <li className="active"><Link href="/">Início</Link></li>
            <li><Link href="/store">Ofertas</Link></li>
            <li><Link href="/store">Categorias</Link></li>
            <li><Link href="/store?category=Notebooks">Notebooks</Link></li>
            <li><Link href="/store?category=Smartphones">Smartphones</Link></li>
            <li><Link href="/store?category=Câmeras">Câmeras</Link></li>
            <li><Link href="/store?category=Acessórios">Acessórios</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
          {/* /NAV */}
        </div>
        {/* /responsive-nav */}
      </div>
      {/* /container */}
    </nav>
  );
}
