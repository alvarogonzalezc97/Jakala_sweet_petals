import { BrowserRouter } from 'react-router-dom';
import { Header } from './components/Header/Header';
import { AppRoutes } from './router/routes';

export function App() {
  return (
    <BrowserRouter>
      <Header />
      <AppRoutes />
    </BrowserRouter>
  );
}
