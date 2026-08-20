document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggle-info-btn');
  const hiddenDetails = document.getElementById('hidden-details');
  const bannerText = document.getElementById('banner-text');

  let isExpanded = false;

  toggleBtn.addEventListener('click', () => {
    isExpanded = !isExpanded;

    if (isExpanded) {
      hiddenDetails.classList.remove('hidden');
      bannerText.textContent = "Aviso Vago Expansível: Veja como as informações reais costumam ficar omitidas:";
      toggleBtn.textContent = "Ocultar detalhes";
      toggleBtn.style.backgroundColor = "#f43f5e";
      toggleBtn.style.color = "#ffffff";
    } else {
      hiddenDetails.classList.add('hidden');
      bannerText.textContent = "Usamos cookies para personalizar anúncios e melhorar o site.";
      toggleBtn.textContent = "Revelar o que realmente acontece";
      toggleBtn.style.backgroundColor = "#38bdf8";
      toggleBtn.style.color = "#0f172a";
    }
  });
});