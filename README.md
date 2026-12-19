# Liberstack/blog

Arquivo digital sobre programação, projetos JavaScript, Python, ferramentas e produtos digitais.

SPA 100% estática: JavaScript puro, módulos ES, artigos em Markdown. Sem backend, banco de dados ou etapa de build.

---

## Sumário

- [Stack](#stack)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Módulos](#módulos)
- [Fluxo](#fluxo)
- [Rodando localmente](#rodando-localmente)
- [Configuração (`config.js`)](#configuração-configjs)
- [Publicando um artigo](#publicando-um-artigo)
- [Tema claro/escuro](#tema-claroescuro)
- [Deploy](#deploy)
- [Limitações](#limitações)

---

## Stack

- HTML, CSS e JavaScript (módulos ES)
- [marked](https://github.com/markedjs/marked) para converter Markdown
- Roteamento por hash (`#/slug`)
- Conteúdo em arquivos `.md` + índice `content.json`

---

## Estrutura de pastas

```text
blog/
├── index.html
├── anchor.png
├── README.md
├── .gitignore
└── src/
    ├── config.js            # ignorado pelo git
    ├── content/             # artigos em Markdown
    │   ├── article-01.md
    │   └── ...
    ├── data/
    │   └── content.json     # índice (slug, title, file, tags)
    ├── scripts/
    │   ├── main.js          # dados + ligação router/ui
    │   ├── ui.js            # templates, páginas e DOM
    │   ├── router.js        # roteador por hash
    │   ├── theme.js         # tema claro/escuro
    │   └── marked.min.js    # Markdown (global)
    └── styles/
        ├── style.css
        └── theme.css
```

Os caminhos usados no código são relativos ao `index.html`. Mantenha-o na mesma pasta que contém `src/`.

---

## Módulos

| Arquivo      | Responsabilidade                                              |
| ------------ | ------------------------------------------------------------- |
| `router.js`  | Observa o hash e chama o handler da rota                      |
| `main.js`    | Busca o índice e os `.md`; liga `router.js` a `ui.js`         |
| `ui.js`      | Navbar, footer, tags, home (lista + busca), artigo e 404      |
| `config.js`  | Marca (título, descrição) e rodapé (sobre, contato)           |
| `theme.js`   | Aplica e alterna o tema; injeta o botão na navbar             |

`ui.js` não faz fetch e não conhece o router. `main.js` não monta HTML.

### Ordem de carregamento (`index.html`)

```html
<script src="src/scripts/theme.js"></script>        <!-- no <head>, clássico -->
...
<script src="src/scripts/marked.min.js"></script>   <!-- cria o global `marked` -->
<script type="module" src="src/scripts/main.js"></script>
```

`marked.min.js` precisa vir antes do módulo, pois `ui.js` usa `marked.parse()`.

---

## Fluxo

```text
URL (#/slug)
   │
   ▼
router.js ── hash vazio ──► main.js: home()    ──► getContentList() ──► ui.renderHome(list)
   │
   └─ slug ───────────────► main.js: article() ──► getArticle(slug)
                                                    ├─ content.json → entry
                                                    └─ content/<file>.md → markdown
                                                  ──► ui.renderArticle() | ui.renderNotFound()
```

Busca da home: filtra em memória por **título** e **tags**.
Tags do artigo: inseridas logo após o primeiro `</h1>`. Todo `.md` deve começar com `# Título`.

---

## Rodando localmente

Módulos ES e `fetch` não funcionam via `file://`. Use um servidor HTTP:

```bash
python -m http.server 8000
```

ou

```bash
npx serve .
```

ou a extensão **Live Server** do VS Code.

---

## Configuração (`config.js`)

`src/config.js` está no `.gitignore` e **não vem no clone**. Crie o arquivo manualmente:

```js
export const CONFIG = {
  brand: {
    title: "Liberstack/blog",
    subtitle: "github.com/liberstack/blog",
    description: "Arquivo digital sobre Programação, projetos JavaScript, Python, ferramentas e produtos digitais.",
  },

  footer: {
    about: "Texto da coluna Sobre.",

    // Única coluna de links do rodapé ("Contato").
    contact: [
      { label: "E-mail", url: "mailto:voce@exemplo.com" },
      { label: "Telegram", url: "https://t.me/usuario" },
      { label: "GitHub", url: "https://github.com/usuario" },
    ],
  },
};
```

| Campo                  | Uso                                                              |
| ---------------------- | ---------------------------------------------------------------- |
| `brand.title`          | Navbar e `<h1>` da home                                          |
| `brand.description`    | Texto abaixo do título na home                                   |
| `footer.about`         | Coluna "Sobre"                                                   |
| `footer.contact`       | Coluna "Contato": lista de `{ label, url }`                      |

Links `http(s)` abrem em nova aba; `mailto:` abre normalmente. Para adicionar ou remover um contato, edite apenas a lista.

Se o arquivo já foi commitado antes:

```bash
git rm --cached src/config.js
git commit -m "untrack config.js"
```

O histórico antigo continua com o conteúdo.

---

## Publicando um artigo

**1. Crie o Markdown** em `src/content/article-07.md`, começando com título de nível 1:

```markdown
# Meu Novo Artigo

Introdução...
```

**2. Registre em `src/data/content.json`:**

```json
{
  "slug": "meu-novo-artigo",
  "title": "Meu Novo Artigo",
  "file": "article-07.md",
  "tags": ["javascript", "tutorial"]
}
```

| Campo   | Função                                                      |
| ------- | ----------------------------------------------------------- |
| `slug`  | Identificador na URL (`#/meu-novo-artigo`). Único, sem espaços |
| `title` | Título na lista da home e na busca                          |
| `file`  | Nome do arquivo em `src/content/`                           |
| `tags`  | Chips exibidos e usados na busca                            |

A ordem dos objetos no JSON é a ordem de exibição na home.

**3. Recarregue** e abra `#/meu-novo-artigo`.

### Problemas comuns

| Sintoma                          | Causa provável                                              |
| -------------------------------- | ----------------------------------------------------------- |
| 404 "Artigo não encontrado"      | `slug` diferente da URL ou JSON inválido                    |
| Página em branco                 | `.md` inexistente (`file` incorreto) ou `config.js` ausente |
| Tags fora do lugar               | Artigo não começa com `# Título`                            |
| Nada carrega                     | Aberto via `file://`; use servidor local                    |
| Erro de import no console        | `src/config.js` não existe (ignorado pelo git)              |

---

## Tema claro/escuro

- `theme.js` (script clássico) lê `localStorage` (chave `devlore-theme`); sem valor salvo, segue `prefers-color-scheme`.
- Define `data-theme` no `<html>`; o `theme.css` sobrescreve as cores quando `dark`.
- O botão é injetado na navbar e reinjetado a cada re-render do `#app` via `MutationObserver`.
- Transições só são habilitadas após o primeiro paint (classe `theme-ready`).

---

## Deploy

Qualquer hospedagem estática serve. No GitHub Pages:

1. Settings > Pages
2. Source: branch principal, pasta `/` (root)

Como a rota fica depois do `#`, não há configuração de redirecionamento.

> `src/config.js` não é versionado, então **não é publicado** pelo Pages. Sem ele, o `import` falha (404) e o site fica em branco. Para publicar, o arquivo precisa existir no que for servido (por exemplo, gerado no deploy ou enviado manualmente).

---

## Limitações

- URLs com `#`: SEO limitado (conteúdo carregado dinamicamente é mal indexado).
- `marked.parse()` + `innerHTML` sem sanitização. Seguro apenas com um único autor; para conteúdo de terceiros, sanitizar (ex.: DOMPurify).
- Valores de `CONFIG` e `tags` entram no HTML como texto bruto. Não colocar conteúdo não confiável.
- Busca por título e tags; não indexa o texto dos artigos.

---

## Autor

**Guilherme Ribeiro** · [github.com/liberstack](https://github.com/liberstack)