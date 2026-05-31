import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";

function App() {
    const [abaAtual, setAbaAtual] = useState("inicio");
    const [showForm, setShowForm] = useState(false);
    const [products, setProducts] = useState([]);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [description, setDescription] = useState("");

    const [editingId, setEditingId] = useState(null);

    // Carrega do LocalStorage ao montar o componente
    useEffect(() => {
        const produtosSalvos = localStorage.getItem("produtos");
        if (produtosSalvos) {
            setProducts(JSON.parse(produtosSalvos));
        } else {
            // Carga inicial padrão baseada nos seus dados originais caso esteja vazio
            const cargaInicial = [
                {
                    id: 1,
                    nome: "Tênis QIX Chorão Pro Model Allan Mesquita Preto Natural",
                    preco: "439.90",
                    imagem: "imagens/qix-chorao.jpg",
                    descricao: "Inspirado no skate e na cultura urbana, o modelo Chorão Pro Model oferece conforto, resistência e um visual autêntico para o dia a dia."
                },
                {
                    id: 2,
                    nome: "ADIDAS FORUM LOW CL PRIDE x RICH MNISI",
                    preco: "549.90",
                    imagem: "imagens/adidas-forum-low.jpg",
                    descricao: "Modelo moderno com design exclusivo e conforto ideal para o dia a dia."
                }
            ];
            setProducts(cargaInicial);
        }
    }, []);

    // Atualiza o LocalStorage sempre que a lista de produtos mudar
    useEffect(() => {
        if (products.length > 0) {
            localStorage.setItem("produtos", JSON.stringify(products));
        }
    }, [products]);

    function salvarProduto() {
        if (!name || !price || !description) {
            alert("Preencha todos os campos.");
            return;
        }

        if (editingId) {
            const produtosAtualizados = products.map(produto => {
                if (produto.id === editingId) {
                    return {
                        ...produto,
                        nome: name,
                        preco: price,
                        imagem: image,
                        descricao: description
                    };
                }
                return produto;
            });
            setProducts(produtosAtualizados);
        } else {
            const novoProduto = {
                id: Date.now(),
                nome: name,
                preco: price,
                imagem: image || "imagens/placeholder.jpg",
                descricao: description
            };
            setProducts([...products, novoProduto]);
        }

        limparFormulario();
    }

    function excluirProduto(id) {
        const confirmar = window.confirm("Deseja realmente excluir esse produto?");
        if (!confirmar) return;

        const novaLista = products.filter(produto => produto.id !== id);
        setProducts(novaLista);
    }

    function editarProduto(produto) {
        setName(produto.nome);
        setPrice(produto.preco);
        setImage(produto.imagem);
        setDescription(produto.descricao);
        setEditingId(produto.id);
        setShowForm(true);
    }

    function limparFormulario() {
        setName("");
        setPrice("");
        setImage("");
        setDescription("");
        setEditingId(null);
        setShowForm(false);
    }

    function cancelar() {
        limparFormulario();
    }

    return (
        <>
            <Header abaAtual={abaAtual} setAbaAtual={setAbaAtual} />

            <section>
                <h2>Painel Administrativo</h2>
                <button className="btn-novo" onClick={() => setShowForm(true)}>
                    + Cadastrar Novo Produto
                </button>

                {/* Renderização Condicional Completa das Páginas do Projeto Inicial */}
                {abaAtual === "inicio" && (
                    <Home
                        products={products}
                        editarProduto={editarProduto}
                        excluirProduto={excluirProduto}
                    />
                )}

                {abaAtual === "produtos" && (
                    <ProductList
                        products={products}
                        editarProduto={editarProduto}
                        excluirProduto={excluirProduto}
                    />
                )}

                {abaAtual === "carrinho" && (
                    <section className="pagina-carrinho">
                        <h2>Seu Carrinho</h2>
                        <div className="lista-produtos">
                            <div className="p">
                                <div className="produto">
                                    <img src="imagens/Carrinho.jpg" alt="Tênis Selecionado" />
                                    <h3>Tênis Selecionado(s)</h3>
                                    <p className="preco">R$ 2.000,00</p>
                                </div>
                            </div>
                        </div>
                        <h3 className="total">Total: R$ 2.000,00</h3>
                        <button className="btn-novo" onClick={() => alert("Compra finalizada!")}>
                            Finalizar Compra
                        </button>
                    </section>
                )}

                {abaAtual === "contato" && (
                    <section>
                        <h2>Fale Conosco</h2>
                        <div className="formulario-box">
                            <form onSubmit={(e) => { e.preventDefault(); alert("Mensagem enviada com sucesso!"); }}>
                                <label>Nome:</label><br />
                                <input type="text" placeholder="Digite seu nome" /><br /><br />

                                <label>Email:</label><br />
                                <input type="email" placeholder="Digite seu email" /><br /><br />

                                <label>Mensagem:</label><br />
                                <textarea rows="5" placeholder="Digite sua mensagem"></textarea><br /><br />

                                <button type="submit">Enviar</button>
                            </form>
                        </div>
                    </section>
                )}

                <ProductForm
                    showForm={showForm}
                    editingId={editingId}
                    name={name}
                    setName={setName}
                    price={price}
                    setPrice={setPrice}
                    image={image}
                    setImage={setImage}
                    description={description}
                    setDescription={setDescription}
                    salvarProduto={salvarProduto}
                    cancelar={cancelar}
                />
            </section>

            <Footer />
        </>
    );
}

export default App;