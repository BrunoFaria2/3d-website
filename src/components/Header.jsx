import React from 'react';
import 'boxicons/css/boxicons.min.css';

const Header = () => {
  const togglemobileMenu = () => {
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.remove('hidden');
    } else {
      mobileMenu.classList.add('hidden');
    }
  };

  return (
    <header className="relative flex items-center py-4 px-4 lg:px-20">
      {/* Logo */}
      <h1
        data-aos="fade-down"
        data-aos-easing="linear"
        data-aos-duration="1500"
        className="text-3xl md:text-4xl lg:text-5xl font-light z-50"
      >
        AFKZERA
      </h1>

      {/* Menu centralizado */}
      <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-12 z-40">
        <a
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1000"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
          href="/companhia"
        >
          Companhia
        </a>
        <a
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1500"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
          href="/novidades"
        >
          Novidades
        </a>
        <a
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="2000"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
          href="#"
        >
          Recursos
        </a>
        <a
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="2500"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
          href="#"
        >
          Documentos
        </a>
      </nav>

      {/* Botão à direita */}
      <button className="hidden md:block ml-auto bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-medium transition-all duration-500 hover:bg-white cursor-pointer z-50">
        Cadastre-se
      </button>

      {/* Botão mobile */}
      <button
        onClick={togglemobileMenu}
        className="md:hidden text-3xl p-2 ml-auto z-50"
      >
        <i className="bx bx-menu"></i>
      </button>

      {/* Menu mobile */}
      <div
        id="mobileMenu"
        className="hidden fixed top-16 bottom-0 right-0 left-0 p-5 md:hidden z-50 bg-black bg-opacity-70 backdrop-blur"
      >
        <nav className="flex flex-col gap-6 items-center">
          <a
            className="text-base tracking-wider transition-colors hover:text-gray-300"
            href="#"
          >
            Companhia
          </a>
          <a
            className="text-base tracking-wider transition-colors hover:text-gray-300"
            href="#"
          >
            Novidades
          </a>
          <a
            className="text-base tracking-wider transition-colors hover:text-gray-300"
            href="#"
          >
            Recursos
          </a>
          <a
            className="text-base tracking-wider transition-colors hover:text-gray-300"
            href="#"
          >
            Documentos
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
