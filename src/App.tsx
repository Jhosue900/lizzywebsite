import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Team from './pages/Team';
import About from './pages/About';
import FiveYearPlan from './pages/FiveYearPlan';
import BusinessPlan from './pages/BusinessPlan';
import Media from './pages/Media';
import Sponsor from './pages/Sponsor';
import Wishlist from './pages/wishlist';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'team':
        return <Team />;
      case 'about':
        return <About />;
      case 'plan':
        return <FiveYearPlan />;
      case 'business':
        return <BusinessPlan />;
      case 'media':
        return <Media />;
      case 'sponsor':
        return <Sponsor />;
      case 'wishlist':
        return <Wishlist />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
