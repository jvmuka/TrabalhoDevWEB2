import { useState, useEffect } from 'react'

const VAZIO = { nome: '', email: '', telefone: '', categoria: 'Amigos' }
const CATEGORIAS = ['Amigos', 'Família', 'Trabalho', 'Outros']

export default function ContatoForm({ aoSalvar, contatoEmEdicao, aoCancelar, salvando }) {
  const [form, setForm] = useState(VAZIO)
  const [erros, setErros] = useState({})

  // Quando entra em modo edição, preenche o formulário
  useEffect(() => {
    setForm(contatoEmEdicao ?? VAZIO)
    setErros({})
  }, [contatoEmEdicao])

  const atualizarCampo = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const validar = () => {
    const e = {}
    if (!form.nome.trim()) e.nome = 'Informe o nome'
    if (!form.email.trim()) e.email = 'Informe o email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido'
    if (!form.telefone.trim()) e.telefone = 'Informe o telefone'
    setErros(e)
    return Object.keys(e).length === 0
  }

  const enviar = () => {
    if (!validar()) return
    aoSalvar(form)
    if (!contatoEmEdicao) setForm(VAZIO)
  }

  const editando = Boolean(contatoEmEdicao)

  return (
    <section className="formulario">
      <h2>{editando ? 'Editar contato' : 'Novo contato'}</h2>
      <p className="dica">
        {editando
          ? 'Altere os campos e salve as mudanças.'
          : 'Preencha os dados e adicione à sua lista.'}
      </p>

      <div className="campo">
        <label htmlFor="nome">Nome</label>
        <input id="nome" name="nome" value={form.nome}
          onChange={atualizarCampo} placeholder="Ex: Maria Andrade" />
        {erros.nome && <div className="erro">{erros.nome}</div>}
      </div>

      <div className="campo">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email}
          onChange={atualizarCampo} placeholder="maria@email.com" />
        {erros.email && <div className="erro">{erros.email}</div>}
      </div>

      <div className="campo">
        <label htmlFor="telefone">Telefone</label>
        <input id="telefone" name="telefone" value={form.telefone}
          onChange={atualizarCampo} placeholder="(42) 99999-0000" />
        {erros.telefone && <div className="erro">{erros.telefone}</div>}
      </div>

      <div className="campo">
        <label htmlFor="categoria">Categoria</label>
        <select id="categoria" name="categoria" value={form.categoria} onChange={atualizarCampo}>
          {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="botoes">
        <button className="btn-primario" onClick={enviar} disabled={salvando}>
          {salvando ? 'Salvando…' : editando ? 'Salvar alterações' : 'Adicionar contato'}
        </button>
        {editando && (
          <button className="btn-secundario" onClick={aoCancelar} disabled={salvando}>
            Cancelar
          </button>
        )}
      </div>
    </section>
  )
}
