(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Daylight Paper / Night Desk)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const iconMoon = document.getElementById('icon-moon');
  const iconSun = document.getElementById('icon-sun');

  function syncThemeIcons() {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (iconMoon && iconSun) {
      iconMoon.hidden = isDark;
      iconSun.hidden = !isDark;
    }
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', isDark ? 'Switch to light paper theme' : 'Switch to dark desk theme');
    }
  }

  syncThemeIcons();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('tw-theme', next);
      } catch (_) {}
      syncThemeIcons();
    });
  }

  /* ------------------------------------------------------------------------
     2. Interactive Architecture Explorer (SVG Nodes + Stage Tabs)
     ------------------------------------------------------------------------ */
  const STAGES = {
    'inputs-research': {
      tone: 'neutral',
      kicker: 'PUBLIC INPUTS · PRIMARY & PROTOCOL SOURCES',
      title: 'Primary evidence before commentary',
      summary:
        'Collection starts from verifiable primary sources — protocol documentation, governance forum mandates, Morpho / DeFiLlama / Dune / Nansen observations, SEC EDGAR filings, earnings releases, and notes from active founders and traders.',
      inside:
        'Protocol docs, governance changes, vault parameters, filings, newsletters, podcasts, and curated X / Telegram feeds.',
      rule:
        'Summaries never count as original evidence. Every intake record keeps its source link, publication date, and first-known timestamp.'
    },
    'inputs-feeds': {
      tone: 'neutral',
      kicker: 'PUBLIC INPUTS · KEYLESS LIVE MARKET DATA ($0 API)',
      title: 'Institutional microstructure context with zero paid API lock-in',
      summary:
        'WANE pulls directly from public, keyless feeds so the entire terminal stays reproducible and cost-free — spanning Hyperliquid perps & L2 books, Deribit options vol/skew, DeFiLlama stablecoins, Polymarket odds, and macro rates.',
      inside:
        'Hyperliquid WebSockets & clearinghouse state, Deribit Black-Scholes GEX / 25D skew, DeFiLlama stablecoins, Polymarket Gamma, NY Fed SOFR, FRED, and equities.',
      rule:
        'Browser-direct WebSockets keep second-to-second live charts and orderbook walls responsive with near-zero server load.'
    },
    taro: {
      tone: 'taro',
      kicker: 'TARO · POINT-IN-TIME RESEARCH ENGINE',
      title: 'Memory, citations, and explicit invalidation rules',
      summary:
        'TARO replaces scattered tabs, chats, and fragile memory with a dated research archive. Every observation preserves its original source citation, publication date, and first-known timestamp — so I can ask a question across weeks of protocol and market notes without losing what was actually known at the time.',
      inside:
        'Protocol dossiers, governance changes, tokenomics notes, written counterarguments, and explicit falsification triggers.',
      rule:
        'Agent summaries never replace primary sources; wrong calls stay archived instead of quietly edited out.'
    },
    firewall: {
      tone: 'amber',
      kicker: 'READ-ONLY CONFLUENCE FIREWALL',
      title: 'Why research notes never mutate quantitative rules',
      summary:
        'One of the easiest ways to ruin a market-research system is letting narrative notes silently override risk math or strategy rules. A strict read-only boundary keeps TARO evidence isolated from WANE’s quantitative engines, joining only as labeled context.',
      inside:
        'Read-only confluence hints surfaced beside live setups; zero write access into strategy parameters or execution.',
      rule:
        'Narrative context can prompt a closer look — it can never loosen a stop, waive fees, or trigger automated live orders.'
    },
    wane: {
      tone: 'wane',
      kicker: 'WANE · PAPER MARKET-STRUCTURE TERMINAL (WANE.MONSTER)',
      title: 'Live liquidity, hard risk physics, and counterfactual audits',
      summary:
        'WANE pairs a real-time derivatives desk (orderbook walls, CVD, whale/HLP liquidation pins, options skew) with a paper-only ($0 capital) strategy book. Hard risk physics stay fixed while soft market-structure filters stay toggleable and audited by a Counterfactual Shadow Ledger.',
      inside:
        '6-bucket regime board, L2 LiquidityMapper-style wall canvas, fee/funding-adjusted paper grader, and shadow counterfactuals.',
      rule:
        'Strictly paper-only ($0 real capital). If a soft filter starts blocking winners in a new regime, WANE flags REGIME_DRIFT.'
    },
    postmortem: {
      tone: 'neutral',
      kicker: 'POST-MORTEM · HONEST REVIEW LOOP',
      title: 'Compounding judgment by preserving misses and bugs',
      summary:
        'Every thesis and paper outcome flows into a post-mortem review where failed calls stay on the record and any flawed fills or replay bugs are quarantined visibly. That feedback sharpens the next research question and filter test.',
      inside:
        'Archived failed theses, quarantined replay/feed anomalies, counterfactual rule scorecards, and updated monitoring checklists.',
      rule:
        'No hindsight edits and no smoothed paper equity curves — honest records are the only thing that improves future decisions.'
    }
  };

  const svgNodes = document.querySelectorAll('.svg-node[data-stage]');
  const stageTabs = document.querySelectorAll('.stage-tab[data-stage]');
  const inspKicker = document.getElementById('insp-kicker');
  const inspTitle = document.getElementById('insp-title');
  const inspSummary = document.getElementById('insp-summary');
  const inspInside = document.getElementById('insp-inside');
  const inspRule = document.getElementById('insp-rule');

  function selectStage(stageId) {
    const data = STAGES[stageId];
    if (!data) return;

    svgNodes.forEach((node) => {
      node.classList.toggle('is-active', node.getAttribute('data-stage') === stageId);
    });

    stageTabs.forEach((tab) => {
      const active = tab.getAttribute('data-stage') === stageId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (inspKicker) {
      inspKicker.textContent = data.kicker;
      inspKicker.setAttribute('data-tone', data.tone);
    }
    if (inspTitle) inspTitle.textContent = data.title;
    if (inspSummary) inspSummary.textContent = data.summary;
    if (inspInside) inspInside.textContent = data.inside;
    if (inspRule) inspRule.textContent = data.rule;
  }

  svgNodes.forEach((node) => {
    const id = node.getAttribute('data-stage');
    node.addEventListener('click', () => selectStage(id));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectStage(id);
      }
    });
  });

  stageTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectStage(tab.getAttribute('data-stage')));
  });

  /* ------------------------------------------------------------------------
     3. Interactive WANE 3-Layer Risk Stack Accordion
     ------------------------------------------------------------------------ */
  const riskLayers = document.querySelectorAll('.risk-layer');

  riskLayers.forEach((layer) => {
    const trigger = layer.querySelector('.risk-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !layer.classList.contains('is-open');
      riskLayers.forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.risk-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        layer.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Subtle Nav Scroll-Spy
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
