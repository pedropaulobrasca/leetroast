# Especificação — Code Editor

## Objetivo

Editor de código editável com syntax highlighting em tempo real para a homepage do LeetRoast. O usuário cola/digita código e vê as cores aplicadas automaticamente conforme a linguagem.

## Decisão de Arquitetura

### Abordagem escolhida: Shiki + textarea overlay (ray-so approach)

**Por quê:**
- Shiki já é dependência do projeto (zero bundle adicional para o highlighter)
- Qualidade de highlighting VS Code (TextMate grammars, tema Vesper)
- Leve — a camada de UI é apenas um textarea transparente sobre um `<pre>` com HTML do shiki
- ray.so (Raycast) usa exatamente essa abordagem em produção, validando a viabilidade
- Controle total sobre o UX sem depender de libs externas pesadas

### Alternativas descartadas

| Opção | Motivo da eliminação |
|---|---|
| **Monaco Editor** | ~2.4 MB bundle, totalmente overkill para input simples |
| **CodeMirror 6** | ~75-93 KB gzip, complexidade desnecessária para o caso de uso |
| **react-simple-code-editor** | Viável (~3 KB), mas sem manutenção ativa e não adiciona valor real sobre a implementação manual que já temos |

## Componentes

### `CodeInput` (client component)

Editor editável com syntax highlighting. Composição:

```
┌──────────────────────────────────┐
│ ● ● ●              [lang select] │  ← Header (window dots + language picker)
├────┬─────────────────────────────┤
│ 1  │ function calculateTotal() { │  ← Line numbers (synced scroll)
│ 2  │   const total = 0;          │  ← Shiki highlighted <pre> (visual layer)
│ 3  │   ...                       │  ← Transparent <textarea> (input layer)
└────┴─────────────────────────────┘
```

**Layers (de baixo pra cima):**
1. `<div>` com HTML do shiki (`dangerouslySetInnerHTML`) — visual
2. `<textarea>` transparente com `caret-color` visível — input

**Props:**
- `onChange?: (code: string) => void`
- `defaultLanguage?: string` — linguagem inicial (default: auto-detect)

### Language Selector

Dropdown simples no header do editor ao lado dos window dots. Opções: `auto-detect`, `javascript`, `typescript`, `python`, `sql`, `java`, `go`, `rust`, `html`, `css`, `other`.

Quando em `auto-detect`, a linguagem é detectada automaticamente ao colar/digitar.

## Detecção Automática de Linguagem

### Abordagem: highlight.js `highlightAuto()` com subset restrito

**Por quê:**
- Leve (~28 KB gzip para subset comum)
- Boa accuracy quando restrito a 10-15 linguagens
- Simples de integrar — uma chamada retorna a linguagem detectada

**Limitações conhecidas:**
- Pode confundir linguagens similares (JS/TS, por exemplo)
- Por isso o dropdown manual é essencial como fallback

**Quando detectar:**
- No `onPaste` — detecta a linguagem ao colar código
- Não detectar a cada keystroke (caro e instável com código parcial)
- Debounce de 500ms após parar de digitar como fallback

**Mapeamento highlight.js → shiki:**
Mapear os nomes de linguagem do highlight.js para os language IDs do shiki (são compatíveis na maioria dos casos).

## Performance

- **Highlighter instance**: Criar uma única instância com `createHighlighter()` no module scope e reutilizar
- **Debounce**: Highlight a cada keystroke (shiki é rápido para <200 linhas). Debounce de 150ms para textos maiores
- **Engine**: Usar `shiki/bundle/web` com JavaScript RegExp engine (mais rápido que Oniguruma WASM no browser)
- **Linguagens lazy**: Carregar apenas as linguagens necessárias, não todas de uma vez

## Referência: ray-so

Repositório: https://github.com/raycast/ray-so

Arquivos relevantes:
- `app/(navigation)/(code)/components/Editor.tsx` — textarea overlay implementation
- `app/(navigation)/(code)/components/HighlightedCode.tsx` — shiki rendering
- Usa Jotai para estado, mas a técnica core é a mesma

Diferenças da nossa implementação:
- ray-so é read-only (gera imagens), nosso é editável
- ray-so não tem auto-detect, nós teremos
- ray-so não tem line numbers inline, nós temos

## To-Do

- [ ] Instalar `highlight.js` (apenas core + linguagens comuns para auto-detect)
- [ ] Criar hook `useLanguageDetection(code)` que retorna a linguagem detectada
- [ ] Refatorar `CodeInput` para aceitar language prop e language selector no header
- [ ] Adicionar dropdown de seleção de linguagem no header do editor (ao lado dos dots)
- [ ] Implementar detecção automática no `onPaste` e com debounce
- [ ] Mapear linguagens detectadas pelo highlight.js para language IDs do shiki
- [ ] Testar com snippets de JS, Python, SQL, TypeScript, Java, Go, Rust
- [ ] Atualizar `RoastForm` para expor a linguagem selecionada/detectada
