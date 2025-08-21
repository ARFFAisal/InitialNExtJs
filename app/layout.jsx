import './globals.css';
import Link from 'next/link';
import SessionProviderWrapper from './providers/SessionProviderWrapper';

export const metadata = {
  title: 'NextJS Product App',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProviderWrapper>
          <header>
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/login">Login</Link>
            <Link href="/dashboard/add-product">Add Product</Link>
          </header>

          <main>{children}</main>

          <footer>&copy; 2025 Product App</footer>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
