// Einfaches UI: Öffnen Modal, Einfügen Artikelname und Preis in PayPal Formular
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal');
  const closeModal = document.getElementById('closeModal');
  const buyButtons = document.querySelectorAll('.buy');
  const itemName = document.getElementById('item_name');
  const itemAmount = document.getElementById('item_amount');
  const modalTitle = document.getElementById('modalTitle');

  buyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const prod = btn.dataset.product;
      const price = btn.dataset.price;
      modalTitle.textContent = `Kauf: ${prod}`;
      itemName.value = `QuickSkill: ${prod}`;
      itemAmount.value = price;
      modal.classList.remove('hidden');
      modal.setAttribute('aria-hidden','false');
    });
  });

  document.getElementById('buy-oneclick').addEventListener('click', () => {
    modalTitle.textContent = 'Sofortkauf';
    itemName.value = 'QuickSkill Einmalkauf';
    itemAmount.value = '29.00';
    modal.classList.remove('hidden');
  });

  document.getElementById('subscribe').addEventListener('click', () => {
    window.scrollTo({ top: document.getElementById('pricing').offsetTop, behavior: 'smooth' });
  });

  closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden','true');
  });

  // Close modal on outside click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
      modal.setAttribute('aria-hidden','true');
    }
  });
});
