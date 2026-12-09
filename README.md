# MG Serviços Gerais — Calculadora de Orçamentos

Painel web para montar, salvar e gerar os orçamentos da **MG Serviços Gerais** em PDF, seguindo o layout do modelo institucional da empresa.

O sistema roda no navegador: os cálculos, a prévia e o PDF são gerados no cliente, e os orçamentos ficam salvos no `localStorage` (com backup em JSON). O acesso é protegido por login do Supabase Auth.

## Funcionalidades

- Cadastro do orçamento com cliente, local da obra, data, tipo de serviço e referências técnicas.
- Serviços organizados por etapas, com vários itens por etapa.
- Valores de mão de obra, materiais (inclusos, por conta do cliente, à parte ou não se aplica) e total calculado automaticamente.
- Condições de pagamento, itens não inclusos, prazo de execução, observações gerais e validade.
- Modelos prontos para Elétrica, Hidráulica, Pintura, Reforma/Alvenaria e Serviços Gerais.
- Calculadora de serviços por metro quadrado (porcelanato, conjunto, reboco, remoção de reboco/contrapiso, pintura, massa corrida, forra de drywall, laje, baldrame/alvenaria, textura) com preço base e ajuste regional por cidade.
- Salvamento automático da calculadora (localStorage e Supabase) e integração “Aplicar no orçamento”.
- Geração de orçamento com IA via OpenRouter a partir de um prompt (retorna o JSON nos moldes do sistema; você revisa antes de aplicar).
- Pré-visualização em tempo real, fiel ao PDF final.
- Geração de PDF A4 vetorial no navegador (download direto), com logo, rodapé e quebra de páginas automática.
- Impressão da prévia direto do navegador.
- Lista lateral com busca, status (rascunho, enviado, aprovado, recusado), duplicação e exclusão.
- Salvamento automático, atalho `Ctrl+S` / `Cmd+S` e backup/restauração em JSON.
- Interface responsiva (desktop e celular), em português do Brasil.
- Landing page institucional com apresentação dos serviços, diferenciais, galeria de obras, passo a passo do atendimento e contato.

## Como usar

1. Abra o painel. Na primeira vez, um orçamento de exemplo é criado automaticamente.
2. Preencha os dados do cliente e da obra.
3. Use **Modelos** para começar de um serviço pronto ou monte as etapas manualmente.
4. Ajuste valores, pagamento, exclusões, prazo e observações.
5. Acompanhe a prévia ao lado (no celular, use a aba **Prévia do orçamento**).
6. Clique em **Baixar PDF** para gerar o arquivo final ou em **Imprimir** para imprimir a prévia.
7. Em **Dados da empresa**, edite nome, responsável, telefone, e-mail e slogan, além de exportar/restaurar o backup.

> Os dados ficam apenas neste navegador. Limpar os dados do site ou trocar de navegador/dispositivo apaga os orçamentos. Exporte o backup com frequência.

## Calculadora de serviços e geração com IA

### Calculadora de serviços

Acesse pelo menu **Mais ações → Calculadora de serviços**. O modal permite informar a cidade/ região, os metros quadrados por serviço e a opção de cotação com altura (contra piso) ou material por conta da empresa. O cálculo considera preço base por m² + ajuste regional (SP, RJ, BH, DF, Salvador, Curitiba) e a margem de serviço.

A calculadora salva automaticamente no `localStorage` (`mg-servicos.calculadora.v1`) e no Supabase (`public.calculadora_servicos`). Com **Aplicar no orçamento**, o valor calculado é transferido para o orçamento ativo, criando as etapas derivadas dos serviços com m² informados.

### Geração com IA

Acesse pelo menu **Mais ações → Gerar orçamento com IA**. Escreva um prompt descrevendo o orçamento (cliente, serviço, etapas, valores, materiais, prazo) e o assistente gera um orçamento no formato interno do sistema. Quando há um orçamento ativo aberto, o contexto dele (cliente, etapas, valores, prazo) é enviado ao modelo para gerar com o mesmo estilo e as mesmas informações já cadastradas. Revise o resultado e clique em **Aplicar no orçamento** para atualizar o orçamento ativo.

A integração usa a OpenRouter (`OPENROUTER_API_KEY` e `OPENROUTER_MODEL`, padrão `google/gemini-4-hydrogen` — modelo gratuito com bom suporte a PT-BR). No Vercel, configure as mesmas variáveis em **Settings → Environment Variables**.

## Persistência e backend

O app **não precisa de backend** para funcionar: todo o cálculo, a prévia e a geração do PDF acontecem no navegador, e os orçamentos são gravados no `localStorage`.

Isso significa que:

