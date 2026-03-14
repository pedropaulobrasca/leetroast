# LeetRoast — Documentação Técnica

> Plataforma de code review humorístico onde desenvolvedores colam trechos de código
> e recebem análises brutalmente honestas e sarcásticas. O sistema atribui um "Shame Score"
> (0–10), gera críticas detalhadas com badges de severidade, sugere correções em formato diff
> e mantém um leaderboard público dos piores códigos. Stack: Next.js 16 + PostgreSQL 17 + Drizzle ORM.

---

## 1. User Stories

### Módulo: Submissão de Código (Core)

| #  | Story |
|----|-------|
| US-01 | Como desenvolvedor, quero colar meu código em um editor com syntax highlighting para ver exatamente o que estou submetendo. |
| US-02 | Como desenvolvedor, quero selecionar a linguagem do meu código para que a análise seja contextualizada. |
| US-03 | Como desenvolvedor, quero ativar o "Roast Mode" para receber feedback com sarcasmo máximo. |
| US-04 | Como desenvolvedor, quero submeter meu código e receber um Shame Score de 0 a 10 para saber quão ruim ele é. |

### Módulo: Resultados

| #  | Story |
|----|-------|
| US-05 | Como desenvolvedor, quero ver uma análise detalhada do meu código com issues categorizadas (critical, warning, good) para entender o que melhorar. |
| US-06 | Como desenvolvedor, quero ver sugestões de correção em formato diff para aplicar as melhorias facilmente. |
| US-07 | Como desenvolvedor, quero receber uma frase de roast memorável para compartilhar com amigos. |
| US-08 | Como desenvolvedor, quero que uma OG image seja gerada automaticamente para que o preview fique estiloso ao compartilhar nas redes sociais. |

### Módulo: Leaderboard

| #  | Story |
|----|-------|
| US-09 | Como visitante, quero ver o leaderboard dos piores códigos submetidos para me divertir com o código alheio. |
| US-10 | Como visitante, quero ver o score, linguagem e trecho de código de cada entrada do leaderboard para contexto. |
| US-11 | Como visitante, quero que o leaderboard seja paginado para navegar por muitas submissões. |

### Módulo: Navegação e UX

| #  | Story |
|----|-------|
| US-12 | Como usuário, quero uma navbar com links para Home, Results e Leaderboard para navegar facilmente. |
| US-13 | Como usuário, quero que a interface tenha estética de terminal/hacker para combinar com o tema de código. |
| US-14 | Como usuário mobile, quero que o layout seja responsivo para usar no celular. |

### Módulo: Futuro — LeetCode Practice (planejado)

| #  | Story |
|----|-------|
| US-15 | Como desenvolvedor, quero me autenticar para salvar meu histórico de submissões. |
| US-16 | Como desenvolvedor autenticado, quero resolver desafios de código para praticar. |

---

## 2. C4 Model — Nível Context

```mermaid
C4Context
    title LeetRoast — Diagrama de Contexto

    Person(dev, "Desenvolvedor", "Cola código e recebe roasts")
    Person(visitor, "Visitante", "Navega o leaderboard")

    System(leetroast, "LeetRoast", "Plataforma de code review humorístico com Shame Score")

    System_Ext(ai_service, "AI Analysis Service", "Gera roasts, issues e sugestões de correção via LLM")
    System_Ext(social, "Redes Sociais", "Consome OG images para previews de links")

    Rel(dev, leetroast, "Submete código, recebe análise")
    Rel(visitor, leetroast, "Navega leaderboard")
    Rel(leetroast, ai_service, "Envia código, recebe análise estruturada")
    Rel(social, leetroast, "Requisita OG image via URL")
```

### Decisões técnicas

- O serviço de AI é tratado como sistema externo pois pode ser substituído (OpenAI, Anthropic, local) sem afetar a arquitetura interna.
- Não há autenticação no módulo Roast — submissões são anônimas por design para reduzir fricção.
- OG images são geradas on-the-fly pelo Next.js Edge Runtime, eliminando a necessidade de um serviço separado de geração de imagens.

---

## 3. C4 Model — Nível Container

