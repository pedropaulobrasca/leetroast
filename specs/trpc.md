# Especificação — tRPC

## Visão Geral

Camada de API type-safe do LeetRoast usando tRPC v11 + TanStack React Query v5, integrada com Next.js App Router (Server Components + SSR).

O tRPC substitui server actions e API routes manuais, oferecendo:
- Tipagem end-to-end automática (servidor → cliente)
- Validação de input com Zod
- Prefetch de dados em Server Components com hydration no cliente
- Batching automático de requests

## Pacotes

| Pacote | Propósito |
|---|---|
| `@trpc/server` | Definição de routers, procedures e context |
| `@trpc/client` | Cliente HTTP (httpBatchLink) |
| `@trpc/react-query` | Integração React hooks + RSC helpers |
| `@tanstack/react-query` | Cache, deduplicação, estado assíncrono |

## Estrutura de Arquivos

```
src/
├── trpc/
│   ├── init.ts              # initTRPC, context, procedures base
│   ├── routers/
│   │   ├── _app.ts          # appRouter (merge de todos os routers)
│   │   └── submission.ts    # router de submissões
│   ├── server.ts            # caller para Server Components (server-only)
│   ├── client.ts            # provider + hooks para Client Components
│   └── query-client.ts      # factory do QueryClient (shared server/client)
├── app/
│   ├── api/trpc/[...trpc]/
│   │   └── route.ts         # route handler (fetch adapter)
│   └── layout.tsx           # wraps children com TRPCProvider
```

## Inicialização do tRPC

### `src/trpc/init.ts`

- Usar `initTRPC.context<Context>().create()` para inicializar
- Context recebe o `db` (instância do Drizzle) para uso nos procedures
- Exportar `router`, `publicProcedure`, `createCallerFactory` e `createTRPCContext`
- Sem autenticação por enquanto — apenas `publicProcedure`

```ts
type Context = {
  db: typeof db;
};
```

### `src/trpc/query-client.ts`

- Exportar função `makeQueryClient()` que retorna um `QueryClient` configurado
- `defaultOptions.queries.staleTime` de 30 segundos (evitar refetch imediato após hydration)
- `defaultOptions.dehydrate.shouldDehydrateQuery` retorna `true` para queries com status `pending` (necessário para prefetch em SSR)

## Route Handler

### `src/app/api/trpc/[...trpc]/route.ts`

- Usar `fetchRequestHandler` de `@trpc/server/adapters/fetch`
- Endpoint: `/api/trpc`
- Exportar handlers `GET` e `POST`

## Server Components (RSC)

### `src/trpc/server.ts`

- Marcar com `import "server-only"`
- Usar `createHydrationHelpers` de `@trpc/react-query/rsc`
- Criar caller com `createCallerFactory(appRouter)(createTRPCContext)`
- Usar `cache()` do React para estabilizar o `getQueryClient` por request
- Exportar `trpc` (para prefetch) e `HydrateClient` (wrapper de hydration)

### Uso em páginas (Server Components)

```tsx
import { trpc, HydrateClient } from "~/trpc/server";

export default async function Page() {
  void trpc.submission.getById.prefetch({ id });

  return (
    <HydrateClient>
      <ClientComponent />
    </HydrateClient>
  );
}
```

## Client Components

### `src/trpc/client.ts`

- Marcar com `"use client"`
- Criar tRPC client com `createTRPCReact<AppRouter>()`
- Configurar `httpBatchLink` apontando para `/api/trpc`
- URL dinâmica: vazia no browser, `VERCEL_URL` ou `localhost:3000` no server
- Singleton pattern para `QueryClient` no browser
- Exportar `TRPCProvider` que wrapa `trpc.Provider` + `QueryClientProvider`

### Uso em componentes (Client Components)

```tsx
"use client";
import { trpc } from "~/trpc/client";

export function MyComponent() {
  const { data } = trpc.submission.getById.useQuery({ id });
}
```

## Router de Submissões

### `src/trpc/routers/submission.ts`

Procedures que substituem as server actions e queries atuais:

| Procedure | Tipo | Input | Descrição |
|---|---|---|---|
| `submit` | `mutation` | `{ code: string, roastMode: boolean }` | Detecta linguagem, chama IA, salva no DB, retorna ID |
| `getById` | `query` | `{ id: string (uuid) }` | Busca submissão por ID para página de resultados |
| `leaderboard` | `query` | `{ limit?: number, offset?: number }` | Lista submissões ordenadas por score ASC (piores primeiro) |

### Validação com Zod

- Todos os inputs validados com schemas Zod
- `submit`: `code` com `z.string().min(1).max(10000)`, `roastMode` com `z.boolean()`
- `getById`: `id` com `z.string().uuid()`
- `leaderboard`: `limit` com `z.number().min(1).max(50).default(10)`, `offset` com `z.number().min(0).default(0)`

## App Router

### `src/trpc/routers/_app.ts`

- Merge de todos os sub-routers
- Exportar `AppRouter` type para uso no cliente

```ts
export const appRouter = router({
  submission: submissionRouter,
});

export type AppRouter = typeof appRouter;
```

## Layout

### `src/app/layout.tsx`

- Importar `TRPCProvider` de `~/trpc/client`
- Envolver `{children}` com `<TRPCProvider>`

## Variáveis de Ambiente

Nenhuma nova variável necessária — o endpoint é relativo (`/api/trpc`).

Em produção (Vercel), `VERCEL_URL` é usada automaticamente para server-side requests.

## To-Do

- [ ] Instalar `@trpc/server`, `@trpc/client`, `@trpc/react-query`, `@tanstack/react-query`
- [ ] Criar `src/trpc/init.ts` com context e procedures base
- [ ] Criar `src/trpc/query-client.ts` com factory do QueryClient
- [ ] Criar `src/trpc/routers/submission.ts` com procedures
- [ ] Criar `src/trpc/routers/_app.ts` com appRouter
- [ ] Criar `src/app/api/trpc/[...trpc]/route.ts` com fetch adapter
- [ ] Criar `src/trpc/server.ts` com caller e hydration helpers para RSC
- [ ] Criar `src/trpc/client.ts` com provider e hooks para Client Components
- [ ] Envolver layout com `TRPCProvider`
- [ ] Migrar lógica das server actions para procedures do tRPC
- [ ] Atualizar páginas para usar prefetch (Server Components) + hooks (Client Components)
