import ProductCard from "./ProductCard";

function ProductList({ products, editarProduto, excluirProduto }) {
    return (
        <div>
            <h2>Todos os Produtos</h2>
            <div className="lista-produtos">
                {products.length === 0 ? (
                    <p>Nenhum produto cadastrado no momento.</p>
                ) : (
                    products.map(produto => (
                        <ProductCard
                            key={produto.id}
                            produto={produto}
                            editarProduto={editarProduto}
                            excluirProduto={excluirProduto}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default ProductList;