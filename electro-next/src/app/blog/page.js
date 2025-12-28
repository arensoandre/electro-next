'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';
import Link from 'next/link';
import { blogPosts, blogCategories, blogTags } from '@/data/blog';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedTag, setSelectedTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'Todos' || post.category === selectedCategory;
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesTag && matchesSearch;
  });

  const uniqueTags = [...new Set(blogPosts.flatMap(post => post.tags))];

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Blog" tree={[{ label: 'Início', url: '/' }, { label: 'Blog', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-9">
              <div className="section-title">
                <h3 className="title">Blog Electro</h3>
                <p>Últimas novidades, dicas e tendências do mundo da tecnologia</p>
              </div>

              {filteredPosts.length === 0 ? (
                <div className="alert alert-info">
                  Nenhum post encontrado com os filtros selecionados.
                </div>
              ) : (
                <div className="blog-posts">
                  {filteredPosts.map(post => (
                    <article key={post.id} className="blog-post">
                      <div className="blog-post-img">
                        <Link href={`/blog/${post.id}`}>
                          <img src={post.image} alt={post.title} />
                        </Link>
                      </div>
                      <div className="blog-post-body">
                        <div className="blog-post-meta">
                          <span className="blog-post-category">{post.category}</span>
                          <span className="blog-post-date">
                            <i className="fa fa-calendar-o"></i> {new Date(post.date).toLocaleDateString('pt-BR')}
                          </span>
                          <span className="blog-post-time">
                            <i className="fa fa-clock-o"></i> {post.readTime}
                          </span>
                        </div>
                        <h3 className="blog-post-title">
                          <Link href={`/blog/${post.id}`}>{post.title}</Link>
                        </h3>
                        <p className="blog-post-excerpt">{post.excerpt}</p>
                        <Link href={`/blog/${post.id}`} className="read-more">
                          Ler mais <i className="fa fa-angle-right"></i>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="col-md-3">
              <div className="aside-widget">
                <div className="aside-widget-body">
                  <h4 className="aside-widget-title">Buscar</h4>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar posts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="aside-widget">
                <div className="aside-widget-body">
                  <h4 className="aside-widget-title">Categorias</h4>
                  <ul className="aside-widget-list">
                    <li>
                      <button
                        className={selectedCategory === 'Todos' ? 'active' : ''}
                        onClick={() => setSelectedCategory('Todos')}
                      >
                        Todos ({blogPosts.length})
                      </button>
                    </li>
                    {blogCategories.map(category => {
                      const count = blogPosts.filter(post => post.category === category).length;
                      return (
                        <li key={category}>
                          <button
                            className={selectedCategory === category ? 'active' : ''}
                            onClick={() => setSelectedCategory(category)}
                          >
                            {category} ({count})
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <div className="aside-widget">
                <div className="aside-widget-body">
                  <h4 className="aside-widget-title">Tags</h4>
                  <div className="tags-widget">
                    {uniqueTags.map(tag => (
                      <button
                        key={tag}
                        className={selectedTag === tag ? 'active' : ''}
                        onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="aside-widget">
                <div className="aside-widget-body">
                  <h4 className="aside-widget-title">Posts Recentes</h4>
                  <ul className="recent-posts">
                    {blogPosts.slice(0, 3).map(post => (
                      <li key={post.id}>
                        <Link href={`/blog/${post.id}`}>
                          <img src={post.image} alt={post.title} />
                          <div>
                            <h5>{post.title}</h5>
                            <span>{new Date(post.date).toLocaleDateString('pt-BR')}</span>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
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
