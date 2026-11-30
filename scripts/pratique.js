import "./comum.js";
const respostas = ["HTML", "CSS", "JavaScript"];
const explicacoes = [
  "O HTML dá estrutura e significado ao conteúdo.",
  "O CSS define cores, estilos e organização visual.",
  "O JavaScript permite responder a eventos, como cliques.",
];
document.querySelectorAll("[data-quiz]").forEach((button) => {
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    const indice = Number(button.dataset.quiz);
    const correto = button.dataset.choice === respostas[indice];
    document
      .querySelectorAll(`[data-quiz="${indice}"]`)
      .forEach((opcao) => opcao.setAttribute("aria-pressed", String(opcao === button)));
    const elemento = document.querySelector(`#quiz-result-${indice}`);
    elemento.textContent = `${correto ? "Correto!" : "Ainda não."} ${explicacoes[indice]}`;
    elemento.classList.toggle("correct", correto);
  });
});
