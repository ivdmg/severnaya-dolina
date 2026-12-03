document.querySelectorAll('.copy-code').forEach((button) => {
  const code = button.parentElement.querySelector('code');
  let resetLabel;

  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(resetLabel);

    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'Скопировано';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Код выделен';
    }

    resetLabel = setTimeout(() => {
      button.textContent = 'Скопировать';
    }, 2500);
  });
});
