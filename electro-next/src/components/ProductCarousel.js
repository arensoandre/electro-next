"use client";

import Slider from "react-slick";
import ProductCard from "./ProductCard";

export default function ProductCarousel({ products }) {
  const settings = {
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    infinite: true,
    speed: 300,
    dots: false,
    arrows: true,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <div className="products-slick">
      <Slider {...settings}>
        {products.map(product => (
          <div key={product.id} className="col-md-3">
             {/* O div wrapper extra é importante porque o Slider injeta props e styles diretamente no filho imediato, e o ProductCard pode não esperar isso */}
            <div style={{ margin: '0 15px' }}>
                <ProductCard {...product} />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
