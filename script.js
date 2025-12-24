// script.js — small utilities for the prototype

document.addEventListener('DOMContentLoaded', () => {
  // Theme toggle (simple — toggles inverted colors)
  const toggle = document.getElementById('toggleTheme');
  toggle.addEventListener('click', () => {
    const root = document.documentElement;
    if (!root.hasAttribute('data-dark')) {
      // enable a simple dark style by inverting basic variables
      root.setAttribute('data-dark', 'true');
      root.style.setProperty('--bg', '#071422');
      root.style.setProperty('--card', '#081926');
      root.style.setProperty('--text', '#e6f7fb');
      root.style.setProperty('--muted', '#9fb6bf');
      root.style.setProperty('--accent', '#06b6d4');
      root.style.setProperty('--accent-600', '#38bdf8');
    } else {
      root.removeAttribute('data-dark');
      root.style.removeProperty('--bg');
      root.style.removeProperty('--card');
      root.style.removeProperty('--text');
      root.style.removeProperty('--muted');
      root.style.removeProperty('--accent');
      root.style.removeProperty('--accent-600');
    }
  });

  // Copy email helper
  const copyBtn = document.getElementById('copyEmail');
  const status = document.getElementById('copyStatus');
  copyBtn.addEventListener('click', async () => {
    const email = 'asmuc@example.com';
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = 'Copied!';
      setTimeout(() => status.textContent = '', 1800);
    } catch (err) {
      // fallback: open mail client
      status.textContent = 'Opening mail client...';
      window.location.href = `mailto:${email}`;
    }
  });
});