- Os orçamentos **persistem** ao recarregar a página, fechar o navegador e reiniciar o computador, desde que os dados do site não sejam apagados.
- Eles **não são sincronizados** entre navegadores, celular e computador.
- Limpar o histórico/dados do site, usar janela anônima ou trocar de dispositivo faz com que a lista apareça vazia.
- O backup JSON em **Dados da empresa** é a forma de levar os orçamentos para outro dispositivo.

Para ter os orçamentos disponíveis em qualquer dispositivo e com login real, é necessário um backend com banco de dados (por exemplo, Supabase ou Vercel Postgres). O código atual foi organizado para permitir essa evolução.

## Autenticação (Supabase Auth)

O login é feito pelo **Supabase Auth** (`supabase.auth.signInWithPassword` / `signUp`), com sessão persistida no navegador e renovação automática do token.

- Tela de login/cadastro: `src/components/LoginPage.tsx`.
- Verificação da sessão e logout: `src/App.tsx` (`getSession`, `onAuthStateChange`, `signOut`).
- Cliente: `src/lib/supabase.ts`.

Configuração opcional (há valores padrão embutidos no código):

1. Em **Settings → Environment Variables** da Vercel (Production e Preview), cadastre:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
2. Faça o redeploy.

Para testar no computador, copie `.env.example` para `.env.local` e preencha as variáveis. O `.env.local` não é versionado.

> A versão anterior usava **HTTP Basic Auth** (janela nativa do navegador) via `middleware.ts` na Vercel. Isso foi removido: o único login agora é o do Supabase. Se o navegador ainda pedir a senha antiga, apague as variáveis `BASIC_AUTH_USER` / `BASIC_AUTH_PASSWORD` no painel da Vercel e faça um novo deploy.

## Galeria da landing page

As fotos ficam em `public/galeria/` com os nomes `obra-01.jpg` … `obra-06.jpg` (veja o `LEIA-ME.txt` da pasta). Os títulos, categorias e cidades de cada obra ficam em `src/lib/gallery.ts` — para incluir mais fotos, basta adicionar itens nesse arquivo. Enquanto o arquivo da foto não existir, o card mostra um marcador "Foto em breve" no lugar, sem quebrar a página.

## Desenvolvimento

Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # checagem de tipos + build de produção em dist/
npm run preview  # serve o build localmente
npm run lint     # oxlint
```

## Deploy na Vercel

### Pelo painel (recomendado)

1. Envie o projeto para um repositório no GitHub/GitLab/Bitbucket.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório.
3. A Vercel detecta o Vite automaticamente. Confirme:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Em **Settings → Environment Variables**, cadastre `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` (Production e Preview).
5. Clique em **Deploy**. Cada `push` na branch principal gera um novo deploy.

> O `vercel.json` já fixa o framework, o comando de build e a pasta de saída.

### Pela CLI

```bash
npm i -g vercel
vercel login
vercel          # deploy de preview
vercel --prod   # deploy de produção
```

Como o app é uma página única e não usa rotas no servidor, não é necessária configuração extra de rewrite.

## Estrutura do projeto

```
vite.config.ts             plugins e Tailwind
.env.example               modelo das variáveis (Supabase e OpenRouter)
src/
  App.tsx                  estado global, autosave, navegação e ações
  components/
    Sidebar.tsx            lista e busca de orçamentos
    TopBar.tsx             status, salvar, PDF, imprimir, duplicar e excluir
    QuoteEditor.tsx        formulário completo do orçamento
    PreviewPanel.tsx       prévia A4 com escala automática e ampliação
    Paper.tsx              documento HTML fiel ao PDF
    SettingsModal.tsx      dados da empresa e backup
    TemplatesModal.tsx     modelos prontos de serviço
  pdf/QuotePdf.tsx         documento @react-pdf/renderer (PDF vetorial A4)
  lib/
    defaults.ts            empresa padrão, textos e criação/numeração
    templates.ts           modelos de serviço
    format.ts              moeda, totais, listas e utilitários
    storage.ts             localStorage e backup JSON
    status.ts              metadados dos status
  index.css                tema Tailwind v4, UI e estilos de impressão
```

## Observações técnicas

- Stack: Vite + React 19 + TypeScript + Tailwind CSS v4 + lucide-react + `@react-pdf/renderer`.
- O PDF é montado no navegador e baixado diretamente, sem backend.
- A numeração segue o padrão `ORC-AAAA-NNN`.
- O layout do PDF usa A4 para impressão; o DOCX original é mantido apenas como referência visual.
- A fonte do documento é Helvetica/Arial (embutida no PDF) para garantir acentuação correta.
