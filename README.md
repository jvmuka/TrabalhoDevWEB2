# Agenda de Contatos — React + API REST

Aplicação **ReactJS** para **cadastro e listagem de contatos**, consumindo uma **API REST**. A API é fornecida por um **mock local (json-server)**, conforme permitido no enunciado do trabalho.

## Tecnologias

- **React 19** + **Vite** (frontend)
- **Axios** (cliente HTTP)
- **json-server** (API REST mock)
- **concurrently** (sobe API + frontend com um comando só)

## Funcionalidades

- Listagem de contatos consumindo `GET /contatos`
- Cadastro de novo contato (`POST /contatos`)
- Edição de contato existente (`PUT /contatos/:id`)
- Exclusão de contato (`DELETE /contatos/:id`)
- Busca/filtro por nome, email ou categoria (no frontend)
- Validação de formulário (nome, email e telefone obrigatórios; formato de email)
- Avatar com iniciais e cor gerada a partir do nome
- Estados de carregamento, erro e lista vazia

## Como executar

### Pré-requisitos
- Node.js 18+ e npm

### Passos
```bash
# 1. Instalar dependências
npm install

# 2. Subir API + frontend juntos (recomendado)
npm start
```

- Frontend: `http://localhost:5173`
- API REST: `http://localhost:3001`

> O Vite redireciona as chamadas de `/api/*` para o json-server (`http://localhost:3001`) atraves de um proxy configurado em `vite.config.js`, evitando problemas de CORS.

### Rodar separadamente (opcional)
```bash
npm run api    # so a API (porta 3001)
npm run dev    # so o frontend (porta 5173)
```

---

## Descrição da API REST

Base URL: `http://localhost:3001`
(No frontend, acessada via proxy em `/api`)

Recurso unico: **contatos**

| Metodo | Endpoint          | Descricao                       | Corpo (body)        |
|--------|-------------------|---------------------------------|---------------------|
| GET    | `/contatos`       | Lista todos os contatos         | —                   |
| GET    | `/contatos/:id`   | Busca um contato pelo id        | —                   |
| POST   | `/contatos`       | Cadastra um novo contato        | objeto contato      |
| PUT    | `/contatos/:id`   | Atualiza um contato existente   | objeto contato      |
| DELETE | `/contatos/:id`   | Remove um contato               | —                   |

### Modelo do recurso `contato`
```json
{
  "id": "1",
  "nome": "Ana Beatriz Lima",
  "email": "ana.lima@email.com",
  "telefone": "(42) 99812-3344",
  "categoria": "Trabalho"
}
```

Campo `categoria` aceita: `Amigos`, `Familia`, `Trabalho`, `Outros`.
O `id` e gerado automaticamente pelo json-server no POST.

### Exemplos com cURL
```bash
# Listar
curl http://localhost:3001/contatos

# Criar
curl -X POST http://localhost:3001/contatos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Joao Pedro","email":"joao@email.com","telefone":"(42) 99999-0000","categoria":"Amigos"}'

# Atualizar
curl -X PUT http://localhost:3001/contatos/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Joao P. Borsato","email":"joao@email.com","telefone":"(42) 99999-0000","categoria":"Amigos"}'

# Remover
curl -X DELETE http://localhost:3001/contatos/1
```

---

## Estrutura do projeto

```
cadastro-contatos/
├── db.json                      # "banco de dados" do json-server (API REST)
├── vite.config.js               # config do Vite + proxy /api -> :3001
├── package.json                 # scripts: dev, api, start, build
└── src/
    ├── main.jsx                 # ponto de entrada do React
    ├── App.jsx                  # componente raiz (estado e orquestracao)
    ├── index.css                # estilos da aplicacao
    ├── services/
    │   └── contatoService.js    # chamadas a API REST (axios)
    ├── components/
    │   ├── ContatoForm.jsx      # formulario de cadastro/edicao
    │   └── ContatoLista.jsx     # listagem em fichas
    └── utils/
        └── avatar.js            # cor e iniciais do avatar
```

---

## Autores
Trabalho desenvolvido para a disciplina de **Desenvolvimento Web** — Engenharia de Computacao, UEPG.
