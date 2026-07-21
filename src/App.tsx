import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Collection from './pages/Collection';
import Estimation from './pages/Estimation';
import PhilosophyPage from './pages/PhilosophyPage';
import PropertyDetails from './pages/PropertyDetails';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <div className="noise-overlay"></div>
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Collection />} />
            <Route path="/catalog/:id" element={<PropertyDetails />} />
            <Route path="/estimator" element={<Estimation />} />
            <Route path="/philosophy" element={<PhilosophyPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
