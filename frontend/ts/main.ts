// ─── FAQ аккордеон ───────────────────────────────────────────

function toggleFaq(btn: HTMLButtonElement): void {
  const item = btn.closest('.faq-item') as HTMLElement | null;
  if (!item) return;

  const isOpen = item.classList.contains('open');

  // Закрываем все открытые
  document.querySelectorAll<HTMLElement>('.faq-item.open').forEach((el) => {
    el.classList.remove('open');
  });

  // Открываем текущий, если он был закрыт
  if (!isOpen) {
    item.classList.add('open');
  }
}

// Делаем функцию глобальной (нужно для onclick в HTML)
(window as any).toggleFaq = toggleFaq;


// ─── Анимация появления при скролле ──────────────────────────

function initScrollAnimations(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll<HTMLElement>('.fade-in').forEach((el) => {
    observer.observe(el);
  });
}


// ─── Запуск после загрузки DOM ────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
});
