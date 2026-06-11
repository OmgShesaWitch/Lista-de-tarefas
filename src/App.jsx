import { useState } from "react";

function App() {
  const [tarefas, setTarefas] = useState([{texto : "estudar react", concluida : false}, {texto: "comer morangos", concluida : false}]);
  const [novaTarefa, setNovaTarefa] = useState("");
  const [filtro, setFiltro] = useState("todas");
  function adicionarTarefas() {
    if (!novaTarefa) {
      return;
    }
    setTarefas([
    ...tarefas,
    {
    texto : novaTarefa,
    concluida : false}
  ]);
    setNovaTarefa("");
  }

  function toggleTarefa(index) {
    const novasTarefas = tarefas.map((tarefa, i) => {
      if (i === index) {
        return {
          ...tarefa,
          concluida: !tarefa.concluida
        };
      }
      return tarefa;
    });
    setTarefas(novasTarefas);
  }

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === "ativas") return !tarefa.concluida;
    if (filtro === "concluidas") return tarefa.concluida;
    return true
  })
   
  function removerTarefa(index) {
    const novasTarefas = tarefas.filter((_, i) => i !== index);
    setTarefas(novasTarefas);
  }

  return (
    <div>
      <h1>Lista de Tarefas</h1>

      <input
       type="text"
       value={novaTarefa}
       onChange={(event) => setNovaTarefa(event.target.value)}
       ></input>
       <button onClick={adicionarTarefas}>
        Adicionar
       </button>
       <button onClick={() => setFiltro("todas")}>Todas</button>
       <button onClick={() => setFiltro("ativas")}>Ativas</button>
       <button onClick={() => setFiltro("concluidas")}>concluidas</button>
      <ul>
        {tarefasFiltradas.map((tarefa, index) => (
          <li
          key={index}
          onClick={() => toggleTarefa(index)}
          style={{textDecoration: tarefa.concluida ? 
            "line-through" : "none",
            cursor : "pointer"
          }}>
            {tarefa.texto}
            <button onClick={(e) => {
              e.stopPropagation();
              removerTarefa(index)}}> X  </button>
            </li>
        ))}
      </ul>

    </div>
  );
}

export default App;