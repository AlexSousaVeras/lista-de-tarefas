import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState(() => {
    const tarefasSalvas = localStorage.getItem("tarefas");
    return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
  });

  const [editando, setEditando] = useState(null);
  const [textoEditando, setTextoEditando] = useState("");

  // Salvar sempre que mudar
  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  // Adicionar tarefa
  const adicionarTarefa = () => {
    if (tarefa.trim() === "") return;
    setTarefas([...tarefas, { texto: tarefa, concluida: false }]);
    setTarefa("");
  };

  // Marcar como concluída
  const alternarConcluida = (index) => {
    const novasTarefas = [...tarefas];
    novasTarefas[index].concluida = !novasTarefas[index].concluida;
    setTarefas(novasTarefas);
  };

  // Excluir tarefa
  const excluirTarefa = (index) => {
    const novasTarefas = tarefas.filter((_, i) => i !== index);
    setTarefas(novasTarefas);
  };

  // Iniciar edição
  const editarTarefa = (index) => {
    setEditando(index);
    setTextoEditando(tarefas[index].texto);
  };

  // Salvar edição
  const salvarEdicao = (index) => {
    const novasTarefas = [...tarefas];
    novasTarefas[index].texto = textoEditando;
    setTarefas(novasTarefas);
    setEditando(null);
    setTextoEditando("");
  };

  return (
    <div className="container">
      <h1>Lista de Tarefas</h1>

      <div className="input-area">
        <input
          type="text"
          value={tarefa}
          onChange={(e) => setTarefa(e.target.value)}
          placeholder="Digite uma tarefa..."
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      {tarefas.length === 0 ? (
        <p className="mensagem">✨ Nenhuma tarefa adicionada ainda!</p>
      ) : (
        <ul className="lista">
          {tarefas.map((item, index) => (
            <li key={index} className={item.concluida ? "concluida" : ""}>
              {editando === index ? (
                <>
                  <input
                    type="text"
                    value={textoEditando}
                    onChange={(e) => setTextoEditando(e.target.value)}
                  />
                  <button onClick={() => salvarEdicao(index)}>💾 Salvar</button>
                </>
              ) : (
                <>
                  <span>{item.texto}</span>
                  <div className="botoes">
                    <button onClick={() => alternarConcluida(index)}>
                      ✅ Concluir
                    </button>
                    <button onClick={() => editarTarefa(index)}>✏️ Editar</button>
                    <button onClick={() => excluirTarefa(index)}>❌ Excluir</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Rodapé */}
      <footer>
        <p> &copy; {new Date().getFullYear()}  <a class="link-portfolio" href="https://alexsousaveras.github.io/alexdevfullstack/" 
        target="blank">Alexssandro</a>
        — Desenvolvedor FullStack</p>
      </footer>
    </div>
  );
}

export default App;
