import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';

export function SiteLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

