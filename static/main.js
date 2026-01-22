document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll('.cert-card');

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if(entry.isIntersecting){
        setTimeout(() => {
          entry.target.classList.add("show");
        }, i * 120);
      }
    });
  }, { threshold: 0.3 });

  cards.forEach(card => observer.observe(card));
});
