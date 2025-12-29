'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { products } from '@/data/products';

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('0');
  
  // Get unique categories from products
  const categories = ['Todas as Categorias', ...new Set(products.map(product => product.category))];

  // Sync with URL params
  useEffect(() => {
    const search = searchParams?.get('search');
    const category = searchParams?.get('category');
    
    if (search) setSearchTerm(search);
    if (category && categories.includes(category)) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory('0');
    }
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    let query = `/store`;
    const params = [];
    if (searchTerm.trim()) params.push(`search=${encodeURIComponent(searchTerm)}`);
    if (selectedCategory !== '0') params.push(`category=${encodeURIComponent(selectedCategory)}`);
    
    if (params.length > 0) {
      router.push(query + '?' + params.join('&'));
    } else {
      router.push(query);
    }
  };

  return (
    <div className="header-search">
      <form onSubmit={handleSearch}>
        <select 
          className="input-select" 
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category, index) => (
            <option key={index} value={index === 0 ? '0' : category}>
              {category}
            </option>
          ))}
        </select>
        <input 
          className="input" 
          placeholder="Busque aqui" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        /><button className="search-btn" type="submit">Buscar</button>
      </form>
    </div>
  );
}
