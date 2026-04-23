let form = document.getElementById("formulario");

form.addEventListener("submit", function(event) {

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let idade = document.getElementById("idade").value;
  let erro = document.getElementById("erro");

  if (nome === "") {
    event.preventDefault();
    erro.textContent = "Nome obrigatório";
  } else if (!email.includes("@")) {
    event.preventDefault();
    erro.textContent = "Email inválido";
  } else if (idade <= 0) {
    event.preventDefault();
    erro.textContent = "Idade inválida";
  } else {
    erro.textContent = "";
  }

});