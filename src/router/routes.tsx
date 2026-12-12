import { Navigate, Route, Routes } from 'react-router-dom';
import { ProductDetailPage } from '../pages/ProductDetail/ProductDetail';
import { ProductsListPage } from '../pages/ProductsList/ProductsList';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ProductsListPage />} />
      <Route path="/products/:id" element={<ProductDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
