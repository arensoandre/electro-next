import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { cart, removeFromCart, cartTotal, cartCount, wishlistCount, compareCount } = useCart();
  const { user, logout } = useAuth();
  const { currency, changeCurrency, availableCurrencies } = useCurrency();
  const router = useRouter();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCartOpen(false);
      }
    };

    if (isCartOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCartOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/store?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    router.push('/');
  };

  return (
    <header>
      {/* TOP HEADER */}
      <div id="top-header">
        <div className="container">
          <ul className="header-links pull-left">
            <li><a href="#"><i className="fa fa-phone"></i> +55 (11) 9999-9999</a></li>
            <li><a href="#"><i className="fa fa-envelope-o"></i> email@email.com</a></li>
            <li><a href="#"><i className="fa fa-map-marker"></i> Rua Exemplo, 123 - São Paulo</a></li>
          </ul>
          <ul className="header-links pull-right">
            <li>
              <select 
                value={currency}
                onChange={(e) => changeCurrency(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#fff',
                  cursor: 'pointer',
                  outline: 'none',
                  fontSize: '14px'
                }}
              >
                {availableCurrencies.map(curr => (
                  <option key={curr} value={curr}>{curr}</option>
                ))}
              </select>
            </li>
            {user ? (
              <>
                <li><Link href="/my-account"><i className="fa fa-user"></i> Olá, {user.name}</Link></li>
                <li><Link href="/admin"><i className="fa fa-cog"></i> Admin</Link></li>
                <li><a href="#" onClick={handleLogout}><i className="fa fa-sign-out"></i> Sair</a></li>
              </>
            ) : (
              <li><Link href="/login"><i className="fa fa-user-o"></i> Minha Conta</Link></li>
            )}
          </ul>
        </div>
      </div>
      {/* /TOP HEADER */}

      {/* MAIN HEADER */}
      <div id="header">
        {/* container */}
        <div className="container">
          {/* row */}
          <div className="row">
            {/* LOGO */}
            <div className="col-md-3">
              <div className="header-logo">
                <Link href="/" className="logo">
                  <img src="/img/logo.png" alt="Electro Electronics Store Logo" />
                </Link>
              </div>
            </div>
            {/* /LOGO */}

            {/* SEARCH BAR */}
            <div className="col-md-5">
              <div className="header-search">
                <form onSubmit={handleSearch}>
                  <select className="input-select">
                    <option value="0">Todas as Categorias</option>
                    <option value="1">Categoria 01</option>
                    <option value="1">Categoria 02</option>
                  </select>
                  <input 
                    className="input" 
                    placeholder="Busque aqui" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  /><button className="search-btn" type="submit">Buscar</button>
                </form>
              </div>
            </div>
            {/* /SEARCH BAR */}

            {/* ACCOUNT */}
            <div className="col-md-4 clearfix">
              <div className="header-ctn">
                {/* Compare */}
                <div>
                  <Link href="/compare">
                    <i className="fa fa-exchange"></i>
                    <span>Comparar</span>
                    <div className="qty">{compareCount}</div>
                  </Link>
                </div>
                {/* /Compare */}

                {/* Wishlist */}
                <div>
                  <Link href="/wishlist">
                    <i className="fa fa-heart-o"></i>
                    <span>Favoritos</span>
                    <div className="qty">{wishlistCount}</div>
                  </Link>
                </div>
                {/* /Wishlist */}

                {/* Cart */}
                <div className={`dropdown ${isCartOpen ? 'open' : ''}`} ref={dropdownRef}>
                  <a className="dropdown-toggle" onClick={() => setIsCartOpen(!isCartOpen)} aria-expanded={isCartOpen} role="button">
                    <i className="fa fa-shopping-cart"></i>
                    <span>Carrinho</span>
                    <div className="qty">{cartCount}</div>
                  </a>
                  <div className="cart-dropdown">
                    <div className="cart-list">
                      {cart.length === 0 ? (
                        <div className="product-widget">
                          <p>Seu carrinho está vazio.</p>
                        </div>
                      ) : (
                        cart.map((item) => (
                          <div className="product-widget" key={item.id}>
                            <div className="product-img">
                              <img src={item.image} alt={item.name} />
                            </div>
                            <div className="product-body">
                              <h3 className="product-name"><Link href={`/product/${item.id}`}>{item.name}</Link></h3>
                              <h4 className="product-price"><span className="qty">{item.qty}x</span>{currency.symbol}{(item.price * currency.rate).toFixed(2)}</h4>
                            </div>
                            <button className="delete" onClick={() => removeFromCart(item.id)}><i className="fa fa-close"></i></button>
                          </div>
                        ))
                      )}
                    </div>
                    <div className="cart-summary">
                      <small>{cartCount} Item(ns) selecionado(s)</small>
                      <h5>SUBTOTAL: {currency.symbol}{(cartTotal * currency.rate).toFixed(2)}</h5>
                    </div>
                    <div className="cart-btns">
                      <Link href="/cart" onClick={() => setIsCartOpen(false)}>Ver Carrinho</Link>
                      <Link href="/checkout" onClick={() => setIsCartOpen(false)}>Finalizar Compra  <i className="fa fa-arrow-circle-right"></i></Link>
                    </div>
                  </div>
                </div>
                {/* /Cart */}

                {/* Menu Toogle */}
                <div className="menu-toggle">
                  <a href="#">
                    <i className="fa fa-bars"></i>
                    <span>Menu</span>
                  </a>
                </div>
                {/* /Menu Toogle */}
              </div>
            </div>
            {/* /ACCOUNT */}
          </div>
          {/* row */}
        </div>
        {/* container */}
      </div>
      {/* /MAIN HEADER */}
    </header>
  );
}
