console.log("JS conectado");

const form = document.getElementById("loginForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const cpf = form.cpf.value.trim();
  const senha = form.senha.value.trim();

  if (cpf === "" || senha === "") {
    alert("Preencha todos os campos");
    return;
  }

  alert("Login enviado com sucesso!");
});

