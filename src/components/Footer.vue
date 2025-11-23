<template>
  <footer class="footer">
    <div class="footer-content">
      <p>&copy; 2025 BlueAgenda. Todos os direitos reservados.</p>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
/* ✅ FONTE SANS-SERIF IMPORTADA */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

.footer {
  background: linear-gradient(135deg, #1e88e5 0%, #0d47a1 100%);
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.15);
  flex-shrink: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.footer-content {
  max-width: 1200px;
  color: rgba(255, 255, 255, 0.95);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-weight: 500;
  letter-spacing: 0.3px;
  text-align: center;
}

.footer-content p {
  margin: 0;
  line-height: 1.4;
}

/* ========== MOBILE (até 480px) ========== */
@media (max-width: 480px) {
  .footer {
    padding: 0.75rem 1rem;
  }

  .footer-content p {
    font-size: 0.7rem;
  }
}

/* ========== TABLET (481px até 768px) ========== */
@media (min-width: 481px) and (max-width: 768px) {
  .footer {
    padding: 0.75rem 1.5rem;
  }

  .footer-content p {
    font-size: 0.8rem;
  }
}

/* ========== DESKTOP (acima de 769px) ========== */
@media (min-width: 769px) {
  .footer {
    padding: 0.75rem 2rem;
  }

  .footer-content p {
    font-size: 0.9rem;
  }
}
</style>