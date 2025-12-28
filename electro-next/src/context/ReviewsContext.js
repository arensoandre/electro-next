'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const ReviewsContext = createContext();

export function ReviewsProvider({ children }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const savedReviews = localStorage.getItem('electro-reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    } else {
      setReviews(getDefaultReviews());
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('electro-reviews', JSON.stringify(reviews));
  }, [reviews]);

  function getDefaultReviews() {
    return [
      {
        id: 1,
        productId: 1,
        userName: 'João Silva',
        rating: 5,
        comment: 'Excelente produto! Exatamente como descrito. Superou minhas expectativas.',
        date: '27/12/2024',
        helpful: 12
      },
      {
        id: 2,
        productId: 1,
        userName: 'Maria Santos',
        rating: 4,
        comment: 'Ótimo notebook, rápido e com boa bateria. Apenas a cor não é exatamente como nas fotos.',
        date: '20/12/2024',
        helpful: 8
      },
      {
        id: 3,
        productId: 2,
        userName: 'Pedro Costa',
        rating: 5,
        comment: 'Cancelamento de ruído impressionante! Melhor compra do ano.',
        date: '15/12/2024',
        helpful: 15
      },
      {
        id: 4,
        productId: 3,
        userName: 'Ana Oliveira',
        rating: 5,
        comment: 'Câmera excelente, fotos profissionais. Recomendo muito!',
        date: '10/12/2024',
        helpful: 20
      },
      {
        id: 5,
        productId: 3,
        userName: 'Carlos Lima',
        rating: 4,
        comment: 'Bom smartphone, mas poderia ter mais memória interna.',
        date: '05/12/2024',
        helpful: 5
      }
    ];
  }

  const getProductReviews = (productId) => {
    return reviews.filter(review => review.productId === productId);
  };

  const getProductRating = (productId) => {
    const productReviews = getProductReviews(productId);
    if (productReviews.length === 0) return 0;
    const sum = productReviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / productReviews.length).toFixed(1);
  };

  const getProductRatingCounts = (productId) => {
    const productReviews = getProductReviews(productId);
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    productReviews.forEach(review => {
      counts[review.rating]++;
    });
    return counts;
  };

  const addReview = (review) => {
    const newReview = {
      id: Date.now(),
      ...review,
      date: new Date().toLocaleDateString('pt-BR'),
      helpful: 0
    };
    setReviews(prev => [...prev, newReview]);
    return newReview;
  };

  const markHelpful = (reviewId) => {
    setReviews(prev =>
      prev.map(review =>
        review.id === reviewId ? { ...review, helpful: review.helpful + 1 } : review
      )
    );
  };

  const deleteReview = (reviewId) => {
    setReviews(prev => prev.filter(review => review.id !== reviewId));
  };

  return (
    <ReviewsContext.Provider
      value={{
        reviews,
        getProductReviews,
        getProductRating,
        getProductRatingCounts,
        addReview,
        markHelpful,
        deleteReview
      }}
    >
      {children}
    </ReviewsContext.Provider>
  );
}

export function useReviews() {
  return useContext(ReviewsContext);
}