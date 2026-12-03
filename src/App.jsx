
import { useState } from "react";
import "./App.css";

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [nomeTarefa, setNomeTarefa] = useState("");
  const [erro, setErro] = useState("");

  function adicionarTarefa() {
    if (nomeTarefa.trim() === "") {
      setErro("Digite uma tarefa antes de adicionar.");
      return;
    }

    const novaTarefa = {
      id: Date.now(),
      nome: nomeTarefa,
      concluida: false,
    };

    setTarefas([...tarefas, novaTarefa]);
    setNomeTarefa("");
    setErro("");
  }

  function concluirTarefa(id) {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa
      )
    );
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  }

  const concluidas = tarefas.filter(
    (tarefa) => tarefa.concluida
  ).length;

  const progresso = tarefas.length
    ? (concluidas / tarefas.length) * 100
    : 0;

  return (
    <div className="mova">
      <header className="cabecalho">
        <h1>MOVA</h1>
        <p>Organize suas tarefas e avance no seu dia.</p>
      </header>

      <main className="container">
        <section className="painel">
          <h2>Minha rotina</h2>
          <p>Pequenos passos fazem a diferença.</p>

          <div className="progresso-info">
            <span>Progresso do dia</span>
            <span>{concluidas} de {tarefas.length}</span>
          </div>

          <div className="barra">
            <div
              className="barra-preenchida"
              style={{ width: `${progresso}%` }}
            />
          </div>

          <div className="adicionar">
            <input
              type="text"
              placeholder="Digite uma tarefa..."
              value={nomeTarefa}
              onChange={(e) => setNomeTarefa(e.target.value)}
            />

            <button onClick={adicionarTarefa}>
              Adicionar
            </button>
          </div>

          {erro && <p className="erro">{erro}</p>}

          <div className="lista">
            {tarefas.length === 0 ? (
              <p>Nenhuma tarefa adicionada ainda.</p>
            ) : (
              tarefas.map((tarefa) => (
                <div className="tarefa" key={tarefa.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={tarefa.concluida}
                      onChange={() => concluirTarefa(tarefa.id)}
                    />
                    <span className={tarefa.concluida ? "concluida" : ""}>
                      {tarefa.nome}
                    </span>
                  </label>

                  <button onClick={() => removerTarefa(tarefa.id)}>
                    Excluir
                  </button>
                </div>
              ))
            )}
          </div>

          <footer>
            {concluidas} tarefa(s) concluída(s) — {Math.round(progresso)}%
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
