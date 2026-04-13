const projetos = [
    {
        nome: "Projeto Calculadora",
        descricao: "Calculadora simples feita com JavaScript.",
        link: "#"
    },
    {
        nome: "Site Responsivo",
        descricao: "Site adaptável para celular e desktop.",
        link: "#"
    },
    {
        nome: "App Comunidade",
        descricao: "Protótipo de aplicativo de alerta comunitário.",
        link: "#"
    }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
        <h3>${projeto.nome}</h3>
        <p>${projeto.descricao}</p>
        <a href="${projeto.link}" target="_blank">Ver Projeto</a>
    `;

    container.appendChild(div);
});
