import { useTranslation } from 'react-i18next';
import type { Product } from '../../api/types';
import { formatPrice } from '../../utils/formatPrice';
import arrowIcon from '../../assets/arrow-up-right.svg';
import { Link } from 'react-router-dom';
import './productCard.scss';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { t, i18n } = useTranslation();

  return (
    <div
      className={className ? `product-card ${className}` : 'product-card'}
      data-cy="product-card"
    >
      <div className="product-card-heading">
        <h4 className="product-card-name">{product.name}</h4>
        <p className="product-card-binomial">{product.binomialName}</p>
      </div>
      <div className="product-card-image">
        <img
          className="product-card-photo"
          src={product.imgUrl}
          alt={product.name}
          loading="lazy"
        />
        <h6 className="product-card-price">
          {formatPrice(product.price, i18n.language)}
        </h6>
        <Link
          className="product-card-go"
          to={`/products/${product.id}`}
          aria-label={t('productCard.viewDetails', { name: product.name })}
        >
          <img src={arrowIcon} alt="" />
        </Link>
      </div>
    </div>
  );
}
