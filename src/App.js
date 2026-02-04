import React from 'react';
import './App.css';
import { Routes, Route } from "react-router-dom";
import menuSuperior from "./components/menuSuperior";
import listaEstoque from "./components/listaEstoque";
import inclusaoEstoque from "./components/inclusaoEstoque";
import manutencaoEstoque from "./components/manutencaoEstoque";


function App() {
  return (
    <div className="App">
      <menuSuperior/>
        <Routes>
          <Route path="/" element={<listaEstoque />} />
          <Route path="incl" element={<inclusaoEstoque />} />
          <Route path="manut" element={<manutencaoEstoque />} />
        </Routes>
    </div>
  );
};

export default App;