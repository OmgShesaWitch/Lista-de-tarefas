import { useState } from "react";

function App() {
  const [tarefas, setTarefas] = useState(["estudar react", "comer morangos"]);
  const [novaTarefa, setNovaTarefa] = useState("");
  return (
    <div>
      <h1>Lista de Tarefas</h1>

      <input
       type="text"
       value={novaTarefa}
       onChange={(event) => setNovaTarefa(event.target.value)}
       ></input>
      <ul>
        {tarefas.map((tarefa) => (
          <li>{tarefa}</li>
        ))}
      </ul>

    </div>
  );
}

export default App;