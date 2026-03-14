# Especificação — Drizzle ORM

## Visão Geral

Camada de banco de dados do LeetRoast usando Drizzle ORM + PostgreSQL via Docker Compose.

O app tem dois módulos:
1. **Roast (foco atual)** — Submissões anônimas de código para análise cômica. A análise (issues, sugestões de fix) é gerada on-the-fly e não é persistida.
2. **LeetCode Practice (futuro)** — Usuários logados praticam desafios estilo LeetCode. Requer autenticação e tabelas adicionais (users, challenges, attempts, etc). Não implementar agora, mas o schema deve ser pensado para acomodar essa expansão.

## Enums

### `verdict`

Veredito baseado no score atribuído à submissão.

| Valor | Faixa de Score |
|---|---|
| `needs_serious_help` | 0 – 2 |
| `bad` | 2.1 – 4 |
| `mediocre` | 4.1 – 6 |
| `decent` | 6.1 – 8 |
| `good` | 8.1 – 10 |

### `language`

Linguagens de programação suportadas.

`javascript`, `typescript`, `python`, `sql`, `java`, `html`, `css`, `go`, `rust`, `other`

## Tabelas

### `submissions`

Armazena cada submissão de código e seu resultado de roast.

| Coluna | Tipo | Restrições | Descrição |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | ID único da submissão |
| `code` | `text` | NOT NULL | Código submetido |
| `language` | enum `language` | NOT NULL | Linguagem detectada ou selecionada |
| `line_count` | `integer` | NOT NULL | Quantidade de linhas |
| `score` | `real` | NOT NULL | Score do roast (0–10, 1 casa decimal) |
| `verdict` | enum `verdict` | NOT NULL | Derivado do score |
| `roast_quote` | `text` | NOT NULL | Frase sarcástica do roast |
| `roast_mode` | `boolean` | NOT NULL, default `false` | Se o modo máximo de sarcasmo estava ativo |
| `created_at` | `timestamp` | NOT NULL, default `now()` | Data/hora da submissão |

### Índices

- `idx_submissions_score` em `score ASC` — ordenação do leaderboard (piores primeiro)
- `idx_submissions_created_at` em `created_at DESC` — submissões recentes

### `users` (futuro — não implementar agora)

Tabela para quando o módulo de LeetCode Practice for adicionado. Submissões de roast poderão opcionalmente ser vinculadas a um usuário.

| Coluna | Tipo | Restrições | Descrição |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | ID do usuário |
| `email` | `text` | UNIQUE, NOT NULL | Email do usuário |
| `name` | `text` | NOT NULL | Nome de exibição |
| `created_at` | `timestamp` | NOT NULL, default `now()` | Data de criação |

> A tabela `submissions` já prevê uma futura coluna `user_id` (FK nullable para `users`).

## Não Persistido (gerado on-the-fly)

Retornados pela API de análise mas NÃO armazenados no banco:

- **Issues** — Array de `{ type: "critical" | "warning" | "good", title, description }`
- **Suggested Fix** — Array de linhas de diff `{ type: "context" | "removed" | "added", code }`

## Docker Compose

Container PostgreSQL 17 com volume persistente.

```yaml
services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_DB: leetroast
      POSTGRES_USER: leetroast
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

## Variáveis de Ambiente

```
DATABASE_URL=postgresql://leetroast:${POSTGRES_PASSWORD}@localhost:5432/leetroast
```

## To-Do

- [ ] Adicionar `docker-compose.yml` na raiz do projeto
- [ ] Adicionar `.env.example` com `DATABASE_URL` e `POSTGRES_PASSWORD`
- [ ] Instalar `drizzle-orm`, `drizzle-kit` e driver `pg`
- [ ] Criar schema em `src/db/schema.ts` com enums e tabelas
- [ ] Criar client do DB em `src/db/index.ts`
- [ ] Criar `drizzle.config.ts` na raiz do projeto
- [ ] Rodar `drizzle-kit generate` para criar migração inicial
- [ ] Rodar `drizzle-kit migrate` para aplicar migração
- [ ] Adicionar scripts npm: `db:generate`, `db:migrate`, `db:studio`
- [ ] Criar server action ou API route para submissão de código
- [ ] Criar funções de query para leaderboard (paginado, ordenado por score ASC)
- [ ] Conectar página de resultados para buscar submissão por ID no DB
- [ ] Conectar página de leaderboard para buscar top submissões do DB
