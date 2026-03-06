const formCadastro = document.getElementById("vooform");
const apiURLavioes = "http://localhost:5028/api/Avioes";
const apiURL = "http://localhost:5028/api/Voos";
const divCard = document.getElementById("cards");

async function listarVoos() {
  try {
    const resposta = await fetch(apiURL);
    if (!resposta.ok) {
      throw new Error("Erro HTTP: ${resposta.status}");
    }
    const dados = await resposta.json();
    divCard.innerHTML = "";
    dados.forEach((dado) => {
      //criar elementos HTML para exibir os dados
      let card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `<\h2>${dado.codigoVoo}<\h2>
            
            <p>Origem: ${dado.origem} origem</p>
            <p>Destino: ${dado.destino} destino
            <p>ModeloAviao: ${dado.modeloAviao} modeloAviao           
            `;

      divCard.appendChild(card);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados", error);
  }
  
}

async function cadastrarVoo(event) {
    console.log("inicio")
  event.preventDefault();
  const origem = document.getElementById("origem").value;
  const destino = document.getElementById("destino").value;
  const aviaoId = document.getElementById("aviaoId").value;
  const codigoVoo = document.getElementById("codigoVoo").value;
  const dataPartida = document.getElementById("dataPartida").value;
  const custoCombustivel = document.getElementById("custoCombustivel").value;
  const taxaAeroporto = document.getElementById("taxaAeroporto").value;
  const lucroMinimoEsperado = document.getElementById("lucroMinimoEsperado").value;
  try {
    console.log("aqui")
    const resposta = await fetch(apiURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        codigoVoo: codigoVoo,
        origem: origem,
        destino: destino,
        aviaoId: aviaoId,
        dataPartida: dataPartida,
        custoCombustivel: custoCombustivel,
        taxaAeroporto: taxaAeroporto,
        lucroMinimoEsperado: lucroMinimoEsperado

      }),
    });
    console.log("Resposta da API", resposta);
    if (!resposta.ok) {
      throw new Error("Eror oa cadastrar o Voo", error);
    }
   // const dados = await resposta.json();
    //console.log("Aviao cadastrado com sucesso", dados);
    formCadastro.reset();
    await listarVoos();
  } catch (error) {
    console.log("Erro ao cadastrar o Voo:", error);
  }
      console.log("fim")

}

async function BuscarAvioes() {
  try {
    const resposta = await fetch(apiURLavioes);
    if (!resposta.ok) {
      throw new Error("Erro HTTP: ${resposta.status}");
    }
    const dado = await resposta.json();
    //aqui vai o resto do código

    const selectVoo = document.getElementById("Voos");
    selectVoo.innerHTML = "<option value = '' >Selecione um voo </option>";
    dado .forEach((dado)=> {
        const option = document.createElement("option");
        option.value =dado.id;
        option.textContent = dado.modelo;
        selectVoo.appendChild(option);
    })



  } catch (error) {
    console.log("Erro ao buscar os dados", error);
  }
  
}

listarVoos();
formCadastro.addEventListener("submit", cadastrarVoo);
BuscarAvioes();