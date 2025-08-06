// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero'; // Importe o componente Hero
import CompanySection from './pages/companhia'; // Importe o componente da página Companhia
import News from './pages/novidades';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1500,
      once: true,
    });
  }, []);

  return (
    <BrowserRouter>
      <main className="min-h-screen bg-black text-white">
        {/* gradient image */}
        <img
          className="absolute top-0 right-0 opacity-60 -z-1"
          src="/gradient.png"
          alt="Gradient-img"
        />
        {/* Blur Effect */}
        <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-1 "></div>
        <Header />{' '}
        {/* O cabeçalho fica fora das rotas se for para aparecer em todas as páginas */}
        <Routes>
          {' '}
          {/* As rotas definem qual componente é renderizado para cada URL */}
          {/* Rota para a página inicial: AGORA O HERO SÓ APARECE AQUI */}
          <Route path="/" element={<Hero />} />
          {/* Rota para a página Companhia */}
          <Route path="/companhia" element={<CompanySection />} />
          <Route path="/novidades" element={<News />} />
          {/* Adicione outras rotas aqui conforme necessário */}
        </Routes>
      </main>
    </BrowserRouter>
  );
}
