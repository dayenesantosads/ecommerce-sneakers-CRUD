function Header({ abaAtual, setAbaAtual }) {
    return (
        <header className="topo">
            <h1> Sneakers Store </h1>
            <hr />

            <nav>
                <button
                    className={abaAtual === "inicio" ? "atual" : ""}
                    onClick={() => setAbaAtual("inicio")}
                >
                    Página Inicial
                </button>
                <button
                    className={abaAtual === "produtos" ? "atual" : ""}
                    onClick={() => setAbaAtual("produtos")}
                >
                    Produtos
                </button>
                <button
                    className={abaAtual === "carrinho" ? "atual" : ""}
                    onClick={() => setAbaAtual("carrinho")}
                >
                    Carrinho
                </button>
                <button
                    className={abaAtual === "contato" ? "atual" : ""}
                    onClick={() => setAbaAtual("contato")}
                >
                    Fale Conosco
                </button>
            </nav>

            <hr />
        </header>
    );
}

export default Header;