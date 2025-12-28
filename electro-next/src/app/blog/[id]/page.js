'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';
import Link from 'next/link';
import { blogPosts } from '@/data/blog';

export default function BlogPostPage({ params }) {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  const post = blogPosts.find(p => p.id === parseInt(params.id));
  const relatedPosts = blogPosts
    .filter(p => p.id !== post?.id && p.category === post?.category)
    .slice(0, 3);

  if (!post) {
    return (
      <>
        <Header />
        <Navigation />
        <div className="section">
          <div className="container">
            <div className="alert alert-danger">Post não encontrado.</div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleAddComment = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      setComments([...comments, {
        id: Date.now(),
        text: comment,
        author: 'Visitante',
        date: new Date().toISOString()
      }]);
      setComment('');
    }
  };

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb 
        title={post.title} 
        tree={[
          { label: 'Início', url: '/' }, 
          { label: 'Blog', url: '/blog' }, 
          { label: post.title, active: true }
        ]} 
      />

      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-9">
              <article className="blog-post-single">
                <div className="blog-post-img">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="blog-post-meta">
                  <span className="blog-post-category">{post.category}</span>
                  <span className="blog-post-date">
                    <i className="fa fa-calendar-o"></i> {new Date(post.date).toLocaleDateString('pt-BR')}
                  </span>
                  <span className="blog-post-time">
                    <i className="fa fa-clock-o"></i> {post.readTime}
                  </span>
                  <span className="blog-post-author">
                    <i className="fa fa-user"></i> {post.author}
                  </span>
                </div>
                <h1 className="blog-post-title">{post.title}</h1>
                <div className="blog-post-content">
                  {post.tags.length > 0 && (
                    <div className="blog-post-tags">
                      {post.tags.map(tag => (
                        <span key={tag} className="tag">#{tag}</span>
                      ))}
                    </div>
                  )}
                  <div dangerouslySetInnerHTML={{ __html: post.content }} />
                </div>

                <div className="blog-post-share">
                  <h4>Compartilhar</h4>
                  <div className="social-share">
                    <a href="#" className="social-facebook"><i className="fa fa-facebook"></i></a>
                    <a href="#" className="social-twitter"><i className="fa fa-twitter"></i></a>
                    <a href="#" className="social-instagram"><i className="fa fa-instagram"></i></a>
                    <a href="#" className="social-pinterest"><i className="fa fa-pinterest"></i></a>
                    <a href="#" className="social-whatsapp"><i className="fa fa-whatsapp"></i></a>
                  </div>
                </div>

                <div className="blog-comments">
                  <h3 className="comments-title">
                    Comentários ({comments.length})
                  </h3>
                  
                  <button 
                    className="btn btn-primary" 
                    onClick={() => setShowComments(!showComments)}
                  >
                    {showComments ? 'Ocultar Comentários' : 'Mostrar Comentários'}
                  </button>

                  {showComments && (
                    <>
                      {comments.length === 0 ? (
                        <p className="no-comments">Seja o primeiro a comentar!</p>
                      ) : (
                        <div className="comments-list">
                          {comments.map(comment => (
                            <div key={comment.id} className="comment">
                              <div className="comment-avatar">
                                <i className="fa fa-user"></i>
                              </div>
                              <div className="comment-body">
                                <div className="comment-meta">
                                  <h5>{comment.author}</h5>
                                  <span className="comment-date">
                                    {new Date(comment.date).toLocaleDateString('pt-BR')}
                                  </span>
                                </div>
                                <p>{comment.text}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <form className="comment-form" onSubmit={handleAddComment}>
                        <h4>Deixe um comentário</h4>
                        <div className="form-group">
                          <textarea
                            className="form-control"
                            rows="5"
                            placeholder="Escreva seu comentário..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                          ></textarea>
                        </div>
                        <button type="submit" className="primary-btn">
                          Enviar Comentário
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </article>

              {relatedPosts.length > 0 && (
                <div className="related-posts">
                  <h3 className="section-title">Posts Relacionados</h3>
                  <div className="row">
                    {relatedPosts.map(relatedPost => (
                      <div key={relatedPost.id} className="col-md-4">
                        <div className="related-post">
                          <Link href={`/blog/${relatedPost.id}`}>
                            <img src={relatedPost.image} alt={relatedPost.title} />
                          </Link>
                          <h4>
                            <Link href={`/blog/${relatedPost.id}`}>{relatedPost.title}</Link>
                          </h4>
                          <span className="post-date">
                            {new Date(relatedPost.date).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="col-md-3">
              <div className="aside-widget">
                <div className="aside-widget-body">
                  <h4 className="aside-widget-title">Sobre o Autor</h4>
                  <div className="author-widget">
                    <div className="author-avatar">
                      <i className="fa fa-user-circle"></i>
                    </div>
                    <div className="author-info">
                      <h5>{post.author}</h5>
                      <p>Autor especializado em tecnologia e inovações.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="aside-widget">
                <div className="aside-widget-body">
                  <h4 className="aside-widget-title">Categoria</h4>
                  <ul className="aside-widget-list">
                    <li>
                      <Link href={`/blog?category=${post.category}`}>
                        {post.category}
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="aside-widget">
                <div className="aside-widget-body">
                  <h4 className="aside-widget-title">Tags</h4>
                  <div className="tags-widget">
                    {post.tags.map(tag => (
                      <Link key={tag} href={`/blog?tag=${tag}`}>
                        #{tag}
                      </Link>
                    ))}
                  </div>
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
