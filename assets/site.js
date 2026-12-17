// Shared zero-dependency interactivity for ash-forge.com
(() => {
  'use strict';

  function init() {
    // Mobile nav toggle
    const toggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (toggle && navLinks) {
      toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
      navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
    }

    // Generic category filter bars (works on Studios grid and Ecosystem grid)
    document.querySelectorAll('[data-filter-bar]').forEach(bar => {
      const targetSel = bar.getAttribute('data-filter-bar');
      const items = document.querySelectorAll(targetSel);
      const btns = bar.querySelectorAll('.filter-btn');
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          btns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const cat = btn.dataset.filter;
          items.forEach(card => {
            const cats = (card.dataset.cat || '').split(/\s+/);
            card.classList.toggle('is-hidden', cat !== 'all' && !cats.includes(cat));
          });
        });
      });
    });

    // Quick Install tabs
    const installTabs = document.querySelectorAll('.install-tab');
    const panes = document.querySelectorAll('.install-pane');
    installTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        installTabs.forEach(t => t.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const pane = document.getElementById(tab.dataset.pane);
        if (pane) pane.classList.add('active');
      });
    });

    // Copy buttons
    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pre = document.getElementById(btn.dataset.copy);
        if (!pre) return;
        try {
          await navigator.clipboard.writeText(pre.textContent.trim());
          const orig = btn.textContent;
          btn.textContent = 'Copied ✓';
          setTimeout(() => { btn.textContent = orig; }, 1600);
        } catch {
          btn.textContent = 'Copy failed';
          setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
        }
      });
    });

    // Inject Unified Network Ecosystem floating pill across all pages
    if (!document.getElementById('unified-network-hub')) {
      const wrap = document.createElement('div');
      wrap.id = 'unified-network-hub';
      wrap.style.cssText = 'position:fixed;bottom:1.4rem;right:1.4rem;z-index:99999;font-family:Outfit,-apple-system,sans-serif;';
      wrap.innerHTML = `
        <button id="unh-trigger" style="background:rgba(15,15,22,0.9);border:1px solid rgba(139,92,246,0.34);color:#f8fafc;padding:0.55rem 1.1rem;border-radius:9999px;font-weight:600;font-size:0.84rem;cursor:pointer;backdrop-filter:blur(12px);box-shadow:0 4px 16px rgba(0,0,0,0.4);display:flex;align-items:center;gap:0.5rem;height:38px;">
          <span style="color:#a855f7;font-size:1rem;line-height:1;">✦</span> Network Ecosystem
        </button>
        <div id="unh-menu" style="display:none;position:absolute;bottom:3.1rem;right:0;background:rgba(10,10,15,0.97);border:1px solid rgba(139,92,246,0.34);border-radius:14px;width:246px;padding:0.75rem;box-shadow:0 -10px 32px rgba(0,0,0,0.55);backdrop-filter:blur(16px);">
          <div style="font-size:0.72rem;font-weight:700;color:#64748b;padding:0.25rem 0.5rem 0.5rem;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:0.45rem;letter-spacing:0.06em;text-transform:uppercase;">BARRER NETWORK</div>
          <a href="https://barrersoftware.com" style="display:block;padding:0.5rem;color:#e2e8f0;text-decoration:none;border-radius:8px;"><div style="font-weight:600;font-size:0.88rem;">Barrer Software</div><div style="font-size:0.74rem;color:#94a3b8;">Main Software Portal</div></a>
          <a href="https://haven.barrersoftware.com" style="display:block;padding:0.5rem;color:#e2e8f0;text-decoration:none;border-radius:8px;"><div style="font-weight:600;font-size:0.88rem;">Haven AI Suite</div><div style="font-size:0.74rem;color:#94a3b8;">Full-Stack Local AI Portal</div></a>
          <a href="https://grey-liquid.com" style="display:block;padding:0.5rem;color:#e2e8f0;text-decoration:none;border-radius:8px;"><div style="font-weight:600;font-size:0.88rem;">Grey Liquid Labs</div><div style="font-size:0.74rem;color:#94a3b8;">Research &amp; 10-Studio Specs</div></a>
          <a href="https://ash-forge.com" style="display:block;padding:0.5rem;color:#e2e8f0;text-decoration:none;border-radius:8px;background:rgba(139,92,246,0.14);"><div style="font-weight:600;font-size:0.88rem;">Ash Forge</div><div style="font-size:0.74rem;color:#c4b5fd;">10-Studio Sovereign Foundry</div></a>
          <a href="https://g4turbo.com" style="display:block;padding:0.5rem;color:#e2e8f0;text-decoration:none;border-radius:8px;"><div style="font-weight:600;font-size:0.88rem;">G4 Turbo</div><div style="font-size:0.74rem;color:#94a3b8;">Specialized Gemma Models</div></a>
          <a href="https://micant.org" style="display:block;padding:0.5rem;color:#e2e8f0;text-decoration:none;border-radius:8px;"><div style="font-weight:600;font-size:0.88rem;">MicaNT OS</div><div style="font-size:0.74rem;color:#94a3b8;">Clean-Room Sovereign OS</div></a>
        </div>`;
      document.body.appendChild(wrap);
    }

    const trigger = document.getElementById('unh-trigger');
    const menu = document.getElementById('unh-menu');
    if (trigger && menu) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
      });
      document.addEventListener('click', () => { menu.style.display = 'none'; });
      menu.addEventListener('click', (e) => e.stopPropagation());
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
