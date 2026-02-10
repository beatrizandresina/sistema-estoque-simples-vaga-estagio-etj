import React, { useState } from 'react';

function ManutencaoEstoque({ produto, fechar, salvar, excluir }) {
  // inicia o estado com os dados atuais do produto selecionado
  const [nome, setNome] = useState(produto.nome);
  const [qtd, setQtd] = useState(produto.quantidade);
  const [categoria, setCategoria] = useState(produto.categoria);
  const [preco, setPreco] = useState(produto.preco);

  const enviarEdicao = (e) => {
    e.preventDefault();
    const produtoAtualizado = {
      ...produto, // mantém o ID original
      nome,
      qtd: Number(qtd),
      categoria,
      preco: Number(preco)
    };
    salvar(produtoAtualizado);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Editar Produto</h2>
        <form onSubmit={enviarEdicao}>
          <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome" required />
          <input type="number" value={qtd} onChange={(e) => setQtd(e.target.value)} placeholder="Quantidade" required />
          <input type="text" value={categoria} onChange={(e) => setCategoria(e.target.value)} placeholder="Categoria" required />
          <input type="number" step="0.01" value={preco} onChange={(e) => setPreco(e.target.value)} placeholder="Preço" required />
          
          <div className="botoes-modal">
            <button type="button" className="btn-delete" onClick={() => excluir(produto.id)}>Excluir</button>
            <button type="button" className="btn-cancel" onClick={fechar}>Cancelar</button>
            <button type="submit" className="btn-save">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ManutencaoEstoque;