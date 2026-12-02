# MG Serviços Gerais — Calculadora de Orçamentos

Painel web para montar, salvar e gerar os orçamentos da **MG Serviços Gerais** em PDF, seguindo o layout do modelo institucional da empresa.

O sistema roda 100% no navegador: não precisa de servidor, banco de dados nem login. Os orçamentos ficam salvos no `localStorage` do navegador e podem ser exportados/importados como backup em JSON.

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

## Autenticação básica

A proteção de acesso é feita com **HTTP Basic Auth** na borda da Vercel (`middleware.ts`), sem banco de dados e sem backend tradicional.

1. Defina as variáveis de ambiente na Vercel, em **Settings → Environment Variables** (Production e Preview):
   - `BASIC_AUTH_USER`
   - `BASIC_AUTH_PASSWORD`
2. Faça o redeploy. O navegador exibirá a janela nativa de usuário e senha.
3. Sem essas variáveis o site responde **503** de propósito, para não ficar aberto por engano.

Para testar a proteção no computador:

```bash
copy .env.example .env.local
# edite o usuário e a senha em .env.local
npm run dev
```

O `vite.config.ts` aplica a mesma verificação no servidor de desenvolvimento e no `npm run preview`. O arquivo `.env.local` não é versionado.

> A autenticação básica protege o **acesso à ferramenta**. Como os orçamentos ficam no navegador, ela não protege nem sincroniza os dados entre dispositivos. Para isso, é necessário o backend com banco de dados mencionado acima.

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
4. Em **Settings → Environment Variables**, cadastre `BASIC_AUTH_USER` e `BASIC_AUTH_PASSWORD` (Production e Preview).
5. Clique em **Deploy**. Cada `push` na branch principal gera um novo deploy.

> O `vercel.json` já fixa o framework, o comando de build e a pasta de saída.

### Pela CLI

```bash
npm i -g vercel
vercel login
vercel          # deploy de preview
vercel --prod   # deploy de produção
```

Como o app é uma página única e não usa rotas no servidor, não é necessária configuração extra de rewrite. O `middleware.ts` é detectado automaticamente pela Vercel e aplica a autenticação básica.

## Estrutura do projeto

```
middleware.ts              autenticação básica na borda da Vercel
vite.config.ts             plugins, Tailwind e autenticação no dev/preview
.env.example               modelo das variáveis de autenticação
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
