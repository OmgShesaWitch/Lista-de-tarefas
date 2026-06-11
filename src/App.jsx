import { useState } from "react";
import styled, { ThemeProvider, createGlobalStyle } from "styled-components";

const temaClaro = {
  background: "#f8f9fa",
  color: "#212529",
  cardBg: "#ffffff",
  border: "#dee2e6",
  buttonBg: "#007bff",
  buttonHover: "#0056b3",
};

const temaEscuro = {
  background: "#121212",
  color: "#e0e0e0",
  cardBg: "#1e1e1e",
  border: "#333",
  buttonBg: "#0d6efd",
  buttonHover: "#0b5ed7",
};

const GlobalStyle = createGlobalStyle`
  body {
    background: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.color};
    transition: background 0.3s, color 0.3s;
    font-family: 'Segoe UI', system-ui, sans-serif;
  }
`;

const Container = styled.div`
  max-width: 480px;
  margin: 48px auto;
  padding: 32px;
  background: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const Titulo = styled.h1`
  font-size: 1.4rem;
  color: ${({ theme }) => theme.color};
`;

const Botao = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: ${({ theme }) => theme.buttonBg};
  color: #fff;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: ${({ theme }) => theme.buttonHover};
  }
`;

const InputRow = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
`;

const Input = styled.input`
  flex: 1;
  padding: 9px 13px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.color};
  font-size: 0.95rem;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.buttonBg};
  }
`;

const FiltrosRow = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
`;

const BotaoFiltro = styled(Botao)`
  flex: 1;
  background: ${({ theme, $ativo }) => ($ativo ? theme.buttonBg : "transparent")};
  color: ${({ theme, $ativo }) => ($ativo ? "#fff" : theme.color)};
  border: 1px solid ${({ theme, $ativo }) => ($ativo ? theme.buttonBg : theme.border)};

  &:hover {
    background: ${({ theme }) => theme.buttonHover};
    color: #fff;
  }
`;

const Lista = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Item = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 11px 14px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  cursor: pointer;
  background: ${({ theme }) => theme.background};
  transition: border-color 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.buttonBg};
  }
`;

const TextoTarefa = styled.span`
  text-decoration: ${({ $concluida }) => ($concluida ? "line-through" : "none")};
  opacity: ${({ $concluida }) => ($concluida ? 0.5 : 1)};
  color: ${({ theme }) => theme.color};
`;

const BotaoRemover = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.color};
  opacity: 0.4;
  cursor: pointer;
  font-size: 0.9rem;
  padding: 2px 6px;
  border-radius: 4px;
  transition: opacity 0.2s, background 0.2s;

  &:hover {
    opacity: 1;
    background: #e5373720;
    color: #e53737;
  }
`;

function App() {
  const [tarefas, setTarefas] = useState([
    { texto: "estudar react", concluida: false },
    { texto: "comer morangos", concluida: false },
  ]);
  const [novaTarefa, setNovaTarefa] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const [modoEscuro, setModoEscuro] = useState(false); // nome diferente dos objetos de tema

  function adicionarTarefas() {
    if (!novaTarefa) return;
    setTarefas([...tarefas, { texto: novaTarefa, concluida: false }]);
    setNovaTarefa("");
  }

  function toggleTarefa(index) {
    setTarefas(
      tarefas.map((tarefa, i) =>
        i === index ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    );
  }

  function removerTarefa(index) {
    setTarefas(tarefas.filter((_, i) => i !== index));
  }

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === "ativas") return !tarefa.concluida;
    if (filtro === "concluidas") return tarefa.concluida;
    return true;
  });

  const temaAtivo = modoEscuro ? temaEscuro : temaClaro;

  return (
    <ThemeProvider theme={temaAtivo}>
      <GlobalStyle />
      <Container>
        <Header>
          <Titulo>Lista de Tarefas</Titulo>
          <Botao onClick={() => setModoEscuro(!modoEscuro)}>
            {modoEscuro ? "Claro" : "Escuro"}
          </Botao>
        </Header>

        <InputRow>
          <Input
            type="text"
            placeholder="Nova tarefa..."
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && adicionarTarefas()}
          />
          <Botao onClick={adicionarTarefas}>Adicionar</Botao>
        </InputRow>

        <FiltrosRow>
          {["todas", "ativas", "concluidas"].map((f) => (
            <BotaoFiltro key={f} $ativo={filtro === f} onClick={() => setFiltro(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </BotaoFiltro>
          ))}
        </FiltrosRow>

        <Lista>
          {tarefasFiltradas.map((tarefa, index) => (
            <Item key={index} onClick={() => toggleTarefa(index)}>
              <TextoTarefa $concluida={tarefa.concluida}>{tarefa.texto}</TextoTarefa>
              <BotaoRemover
                onClick={(e) => {
                  e.stopPropagation();
                  removerTarefa(index);
                }}
              >
                ✕
              </BotaoRemover>
            </Item>
          ))}
        </Lista>
      </Container>
    </ThemeProvider>
  );
}

export default App;