const contactForm = document.querySelector("[data-v8-form]");
const planField = contactForm.elements.servico;
const whatsappLink = document.querySelector("[data-v8='contact.whatsapp']");

document.querySelectorAll("[data-plan]").forEach((link) => {
  link.addEventListener("click", () => {
    planField.value = link.dataset.plan;
  });
});

contactForm.addEventListener("submit", (event) => {
  if (contactForm.getAttribute("action")) return;

  event.preventDefault();
  event.stopImmediatePropagation();
  contactForm.querySelector("[role='status']").textContent = whatsappLink.hasAttribute("href")
    ? "O formulário está temporariamente indisponível. Fale conosco pelo WhatsApp."
    : "O formulário está temporariamente indisponível. Tente novamente em instantes.";
}, true);