```mermaid
C4Container
    title LeetRoast — Diagrama de Containers

    Person(user, "Usuário")

    Container_Boundary(leetroast, "LeetRoast System") {
        Container(web, "Next.js App", "Next.js 16, React 19, TypeScript", "SSR/CSR, App Router, Turbopack")
        Container(api, "API Routes / Server Actions", "Next.js Route Handlers", "Processa submissões, consulta dados")
        Container(og, "OG Image Generator", "Next.js ImageResponse, Edge Runtime", "Gera imagens 1200x630 para social sharing")
        ContainerDb(db, "PostgreSQL 17", "Drizzle ORM", "Armazena submissões, scores e análises")
    }

    System_Ext(ai, "AI Service", "LLM para análise de código")

    Rel(user, web, "HTTPS")
    Rel(web, api, "Server Actions / fetch")
    Rel(api, db, "SQL via Drizzle ORM")
    Rel(api, ai, "HTTPS API call")
    Rel(web, og, "Rota interna /opengraph-image")
```

### Decisões técnicas

- Next.js unifica frontend e backend em um único deploy, simplificando infraestrutura.
- Server Actions são preferidos sobre API Routes para mutações (submissão de código) por eliminarem boilerplate de fetch.
- Drizzle ORM foi escolhido por ser type-safe, leve e ter migrations declarativas — alinhado com a filosofia de simplicidade do projeto.
- O OG Image Generator roda no Edge Runtime para baixa latência global.

---

## 4. ERD (Entity Relationship Diagram)

```mermaid
erDiagram
    SUBMISSIONS {
        uuid id PK "gen_random_uuid()"
        text code "NOT NULL"
        language language "NOT NULL — enum"
        integer line_count "NOT NULL"
        real score "NOT NULL — 0.0 a 10.0"
        verdict verdict "NOT NULL — enum derivado do score"
        text roast_quote "NOT NULL"
        boolean roast_mode "NOT NULL, default false"
        timestamp created_at "NOT NULL, default now()"
    }

    USERS {
        uuid id PK "gen_random_uuid() — futuro"
        text email "UNIQUE, NOT NULL"
        text name "NOT NULL"
        timestamp created_at "NOT NULL, default now()"
    }

    USERS ||--o{ SUBMISSIONS : "submete (futuro)"
```

**Enums:**

| Enum | Valores |
|------|---------|
| `language` | `javascript`, `typescript`, `python`, `sql`, `java`, `html`, `css`, `go`, `rust`, `other` |
| `verdict` | `needs_serious_help` (0–2), `bad` (2.1–4), `mediocre` (4.1–6), `decent` (6.1–8), `good` (8.1–10) |

**Índices:**
- `idx_submissions_score` em `score ASC` — otimiza queries do leaderboard
- `idx_submissions_created_at` em `created_at DESC` — otimiza listagem recente

### Decisões técnicas

- A tabela `users` é planejada mas não implementada no MVP. O campo `user_id` em `submissions` será nullable para manter compatibilidade com submissões anônimas.
- `verdict` é um enum derivado do `score` e persistido para evitar recálculo e permitir queries diretas por categoria.
- `line_count` é pré-calculado na inserção para evitar recontagem no leaderboard.

---

## 5. API Contract (Principais Endpoints)

### POST `/api/submissions` — Submeter código para roast

**Request Body:**
```json
{
  "code": "function foo() { return bar }",
  "language": "javascript",
  "roastMode": false
}
```

**Validações:**
- `code`: string, obrigatório, 1–10.000 caracteres
- `language`: enum `language`, obrigatório
- `roastMode`: boolean, opcional (default: `false`)

**Response 201:**
```json
{
  "id": "a1b2c3d4-...",
  "score": 3.2,
  "verdict": "bad",
  "roastQuote": "I've seen better code written by a cat walking on a keyboard.",
  "issues": [
    {
      "type": "critical",
      "title": "No error handling",
      "description": "This function will throw on undefined bar"
    },
    {
      "type": "warning",
      "title": "Implicit return type",
      "description": "Consider explicit return types for clarity"
    },
    {
      "type": "good",
      "title": "Concise function",
      "description": "At least it's short"
    }
  ],
  "suggestedFixes": [
    { "type": "removed", "content": "function foo() { return bar }" },
    { "type": "added", "content": "function foo(): string | undefined {" },
    { "type": "added", "content": "  return bar ?? undefined;" },
    { "type": "added", "content": "}" }
  ]
}
```

