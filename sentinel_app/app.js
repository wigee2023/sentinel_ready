const toast = document.querySelector(".toast");

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const message = action === "deploy"
      ? "Deployment checklist opened"
      : "Mission session staged";
    showToast(message);
  });
});

document.querySelectorAll(".bottom-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".bottom-nav a").forEach((item) => {
      item.removeAttribute("aria-current");
    });
    link.setAttribute("aria-current", "page");
  });
});
