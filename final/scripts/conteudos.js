import { carregarAulas, renderCards, getFavoritos } from "./comum.js";
const target = document.querySelector("#lista-aulas");
const busca = document.querySelector("#busca");
const categoria = document.querySelector("#categoria");
const favoritos = document.querySelector("#somente-favoritos");
const contador = document.querySelector("#contador");
let aulas = [];
function atualizar(focoId) {
  const termo = busca.value.trim().toLocaleLowerCase("pt-BR");
  const filtradas = aulas.filter(
    (aula) =>
      (categoria.value === "todas" || categoria.value === aula.categoria) &&
      (favoritos.value !== "sim" || getFavoritos().includes(aula.id)) &&
      `${aula.titulo} ${aula.descricao} ${aula.nivel}`.toLocaleLowerCase("pt-BR").includes(termo),
  );
  contador.textContent = `${filtradas.length} de ${aulas.length} conteúdos exibidos`;
  renderCards(target, filtradas, atualizar, focoId);
}
if (target) {
  busca.addEventListener("input", atualizar);
  categoria.addEventListener("change", atualizar);
  favoritos.addEventListener("change", atualizar);
  carregarAulas()
    .then((dados) => {
      aulas = dados;
      atualizar();
    })
    .catch((erro) => {
      contador.textContent = "";
      target.textContent = erro.message;
    });
}
