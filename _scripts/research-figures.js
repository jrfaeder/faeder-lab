// Without a native modal (or without JavaScript), the link opens the original PNG.
document.addEventListener("DOMContentLoaded", () => {
  const dialog = document.querySelector(".study-dialog");
  if (!dialog?.showModal) return;

  for (const link of document.querySelectorAll(".study-image")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const preview = link.querySelector("img");
      const caption = link.closest("figure").querySelector("figcaption");
      dialog.querySelector("#study-title").textContent = link.dataset.title;
      dialog.querySelector(".study-original").href = link.href;
      dialog.querySelector("#study-caption").replaceChildren(...caption.cloneNode(true).childNodes);
      const detail = new Image();
      detail.className = "study-detail";
      detail.alt = preview.alt;
      detail.width = Number(preview.getAttribute("width"));
      detail.height = Number(preview.getAttribute("height"));
      detail.src = link.href;
      dialog.querySelector(".study-canvas").replaceChildren(detail);
      dialog.showModal();
    });
  }

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});
