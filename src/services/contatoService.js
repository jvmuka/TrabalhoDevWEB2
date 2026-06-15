import axios from 'axios'

// Cliente HTTP apontando para /api (redirecionado ao json-server pelo proxy do Vite)
const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

const RECURSO = '/contatos'

export const contatoService = {
  // GET /api/contatos  -> lista todos os contatos
  listar: async () => {
    const { data } = await api.get(RECURSO)
    return data
  },

  // POST /api/contatos -> cadastra um novo contato
  criar: async (contato) => {
    const { data } = await api.post(RECURSO, contato)
    return data
  },

  // PUT /api/contatos/:id -> atualiza um contato existente
  atualizar: async (id, contato) => {
    const { data } = await api.put(`${RECURSO}/${id}`, contato)
    return data
  },

  // DELETE /api/contatos/:id -> remove um contato
  remover: async (id) => {
    await api.delete(`${RECURSO}/${id}`)
  },
}

export default api
