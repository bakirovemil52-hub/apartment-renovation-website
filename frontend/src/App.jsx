import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Repairs from './pages/Repairs';
import CalculatorPage from './pages/Calculator';
import Portfolio from './pages/Portfolio';
import Contacts from './pages/Contacts';
import './assets/styles/main.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content" style={{ marginTop: 'var(--header-height)' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/repairs" element={<Repairs />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contacts" element={<Contacts />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
