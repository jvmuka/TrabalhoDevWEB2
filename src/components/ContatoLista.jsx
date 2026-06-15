import { corDoNome, iniciais } from '../utils/avatar'

export default function ContatoLista({ contatos, aoEditar, aoRemover }) {
  if (contatos.length === 0) {
    return (
      <div className="estado">
        <strong>Nenhum contato por aqui</strong>
        Cadastre o primeiro contato no formulário ao lado.
      </div>
    )
  }

  return (
    <div className="fichas">
      {contatos.map((c) => (
        <article className="ficha" key={c.id}>
          <div className="avatar" style={{ background: corDoNome(c.nome) }}>
            {iniciais(c.nome)}
          </div>

          <div className="info">
            <div className="nome">
              {c.nome}
              {c.categoria && <span className="tag">{c.categoria}</span>}
            </div>
            <div className="detalhe">{c.email} · {c.telefone}</div>
          </div>

          <div className="acoes">
            <button className="icone-btn" onClick={() => aoEditar(c)}>Editar</button>
            <button className="icone-btn del" onClick={() => aoRemover(c)}>Excluir</button>
          </div>
        </article>
      ))}
    </div>
  )
}
