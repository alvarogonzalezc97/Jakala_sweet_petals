import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { Button } from '../../components/Button/Button';
import { StatusMessage } from '../../components/StatusMessage/StatusMessage';
import { useProduct } from '../../hooks/useProduct';
import { formatPrice } from '../../utils/formatPrice';
import './ProductDetail.scss';

export function ProductDetailPage() {
  const { t, i18n } = useTranslation();
  const { id = '' } = useParams();
  const state = useProduct(id);

  function renderContent(): ReactNode {
    if (state.status === 'loading') {
      return <StatusMessage tone="muted" title={t('states.productLoading')} />;
    }
    if (state.status === 'error') {
      return (
        <StatusMessage
          tone="error"
          title={t('states.productError.title')}
          description={t('states.productError.description')}
        />
      );
    }
    if (state.status === 'not-found') {
      return (
        <StatusMessage
          title={t('states.notFound.title')}
          description={t('states.notFound.description')}
          action={{ label: t('states.notFound.action'), to: '/' }}
        />
      );
    }

    const product = state.data;

    return (
      <>
        <Breadcrumbs
          items={[
            { label: t('productDetail.breadcrumbHome'), to: '/' },
            { label: product.name },
          ]}
        />
        <div className="product-detail-layout">
          {/* <div className="product-deatil-image-container"> */}
          <img
            className="product-detail-image"
            src={product.imgUrl}
            alt={product.name}
          />
          {/* </div> */}
          <div className="product-detail-content">
            <div className="product-detail-heading">
              <h1 className="product-detail-title">{product.name}</h1>
              <p className="product-detail-binomial">{product.binomialName}</p>
            </div>
            <h4 className="product-detail-price">
              {formatPrice(product.price, i18n.language)}
            </h4>
            <ul className="product-detail-care">
              <li>
                {t('productDetail.watering', {
                  count: product.wateringsPerWeek,
                })}
              </li>
              <li>
                {t('productDetail.fertilizer', {
                  type: t(
                    `productDetail.fertilizerTypes.${product.fertilizerType}`,
                    { defaultValue: product.fertilizerType },
                  ),
                })}
              </li>
            </ul>
            <Button className="add-cart-button">
              {t('productDetail.addCart')}
            </Button>
          </div>
        </div>
      </>
    );
  }

  return <main className="product-detail">{renderContent()}</main>;
}
