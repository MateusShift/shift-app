# SHIFT

Frontend do SHIFT com suporte a Supabase, backend local JSON e modo local.

O app usa esta prioridade:

1. Supabase, quando `config.js` tiver URL e `anonKey`.
2. Backend local JSON, quando rodar com `npm start`.
3. Modo local, quando abrir o `index.html` direto.

## Rodar com Supabase

1. Crie um projeto no Supabase.
2. Abra o SQL Editor do Supabase.
3. Rode:

```text
supabase/schema.sql
```

Se voce ja aplicou a versao anterior do schema e agora quer autenticacao real por usuario, rode tambem:

```text
supabase/auth-migration.sql
```

4. Preencha `config.js` com sua URL e chave publica:

```js
window.SHIFT_SUPABASE = {
  url: "https://SEU_PROJECT_REF.supabase.co",
  anonKey: "SUA_SUPABASE_ANON_KEY",
};
```

5. Abra o app por um servidor local:

```bash
npm start
```

Depois acesse:

```text
http://localhost:4173
```

Se estiver tudo certo, o topo do app mostra `Supabase ativo`.

Para o fluxo com login real:

- habilite Email/Password em `Authentication > Providers`
- rode `supabase/auth-migration.sql`
- crie uma conta pelo proprio app
- o app cria um workspace inicial separado por usuario autenticado

Importante:

- `schema.sql` e a base do banco
- `auth-migration.sql` fecha as policies abertas, adiciona `user_id` e troca o isolamento para `auth.uid()`
- depois dessa migracao, os dados ficam separados por usuario autenticado

## Rodar com backend local

```bash
npm start
```

Depois abra:

```text
http://localhost:4173
```

O backend nao usa dependencias externas. Ele roda com Node.js puro e salva os dados em:

```text
backend/data/db.json
```

## Principais rotas

- `GET /api/health`
- `GET /api/state`
- `PUT /api/state`
- `GET /api/projects`
- `POST /api/projects`
- `PATCH /api/projects/:id`
- `GET /api/clients`
- `POST /api/clients`
- `GET /api/tasks`
- `PATCH /api/tasks/:id`
- `GET /api/transactions`
- `POST /api/transactions`
- `GET /api/receipts`
- `POST /api/receipts`
- `GET /api/receipts/:id`

Se o frontend for aberto diretamente pelo `index.html`, ele continua funcionando em modo local, mas sem persistencia no backend.

## Deploy na Vercel

O projeto ja esta preparado para deploy estatico na Vercel com:

```text
vercel.json
```

Esse arquivo faz a Vercel:

- publicar somente os arquivos do frontend em `dist`
- nao expor `backend/` nem `supabase/`
- nao tentar subir o backend local em Node

### Passo a passo

1. Suba esta pasta para um repositorio no GitHub.
2. Na Vercel, clique em `Add New > Project`.
3. Importe o repositorio.
4. Faca o deploy.

Depois do primeiro deploy, copie a URL gerada, por exemplo:

```text
https://shift-app.vercel.app
```

### Ajustes no Supabase apos o deploy

No painel do Supabase:

1. Abra `Authentication > URL Configuration`
2. Em `Site URL`, coloque a URL publicada:

```text
https://SEU-PROJETO.vercel.app
```

3. Em `Redirect URLs`, adicione:

```text
https://SEU-PROJETO.vercel.app/**
```

Se for usar dominio proprio, troque depois para:

```text
https://app.seudominio.com
https://app.seudominio.com/**
```

Para previews da Vercel com auth, voce tambem pode adicionar:

```text
https://*-SEU-SLUG.vercel.app/**
```

### Producao

- use apenas `publishable key` ou `anon key` no frontend
- nunca use `service_role` no cliente
- configure SMTP proprio no Supabase para confirmacao de e-mail e recuperacao de senha
