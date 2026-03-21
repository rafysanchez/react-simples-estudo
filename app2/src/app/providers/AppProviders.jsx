import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from '../../features/cart/CartContext';

export function AppProviders({ children }) {
  return (
    <BrowserRouter>
      <CartProvider>{children}</CartProvider>
    </BrowserRouter>
  );
}
