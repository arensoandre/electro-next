import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useReviews } from '@/context/ReviewsContext';
import { useCurrency } from '@/context/CurrencyContext';

export default function ProductCard(props) {
  const { 
    id, 
    image, 
    category, 
    name, 
    price, 
    oldPrice, 
    rating, 
    discount, 
    isNew 
  } = props;
  
  const { 
      addToCart, 
      wishlist, 
      addToWishlist, 
      removeFromWishlist,
      compare,
      addToCompare,
      removeFromCompare
  } = useCart();
  const { getProductRating, getProductReviews } = useReviews();
  const { formatPrice } = useCurrency();
  
  const isInWishlist = wishlist.some(item => item.id === id);
  const isInCompare = compare.some(item => item.id === id);
  const dynamicRating = getProductRating(id) || rating;
  const reviewCount = getProductReviews(id).length;

  const renderStars = () => {
    return [...Array(5)].map((_, i) => (
      <i key={i} className={i < Math.round(dynamicRating) ? "fa fa-star" : "fa fa-star-o"}></i>
    ));
  };

  const handleAddToCart = () => {
    addToCart(props);
  };
  
  const handleAddToWishlist = () => {
      if (isInWishlist) {
          removeFromWishlist(id);
      } else {
          addToWishlist(props);
      }
  };

  const handleAddToCompare = () => {
      if (isInCompare) {
          removeFromCompare(id);
      } else {
          addToCompare(props);
      }
  };

  return (
    <div className="product">
      <div className="product-img">
        <img src={image} alt={name} />
        <div className="product-label">
          {discount > 0 && <span className="sale">-{discount}%</span>}
          {isNew && <span className="new">NOVO</span>}
        </div>
      </div>
      <div className="product-body">
        <p className="product-category">{category}</p>
        <h3 className="product-name"><Link href={`/product/${id}`}>{name}</Link></h3>
        <h4 className="product-price">
          {formatPrice(price)} 
          {oldPrice > price && <del className="product-old-price">{formatPrice(oldPrice)}</del>}
        </h4>
        <div className="product-rating">
          {renderStars()}
        </div>
        <div className="product-btns">
          <button className="add-to-wishlist" onClick={handleAddToWishlist}>
            <i className={isInWishlist ? "fa fa-heart" : "fa fa-heart-o"}></i>
            <span className="tooltipp">{isInWishlist ? "remov. da lista" : "adicionar à lista"}</span>
          </button>
          <button className="add-to-compare" onClick={handleAddToCompare}>
            <i className={isInCompare ? "fa fa-check" : "fa fa-exchange"}></i>
            <span className="tooltipp">{isInCompare ? "comparado" : "comparar"}</span>
          </button>
          <Link href={`/product/${id}`} className="quick-view">
            <i className="fa fa-eye"></i>
            <span className="tooltipp">ver rápido</span>
          </Link>
        </div>
      </div>
      <div className="add-to-cart">
        <button className="add-to-cart-btn" onClick={handleAddToCart}><i className="fa fa-shopping-cart"></i> adicionar ao carrinho</button>
      </div>
    </div>
  );
}
