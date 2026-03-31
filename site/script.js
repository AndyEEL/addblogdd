const onReady = () => {
  document.body.classList.add("loaded");
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", onReady);
} else {
  onReady();
}
