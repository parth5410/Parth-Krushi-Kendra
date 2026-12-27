import Header from './Header.jsx';
import Footer from './Footer.jsx';
import MobileDock from './MobileDock.jsx';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-harvest-surface text-harvest-ink">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileDock />
    </div>
  );
}
