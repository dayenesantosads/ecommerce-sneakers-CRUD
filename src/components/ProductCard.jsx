function ProductCard({ produto, editarProduto, excluirProduto }) {
    return (
        <div className="produto">
            <img
                src={produto.imagem}
                alt={produto.nome}
            />

            <h3> {produto.nome} </h3>

            <p className="descricao">
                {produto.descricao}
            </p>

            <p style={{ fontWeight: "bold" }}>
                R$ {Number(produto.preco).toFixed(2)}
            </p>

            <button
                className="btn-editar"
                onClick={() => editarProduto(produto)}
            >
                Editar
            </button>

            <button
                className="btn-excluir"
                onClick={() => excluirProduto(produto.id)}
            >
                Excluir
            </button>
        </div>
    );
}

export default ProductCard;