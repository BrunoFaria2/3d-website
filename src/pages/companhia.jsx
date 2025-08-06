import React from 'react';

const Company = () => {
  return (
    <section id="companhia" className="bg-black text-white py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-center">
          Sobre Nossa Empresa
        </h2>

        {/* Missão e Visão */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-4 bg-gray-900">
            Missão & Visão
          </h3>
          <p className="text-lg text-gray-300">
            Nossa missão é facilitar a comunicação entre desenvolvedores e seus
            usuários, oferecendo uma plataforma de envio de e-mails confiável,
            escalável e fácil de integrar.
          </p>
          <p className="text-lg text-gray-300 mt-2">
            Visamos ser a ferramenta de referência para envio de e-mails em
            ambientes técnicos e automatizados.
          </p>
        </div>

        {/* Quem está por trás */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-4">Quem está por trás</h3>
          <ul className="grid md:grid-cols-3 gap-6">
            <li className="bg-gray-900 p-6 rounded-xl shadow-md">
              <h4 className="font-bold">Bruno Faria</h4>
              <p className="text-gray-400 text-sm">Fundador e Dev Full Stack</p>
              <p className="text-gray-400 mt-2">
                Responsável pela arquitetura, frontend, backend e automações.
              </p>
            </li>
            <li className="bg-gray-900 p-6 rounded-xl shadow-md">
              <h4 className="font-bold">Stack Tecnológica</h4>
              <p className="text-gray-400 mt-2">
                Next.js, Node.js, Tailwind, Redis, PostgreSQL, Docker, AWS SES,
                etc.
              </p>
            </li>
            <li className="bg-gray-900 p-6 rounded-xl shadow-md">
              <h4 className="font-bold">Aberto à comunidade</h4>
              <p className="text-gray-400 mt-2">
                Aceitamos contribuições, feedbacks e ideias via GitHub ou
                Discord.
              </p>
            </li>
          </ul>
        </div>

        {/* Depoimentos */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-4">
            O que os devs estão dizendo
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <blockquote className="bg-gray-900 p-6 rounded-xl">
              <p className="text-gray-300 italic">
                "A integração foi tão rápida que parecia mágica. Me livrei de
                dores de cabeça com SMTP em minutos."
              </p>
              <footer className="mt-4 text-sm text-gray-500">
                — João Silva, Dev Backend
              </footer>
            </blockquote>
            <blockquote className="bg-gray-900 p-6 rounded-xl">
              <p className="text-gray-300 italic">
                "A dashboard é limpa, direta e me mostra o que importa.
                Recomendo pra qualquer stack."
              </p>
              <footer className="mt-4 text-sm text-gray-500">
                — Camila Costa, Tech Lead
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Parcerias */}
        <div>
          <h3 className="text-2xl font-semibold mb-4">Parcerias & Clientes</h3>
          <div className="flex flex-wrap items-center gap-6">
            <img
              src="/logos/startup1.svg"
              alt="Startup 1"
              className="h-10 grayscale opacity-70"
            />
            <img
              src="/logos/startup2.svg"
              alt="Startup 2"
              className="h-10 grayscale opacity-70"
            />
            <img
              src="/logos/startup3.svg"
              alt="Startup 3"
              className="h-10 grayscale opacity-70"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Company;
