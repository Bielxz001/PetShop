document.getElementById("leadform").addEventListener("submit", function (e) {
  e.preventDefault(); //impede o comportamento padrão do navegador

  const nome = document.querySelector("input[type='text']").value;
  const email = document.querySelector("input[type='email']").value;
  const telefone = document.querySelector("input[type='tel']").value;

  const mensagem = `Olá! Meu nome é ${nome}.
Meu email é ${email}.
Meu telefone é ${telefone}.
Gostaria de agendar um serviço para o meu pet 🐶`;

  const form = document.getElementById("leadform")
  const numeroWhatsApp = form.dataset.whatsapp;

  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

  window.open(url, "_blank");
});
