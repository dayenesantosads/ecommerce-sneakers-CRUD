function ProductForm({
    showForm,
    editingId,
    name,
    setName,
    price,
    setPrice,
    image,
    setImage,
    description,
    setDescription,
    salvarProduto,
    cancelar
}) {

    if (!showForm) {
        return null;
    }

    return (
        <div className="modal">
            <div className="modal-content">
                <h3>
                    {editingId ? "Editar Produto" : "Novo Produto"}
                </h3>

                <input
                    type="text"
                    placeholder="Nome do Produto"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Preço"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Caminho ou URL da Imagem"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                />

                <textarea
                    placeholder="Descrição"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
                    <button onClick={salvarProduto} style={{ background: "black", color: "white", border: "none", padding: "10px 20px", borderRadius: "5px", cursor: "pointer" }}>
                        Salvar
                    </button>
                    <button onClick={cancelar} style={{ background: "#ccc", color: "black", border: "none", padding: "10px 20px", borderRadius: "5px", cursor: "pointer" }}>
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductForm;