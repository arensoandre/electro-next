'use client';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import Link from 'next/link';

export default function ComparePage() {
  const { compare, removeFromCompare, addToCart } = useCart();
  const { formatPrice } = useCurrency();

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Comparação de Produtos" tree={[{ label: 'Início', url: '/' }, { label: 'Comparar', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              {compare.length === 0 ? (
                <div className="text-center">
                  <h3>Sua lista de comparação está vazia.</h3>
                  <Link href="/store" className="primary-btn">Ir para a Loja</Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-bordered text-center">
                    <thead>
                      <tr>
                        <th className="text-center" style={{ minWidth: '200px' }}>Atributo</th>
                        {compare.map(product => (
                          <th key={product.id} className="text-center" style={{ minWidth: '250px' }}>
                            <div className="product-widget">
                              <div className="product-img" style={{ height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
                                <img src={product.image} alt={product.name} style={{ maxHeight: '100%', maxWidth: '100%' }} />
                              </div>
                              <h3 className="product-name"><Link href={`/product/${product.id}`}>{product.name}</Link></h3>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-bold">Preço</td>
                        {compare.map(product => (
                          <td key={product.id}>
                            <h4 className="product-price">
                              {formatPrice(product.price)}
                              {product.oldPrice > product.price && <del className="product-old-price">{formatPrice(product.oldPrice)}</del>}
                            </h4>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="text-bold">Categoria</td>
                        {compare.map(product => (
                          <td key={product.id}>{product.category}</td>
                        ))}
                      </tr>
                      <tr>
                        <td className="text-bold">Avaliação</td>
                        {compare.map(product => (
                          <td key={product.id}>
                            <div className="product-rating">
                              {[...Array(5)].map((_, i) => (
                                <i key={i} className={i < product.rating ? "fa fa-star" : "fa fa-star-o"}></i>
                              ))}
                            </div>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="text-bold">Disponibilidade</td>
                        {compare.map(product => (
                          <td key={product.id}>
                            <span className="product-available">Em Estoque</span>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="text-bold">Ações</td>
                        {compare.map(product => (
                          <td key={product.id}>
                            <div className="add-to-cart">
                                <button className="add-to-cart-btn" onClick={() => addToCart(product)} style={{ marginBottom: '10px' }}>
                                    <i className="fa fa-shopping-cart"></i> Adicionar
                                </button>
                                <br />
                                <button className="main-btn icon-btn" onClick={() => removeFromCompare(product.id)} title="Remover">
                                    <i className="fa fa-close"></i> Remover
                                </button>
                            </div>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