**Erros:**
| Status | Descrição |
|--------|-----------|
| 400 | Validação falhou (código vazio, linguagem inválida) |
| 429 | Rate limit excedido |
| 500 | Falha no serviço de AI ou banco de dados |

---

### GET `/api/submissions/:id` — Buscar resultado de uma submissão

**Response 200:**
```json
{
  "id": "a1b2c3d4-...",
  "code": "function foo() { return bar }",
  "language": "javascript",
  "lineCount": 1,
  "score": 3.2,
  "verdict": "bad",
  "roastQuote": "...",
  "roastMode": false,
  "createdAt": "2026-03-13T10:00:00Z"
}
```

**Erros:**
| Status | Descrição |
|--------|-----------|
| 404 | Submissão não encontrada |

---

### GET `/api/leaderboard` — Listar leaderboard

**Query params:**
- `page` (integer, default: 1)
- `limit` (integer, default: 20, max: 50)

**Response 200:**
```json
{
  "entries": [
    {
      "id": "...",
      "code": "// first 3 lines...",
      "language": "python",
      "score": 0.5,
      "verdict": "needs_serious_help",
      "roastMode": true,
      "createdAt": "2026-03-12T..."
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 142
  }
}
```

**Erros:**
| Status | Descrição |
|--------|-----------|
| 400 | Parâmetros de paginação inválidos |

---

### Decisões técnicas

- O endpoint de submissão retorna a análise completa na response (não é async) para simplificar o fluxo — o usuário aguarda o resultado.
- O leaderboard trunca o código para as 3 primeiras linhas para reduzir payload.
- Rate limiting será implementado por IP para prevenir abuso sem exigir autenticação.

---

## 6. Sequence Diagram — Fluxo de Submissão de Código

Este é o fluxo mais complexo: o usuário submete código, o sistema chama o serviço de AI, persiste o resultado e redireciona para a página de resultados.

```mermaid
sequenceDiagram
    actor User
    participant Browser as Next.js Client
    participant Server as Next.js Server Action
    participant AI as AI Analysis Service
    participant DB as PostgreSQL

    User->>Browser: Cola código + seleciona linguagem + toggle roast mode
    User->>Browser: Clica "Roast My Code"

    Browser->>Server: invokeServerAction(submitCode, {code, language, roastMode})

    Server->>Server: Validar input (tamanho, linguagem, sanitização)

    alt Validação falha
        Server-->>Browser: Return {error: "Invalid input"}
        Browser-->>User: Exibir mensagem de erro
    end

    Server->>AI: POST /analyze {code, language, roastMode}
    Note over AI: LLM analisa o código e gera:<br/>- Shame Score (0-10)<br/>- Verdict<br/>- Roast Quote<br/>- Issues (critical/warning/good)<br/>- Suggested Fixes (diff)

    alt AI Service falha
        AI-->>Server: 500 Internal Error
        Server-->>Browser: Return {error: "Analysis failed"}
        Browser-->>User: Exibir fallback de erro
    end

    AI-->>Server: 200 {score, verdict, roastQuote, issues, suggestedFixes}

    Server->>Server: Calcular lineCount e derivar verdict do score
    Server->>DB: INSERT INTO submissions (code, language, score, verdict, roast_quote, roast_mode, line_count)
    DB-->>Server: Return {id}

    Server-->>Browser: redirect(`/results?id=${id}`)

    Browser->>Server: GET /results?id=...
    Server->>DB: SELECT * FROM submissions WHERE id = ?
    DB-->>Server: Return submission row

    Server-->>Browser: Renderizar página de resultados (SSR)
    Note over Browser: Exibe: ScoreRing, Verdict,<br/>RoastQuote, CodeBlock,<br/>AnalysisCards, DiffBlock

    Browser-->>User: Página de resultados completa

    Note over Browser: Meta tags incluem:<br/>og:image → /results/opengraph-image?id=...
```

### Decisões técnicas

- Server Actions (não API Routes) são usados para a submissão para aproveitar o redirect nativo e progressive enhancement.
- A análise é síncrona (o usuário aguarda) porque o tempo de resposta da LLM (~2-5s) é aceitável para a UX esperada (expectativa de "processamento").
- O verdict é derivado do score no servidor para garantir consistência — o frontend nunca calcula essa lógica.
- A OG image é lazy-generated: só é renderizada quando uma rede social requisita o URL, não no momento da submissão.
