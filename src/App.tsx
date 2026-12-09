import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './router/routes';

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
