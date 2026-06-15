import { useState, useEffect, useMemo } from 'react'
import { contatoService } from './services/contatoService'
import ContatoForm from './components/ContatoForm'
import ContatoLista from './components/ContatoLista'

export default function App() {
  const [contatos, setContatos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [salvando, setSalvando] = useState(false)
  const [emEdicao, setEmEdicao] = useState(null)
  const [busca, setBusca] = useState('')
  const [aviso, setAviso] = useState(null)

  // Carrega a lista ao abrir a aplicação (GET /api/contatos)
  useEffect(() => { carregar() }, [])

  async function carregar() {
    try {
      setCarregando(true)
      setErro(null)
      const dados = await contatoService.listar()
      setContatos(dados)
    } catch {
      setErro('Não foi possível carregar os contatos. A API está rodando na porta 3001?')
    } finally {
      setCarregando(false)
    }
  }

  function mostrarAviso(texto, tipo = 'ok') {
    setAviso({ texto, tipo })
    setTimeout(() => setAviso(null), 2800)
  }

  async function salvar(form) {
    try {
      setSalvando(true)
      if (emEdicao) {
        const atualizado = await contatoService.atualizar(emEdicao.id, form)
        setContatos((lista) => lista.map((c) => (c.id === emEdicao.id ? atualizado : c)))
        setEmEdicao(null)
        mostrarAviso('Contato atualizado com sucesso.')
      } else {
        const criado = await contatoService.criar(form)
        setContatos((lista) => [...lista, criado])
        mostrarAviso('Contato adicionado com sucesso.')
      }
    } catch {
      mostrarAviso('Erro ao salvar o contato. Tente novamente.', 'bad')
    } finally {
      setSalvando(false)
    }
  }

  async function remover(contato) {
    if (!window.confirm(`Excluir ${contato.nome} da lista?`)) return
    try {
      await contatoService.remover(contato.id)
      setContatos((lista) => lista.filter((c) => c.id !== contato.id))
      if (emEdicao?.id === contato.id) setEmEdicao(null)
      mostrarAviso('Contato removido.')
    } catch {
      mostrarAviso('Erro ao remover o contato.', 'bad')
    }
  }

  // Filtro de busca por nome, email ou categoria
  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return contatos
    return contatos.filter((c) =>
      [c.nome, c.email, c.categoria].some((v) => v?.toLowerCase().includes(termo))
    )
  }, [contatos, busca])

  return (
    <div className="app">
      <header className="cabecalho">
        <div>
          <h1 className="titulo">Agenda de Contatos</h1>
          <p className="subtitulo">Cadastro e listagem consumindo uma API REST</p>
        </div>
        <div className="contador">
          {contatos.length}
          <span>contatos</span>
        </div>
      </header>

      <div className="conteudo">
        <ContatoForm
          aoSalvar={salvar}
          contatoEmEdicao={emEdicao}
          aoCancelar={() => setEmEdicao(null)}
          salvando={salvando}
        />

        <main>
          {aviso && <div className={`aviso ${aviso.tipo}`}>{aviso.texto}</div>}

          <div className="lista-cabecalho">
            <h2>Lista de contatos</h2>
            <input
              className="busca"
              placeholder="Buscar…"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

          {carregando ? (
            <div className="estado"><strong>Carregando…</strong>Buscando os contatos na API.</div>
          ) : erro ? (
            <div className="estado erro"><strong>Falha na conexão</strong>{erro}</div>
          ) : (
            <ContatoLista contatos={filtrados} aoEditar={setEmEdicao} aoRemover={remover} />
          )}
        </main>
      </div>

      <footer className="rodape">
        React + Vite consumindo API REST (json-server) · Trabalho de Desenvolvimento Web
      </footer>
    </div>
  )
}
