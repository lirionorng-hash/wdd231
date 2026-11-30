import "./comum.js";
const box = document.querySelector("#resultado");
const params = new URLSearchParams(window.location.search);
const campos = [
  ["Nome", "nome"],
  ["E-mail", "email"],
  ["Conteúdo escolhido", "assunto"],
  ["Minha meta", "mensagem"],
];
if (campos.every(([, chave]) => (params.get(chave) || "").trim())) {
  box.replaceChildren();
  const heading = document.createElement("h2");
  heading.textContent = `Boa jornada, ${params.get("nome").trim()}!`;
  box.append(heading);
  const dl = document.createElement("dl");
  dl.className = "result-list";
  campos.forEach(([label, chave]) => {
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = params.get(chave);
    dl.append(dt, dd);
  });
  box.append(dl);
  const aviso = document.createElement("p");
  aviso.className = "small";
  aviso.textContent =
    "Demonstração acadêmica: os dados são mostrados somente nesta página e na URL, sem envio por e-mail.";
  box.append(aviso);
} else {
  box.textContent =
    "Nenhum plano completo foi recebido. Retorne ao formulário e preencha os campos obrigatórios.";
}
