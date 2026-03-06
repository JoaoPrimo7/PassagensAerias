const formCadastro = document.getElementById("aviaoform");
const apiURL = "http://localhost:5028/api/Avioes";
const divCards = document.getElementById("cards");

async function BuscarAvioes() {
  try {
    const resposta = await fetch(apiURL);
    if (!resposta.ok) {
      throw new Error("Erro HTTP: ${resposta.status}");
    }
    const dados = await resposta.json();
    divCards.innerHTML = "";
    dados.forEach((dado) => {
      //criar elementos HTML para exibir os dados
      let card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `<\h2>${dado.modelo}<\h2>
            <p>Modelo: ${dado.modelo}</p>
            <p>Capacidade: ${dado.capacidadeTotal} capacidade</p>`;

      divCards.appendChild(card);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados", error);
  }
  
}

async function cadastrarAviao(event) {
    console.log("inciio")
  event.preventDefault();
  const Matricula = document.getElementById("Matricula").value;
  const Capacidade = document.getElementById("Capacidade").value;
  const ModeloAviao = document.getElementById("ModeloAviao").value;
  try {
    console.log("aqui")
    const resposta = await fetch(apiURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        matricula: Matricula,
        capacidade: Capacidade,
        modelo: ModeloAviao
      }),
    });
    console.log("Resposta da API", resposta);
    if (!resposta.ok) {
      throw new Error("Eror oa cadastrar o Aviao", error);
    }
   // const dados = await resposta.json();
    //console.log("Aviao cadastrado com sucesso", dados);
    formCadastro.reset();
    await BuscarAvioes();
  } catch (error) {
    console.log("Erro ao cadastrar o aviao:", error);
  }
      console.log("fim")

}
BuscarAvioes();
formCadastro.addEventListener("submit", cadastrarAviao);
