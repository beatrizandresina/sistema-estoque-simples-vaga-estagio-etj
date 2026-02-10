import React, { useState } from 'react';

// recebe 'fechar' e 'salvar' como propriedades (props)
function InclusaoEstoque({ fechar, salvar }) {
  const [nome, setNome] = useState('');
  const [qtd, setQtd] = useState(0);
  const [categoria, setCategoria] = useState('');
  const [preco, setPreco] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const novoProduto = { nome, quantidade: Number(qtd), categoria, preco: Number(preco) };
    salvar(novoProduto);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Novo Produto</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Nome" onChange={(e) => setNome(e.target.value)} required />
          <input type="number" placeholder="Quantidade" onChange={(e) => setQtd(e.target.value)} required />
          <input type="text" placeholder="Categoria" onChange={(e) => setCategoria(e.target.value)} required />
          <input type="number" step="0.01" placeholder="Preço" onChange={(e) => setPreco(e.target.value)} required />
          
          <div className="botoes-modal">
            <button type="button" onClick={fechar} className="btn-cancel">Cancelar</button>
            <button type="submit" className="btn-save">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InclusaoEstoque;