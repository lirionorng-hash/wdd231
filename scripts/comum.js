import { VIDEO_URL } from "./video-config.js";
const FAVORITOS_KEY = "webaprender-favoritos-v1";
export function setupNavigation() {
  const button = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#site-nav");
  if (!button || !nav) return;
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });
}
export function setupFooter() {
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
  const modified = document.querySelector("#modified");
  if (modified) modified.textContent = new Date(document.lastModified).toLocaleDateString("pt-BR");
  const video = document.querySelector("#video-link");
  if (video && /^https:\/\//.test(VIDEO_URL)) {
    video.href = VIDEO_URL;
    video.hidden = false;
  }
}
export async function carregarAulas() {
  try {
    const resp = await fetch("./dados/conteudos.json");
    if (!resp.ok) throw new Error(`Resposta HTTP ${resp.status}`);
    const dados = await resp.json();
    if (!Array.isArray(dados) || dados.length < 15) throw new Error("Biblioteca incompleta");
    return dados;
  } catch (erro) {
    throw new Error(`Não foi possível carregar os conteúdos: ${erro.message}`);
  }
}
export function getFavoritos() {
  try {
    const values = JSON.parse(localStorage.getItem(FAVORITOS_KEY) || "[]");
    return Array.isArray(values) ? values : [];
  } catch {
    return [];
  }
}
export function toggleFavorito(id) {
  const values = getFavoritos();
  const novos = values.includes(id) ? values.filter((value) => value !== id) : [...values, id];
  try {
    localStorage.setItem(FAVORITOS_KEY, JSON.stringify(novos));
  } catch {
    /* Navegação continua disponível em modo restrito. */
  }
  return novos;
}
export function mostrarDetalhes(aula) {
  const dialog = document.querySelector("#aula-dialog");
  if (!dialog) return;
  dialog.querySelector("#dialog-title").textContent = aula.titulo;
  dialog.querySelector("#dialog-info").textContent =
    `${aula.categoria} • ${aula.nivel} • ${aula.minutos} minutos`;
  dialog.querySelector("#dialog-text").textContent = aula.descricao;
  dialog.querySelector("#dialog-tip").textContent = aula.dica;
  dialog.showModal();
}
export function criarCard(aula, onChange) {
  const card = document.createElement("article");
  card.className = "card aula-card";
  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = aula.categoria;
  const title = document.createElement("h3");
  title.textContent = aula.titulo;
  const desc = document.createElement("p");
  desc.textContent = aula.descricao;
  const meta = document.createElement("p");
  meta.className = "small";
  meta.textContent = `Nível: ${aula.nivel} • Duração: ${aula.minutos} minutos`;
  const actions = document.createElement("div");
  actions.className = "card-actions";
  const details = document.createElement("button");
  details.type = "button";
  details.className = "button";
  details.textContent = "Ver detalhes";
  details.addEventListener("click", () => mostrarDetalhes(aula));
  const fav = document.createElement("button");
  fav.type = "button";
  fav.className = "button secondary";
  const selected = getFavoritos().includes(aula.id);
  fav.textContent = selected ? "Remover favorito" : "Salvar favorito";
  fav.setAttribute("aria-pressed", String(selected));
  fav.setAttribute("aria-label", `${fav.textContent}: ${aula.titulo}`);
  fav.dataset.favorito = String(aula.id);
  fav.addEventListener("click", () => {
    toggleFavorito(aula.id);
    onChange(aula.id);
  });
  actions.append(details, fav);
  card.append(tag, title, desc, meta, actions);
  return card;
}
export function renderCards(container, aulas, onChange, focoId) {
  container.replaceChildren();
  if (!aulas.length) {
    const el = document.createElement("p");
    el.className = "empty";
    el.textContent = "Nenhum conteúdo encontrado com esses filtros.";
    container.append(el);
    return;
  }
  aulas.forEach((aula) => container.append(criarCard(aula, onChange)));
  // Depois de redesenhar, devolve o foco ao botão de favorito que o visitante acabou de usar.
  if (focoId !== undefined) {
    const alvo = container.querySelector(`[data-favorito="${focoId}"]`);
    if (alvo) alvo.focus();
  }
}
export function setupDialog() {
  const dialog = document.querySelector("#aula-dialog");
  if (!dialog) return;
  dialog.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
setupNavigation();
setupFooter();
setupDialog();
