import ProductCard from "./ProductCard";

function Home({ products, editarProduto, excluirProduto }) {
    return (
        <main>
            <section>
                <h2> Os destaques do momento </h2>
                <div className="lista-produtos">
                    {products.length === 0 ? (
                        <p>Nenhum produto cadastrado para exibição.</p>
                    ) : (
                        products.slice(0, 2).map(produto => (
                            <ProductCard
                                key={produto.id}
                                produto={produto}
                                editarProduto={editarProduto}
                                excluirProduto={excluirProduto}
                            />
                        ))
                    )}
                </div>
            </section>

            <section>
                <div className="noticia">
                    <h2>Notícia</h2>
                    <h3>Mercado de sneakers cresce e conquista novos consumidores no Brasil</h3>
                    <p>
                        O mercado de sneakers tem apresentado um crescimento significativo nos últimos anos,
                        impulsionado pela cultura urbana e pelo aumento da procura por conforto e estilo no dia a dia.
                        Marcas tradicionais e novos lançamentos têm atraído não apenas atletas, mas também o público
                        jovem e amantes da moda.
                    </p>
                    <p>
                        Modelos exclusivos e colaborações com artists e designers vêm se tornando cada vez mais comuns,
                        transformando os tênis em verdadeiros itens de coleção. Além disso, o comércio online tem facilitado
                        o acesso a lançamentos e ampliado o alcance das marcas.
                    </p>
                    <p>
                        Especialistas apontam que a tendência é que o setor continue crescendo, trazendo inovações em design,
                        tecnologia e sustentabilidade para os próximos anos.
                    </p>
                </div>
            </section>
        </main>
    );
}

export default Home;