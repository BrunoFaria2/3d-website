const novidades = [
  {
    id: 1,
    titulo: 'Novo produto lançado!',
    data: '06 de Agosto de 2025',
    descricao:
      'Apresentamos o AFKMouse Pro, nossa nova linha de mouses gamer com tecnologia sem fio de baixa latência.',
    imagem: '/imagem1.png', // você pode trocar por uma imagem real
  },
  {
    id: 2,
    titulo: 'Atualizamos nosso site!',
    data: '01 de Agosto de 2025',
    descricao:
      'Nosso site passou por melhorias visuais e está mais rápido. Veja o que mudou!',
    imagem: '/imagem2.jng',
  },
];

const News = () => {
  return (
    <section className=" text-gray-900 py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-center">
          Novidades da AFKZERA
        </h2>

        <div className="space-y-12">
          {novidades.map((item) => (
            <div
              key={item.id}
              className="bg-gray-100 p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              {item.imagem && (
                <img
                  src={item.imagem}
                  alt={item.titulo}
                  className="w-full h-64 object-cover rounded-xl mb-4"
                />
              )}
              <p className="text-sm text-gray-500">{item.data}</p>
              <h3 className="text-2xl font-semibold mt-2 mb-3">
                {item.titulo}
              </h3>
              <p className="text-gray-700">{item.descricao}</p>
              <button className="mt-4 inline-block bg-black text-white py-2 px-4 rounded-full hover:bg-gray-800">
                Leia mais
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default News;
