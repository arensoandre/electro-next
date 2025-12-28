'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      // Reset message after 3 seconds so user can see the form again if needed
      setTimeout(() => setSubscribed(false), 3000); 
    }
  };

  return (
    <div id="newsletter" className="section">
      {/* container */}
      <div className="container">
        {/* row */}
        <div className="row">
          <div className="col-md-12">
            <div className="newsletter">
              <p>Assine a <strong>NEWSLETTER</strong></p>
              {subscribed ? (
                 <div style={{ margin: '20px 0', fontSize: '18px', color: '#1E1F29' }}>
                    <i className="fa fa-check-circle" style={{ color: '#D10024', marginRight: '5px' }}></i> 
                    Obrigado por se inscrever!
                 </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <input 
                    className="input" 
                    type="email" 
                    placeholder="Digite seu email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button className="newsletter-btn"><i className="fa fa-envelope"></i> Inscrever-se</button>
                </form>
              )}
              <ul className="newsletter-follow">
                <li>
                  <a href="#"><i className="fa fa-facebook"></i></a>
                </li>
                <li>
                  <a href="#"><i className="fa fa-twitter"></i></a>
                </li>
                <li>
                  <a href="#"><i className="fa fa-instagram"></i></a>
                </li>
                <li>
                  <a href="#"><i className="fa fa-pinterest"></i></a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* /row */}
      </div>
      {/* /container */}
    </div>
  );
}
