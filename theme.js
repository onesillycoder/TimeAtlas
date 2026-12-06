try {
  const savedTheme = localStorage.getItem("timeatlas-theme-v1");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.documentElement.dataset.theme = "dark";
  }
} catch (error) {
  console.warn("Could not load the saved appearance preference.", error);
}
    
