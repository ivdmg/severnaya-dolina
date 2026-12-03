document.querySelectorAll('.hints pre').forEach((example) => {
  example.addEventListener('copy', (event) => event.preventDefault());
});
