// Show the search shortcut in the button's tooltip, with the right key for a Mac
document.addEventListener("readystatechange", () => {
  if (document.readyState === "interactive") {
    let isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
    let searchToggle = document.querySelector("#search-toggle");
    if (searchToggle && isMac) {
      searchToggle.title = "Search (\u2318 K)";
    }
  }
});
