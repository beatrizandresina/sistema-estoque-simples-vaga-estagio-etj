import React from 'react';
import './App.css';
import { useState, useEffect } from 'react';
import InclusaoEstoque from "./components/InclusaoEstoque";
import ManutencaoEstoque from './components/ManutencaoEstoque';

function removerAcentos(texto) {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, "");
};

function App() {

  const URL_API = 'https://69874d198bacd1d773ed0719.mockapi.io/produtos';
  
  // estados/useState
  const [produtos, setProdutos] = useState([]); // lista dos produtos que vem do mockAPI, [] == vetor
  const [pesquisa, setpesquisa] = useState(''); // o que o usuário digita na pesquisa, pesquisa começa vazia
  const [modalAberto, setModalAberto] = useState(false); //para abrir o modais, false e true
  const [produtoEditando, setProdutoEditando] = useState(null); //estado para quando os produtos tiverem sendo editados

  // para carregar a página, é acessado os dados do mockAPI
  const buscarProdutos = async () => {
    try {
      const response = await fetch(URL_API);
      if (!response.ok) throw new Error("Erro ao buscar dados");
      const dados = await response.json();
      setProdutos(dados);
    } catch (error) {
      console.error("Falha na requisição:", error);
    }
  };

  useEffect(() => {
    buscarProdutos();
  }, []);

  // para adicionar um novo produto
  const adicionarProduto = async (novoProduto) => {
    try {
      const response = await fetch(URL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoProduto)
      });

      if (response.ok) {
        alert("Produto adicionado com sucesso!");
        setModalAberto(false);
        await buscarProdutos(); // Espera a lista atualizar antes de seguir
      }
    } catch (error) {
      alert("Erro ao salvar produto.");
    }
  };

  // para editar um produto existente
  const editarProduto = async (produtoAtualizado) => {
    try {
      const response = await fetch(`${URL_API}/${produtoAtualizado.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(produtoAtualizado)
      });

      if (response.ok) {
        setProdutoEditando(null);
        await buscarProdutos();
      }
    } catch (error) {
      alert("Erro ao editar.");
    }
  };

  // excluir um produto
  const excluirProduto = async (id) => {
    if (window.confirm("Deseja realmente excluir?")) {
      try {
        const response = await fetch(`${URL_API}/${id}`, 
          { method: 'DELETE' });
        if (response.ok) {
          alert("Excluído!");
          setProdutoEditando(null);
          await buscarProdutos();
        }
      } catch (error) {
        alert("Erro ao excluir.");
      }
    }
  };

  // pesquisa (filtro)
  const produtosFiltrados = produtos.filter(produto => 
    removerAcentos(produto.nome).toLowerCase().includes(removerAcentos(pesquisa).toLowerCase())
  );

  return (
    <div className="container">
      <h1>Controle de Estoque</h1>
      {/* se o modal for true, ele aparece. */}
      {modalAberto && (
        <InclusaoEstoque 
          fechar={() => setModalAberto(false)} 
          salvar={adicionarProduto} 
        />
      )}
      
      <div className="controles">
        {/* barra de pesquisa */}
        <input 
          type = "text" 
          placeholder = "Pesquisar produto por nome..." 
          value = {pesquisa}
          onChange={(e) => setpesquisa(e.target.value)}
        />
        <button className="btn-add" onClick={() => setModalAberto(true)}>
          + Adicionar novo produto
        </button>
      </div>
      <table>
        <thead>{/* nome das colunas*/}
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Quantidade</th>
            <th>Preço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>{/* lista dos produtos, usando a logica que se a pesquisa estiver vazia ele mostrara toda a lista de produtos */}
          {produtosFiltrados.map(produto => (
            <tr key={produto.id}>
              <td>{produto.id}</td>
              <td>{produto.nome}</td>
              <td>{produto.categoria}</td>
              <td>{produto.quantidade}</td>
              <td>R$ {produto.preco}</td>
              <td>
                <button className="btn-edit" onClick={() => setProdutoEditando(produto)}>
                  Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* se produtoEditando for null, o modal permanece fechado. caso contrário, ele aparece */}
      {produtoEditando && (
        <ManutencaoEstoque 
          produto = {produtoEditando}
          fechar = {() => setProdutoEditando(null)}
          salvar = {editarProduto}
          excluir = {excluirProduto}
        />
      )}
    </div>
  );
};

export default App;
