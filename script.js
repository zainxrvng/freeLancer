function toggleFAQ(index) {
  const content = document.getElementById(`faq-content-${index}`);
  const icon = document.getElementById(`faq-icon-${index}`);

  if (content.classList.contains("hidden")) {
    content.classList.remove("hidden");
    icon.textContent = "−";
  } else {
    content.classList.add("hidden");
    icon.textContent = "+";
  }
}
