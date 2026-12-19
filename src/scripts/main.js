// main.js
// Ponto de entrada: dados (JSON + Markdown) e ligação entre router e ui.

import { initRouter } from "./router.js";
import { renderHome, renderArticle, renderNotFound } from "./ui.js";

// ============================================================
// CONTENT
// Carrega o índice (data/content.json) e os arquivos Markdown (content/*.md).
// ============================================================

let contentListCache = null;

async function getContentList() {
  if (contentListCache) return contentListCache;
  const res = await fetch("src/data/content.json");
  contentListCache = await res.json();
  return contentListCache;
}

// Retorna { entry, markdown } ou null se o slug não existir.
async function getArticle(slug) {
  const list = await getContentList();
  const entry = list.find((item) => item.slug === slug);

  if (!entry) return null;

  const res = await fetch(`src/content/${entry.file}`);
  const markdown = await res.text();

  return { entry, markdown };
}

// ============================================================
// INIT
// ============================================================

initRouter({
  home: async () => {
    const list = await getContentList();
    renderHome(list);
  },

  article: async (slug) => {
    const article = await getArticle(slug);

    if (!article) {
      renderNotFound();
      return;
    }

    renderArticle(article);
  },
});
