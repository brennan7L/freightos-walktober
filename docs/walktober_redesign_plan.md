Walktober Global Design Overhaul Plan
====================================

# 1) Establish a design system (tokens + scales)

:root{
  /* Colors — Light */
  --bg: #f7f8fb;
  --bg-soft: #ffffff;
  --text: #0f172a;
  --muted: #5b708f;
  --border: #e6e9f2;
  --accent: #2563eb;   /* primary */
  --accent-2: #10b981; /* success */
  --warn: #f59e0b;
  --danger: #ef4444;

  /* Typography */
  --font-sans: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Inter, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji";
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --fs-1: clamp(2.2rem, 4vw, 3rem);   /* Display */
  --fs-2: clamp(1.6rem, 2.8vw, 2.2rem); /* H1 */
  --fs-3: clamp(1.25rem, 2vw, 1.6rem);  /* H2 */
  --fs-4: 1.125rem;                    /* H3 / large text */
  --fs-body: 1rem;
  --fs-small: .9rem;

  /* Spacing (8pt-ish) */
  --s-1: .25rem; --s-2: .5rem; --s-3: .75rem; --s-4: 1rem;
  --s-5: 1.5rem; --s-6: 2rem;  --s-7: 3rem;   --s-8: 4rem;

  /* Corners & shadows */
  --r-sm: 10px; --r-md: 14px; --r-lg: 18px; --r-xl: 24px;
  --shadow-1: 0 6px 20px rgba(2,6,23,.08);
  --shadow-2: 0 14px 40px rgba(2,6,23,.12);

  /* Layout */
  --content-max: 1200px;
}

@media (prefers-color-scheme: dark){
  :root{
    --bg: #0b1020;
    --bg-soft: #121832;
    --text: #e8ecf4;
    --muted: #9fb0d0;
    --border: #223058;
    --accent: #7aa2ff;
    --accent-2: #4cc38a;
    --shadow-1: 0 6px 20px rgba(0,0,0,.35);
    --shadow-2: 0 16px 50px rgba(0,0,0,.45);
  }
}

# 2) Global base styles

html{ scroll-behavior:smooth }
body{
  margin:0; color:var(--text); background:var(--bg);
  font: 16px/1.6 var(--font-sans);
  -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
}
.container{ max-width:var(--content-max); margin:0 auto; padding:0 var(--s-4); }
h1,h2,h3{ margin:0 0 var(--s-3); line-height:1.2 }
h1{ font-size:var(--fs-2) } h2{ font-size:var(--fs-3) } h3{ font-size:var(--fs-4) }
p{ font-size:var(--fs-body); margin:0 0 var(--s-4); color:var(--text) }
.small{ font-size:var(--fs-small); color:var(--muted) }

.card{
  background:var(--bg-soft);
  border:1px solid var(--border);
  border-radius:var(--r-lg);
  box-shadow:var(--shadow-1);
  padding:var(--s-5);
}

# 3) Navigation

.site-header{
  position:sticky; top:0; z-index:50;
  backdrop-filter:saturate(140%) blur(8px);
  background:color-mix(in oklab, var(--bg-soft) 70%, transparent);
  border-bottom:1px solid var(--border);
}
.navbar{ display:flex; align-items:center; gap:var(--s-4); height:64px }
.brand{ font-weight:800; letter-spacing:.2px; }
.nav{ margin-left:auto; display:flex; gap:var(--s-3) }
.nav a{
  padding:.55rem .8rem; border-radius:var(--r-sm); text-decoration:none;
  color:var(--muted);
}
.nav a[aria-current="page"], .nav a:hover{ color:var(--text); background:var(--bg-soft); box-shadow:var(--shadow-1); }

# 4) Typography & hierarchy

.nums{ font-variant-numeric: tabular-nums; font-family:var(--font-mono); }
.lede{ font-size: clamp(1.05rem, 1.2vw, 1.25rem); color:var(--muted) }
.section{ padding: var(--s-8) 0; }
.section h2{ margin-bottom: var(--s-2) }

# 5) Buttons, inputs, and forms

.button{
  display:inline-flex; align-items:center; justify-content:center; gap:.5rem;
  padding:.8rem 1rem; border-radius:var(--r-md); border:1px solid transparent;
  font-weight:700; cursor:pointer; text-decoration:none;
  transition: transform .06s ease, filter .15s ease;
}
.button:active{ transform:translateY(1px) }
.button:focus-visible{ outline:2px solid var(--accent); outline-offset:2px }

.button--primary{ background:var(--accent); color:white }
.button--secondary{ background:var(--bg-soft); color:var(--text); border-color:var(--border) }
.button--ghost{ background:transparent; color:var(--text) }

.input, .select{
  width:100%; max-width:420px;
  padding:.7rem .9rem; border-radius:var(--r-md);
  border:1px solid var(--border);
  background:var(--bg-soft); color:var(--text);
}
.input:focus-visible, .select:focus-visible{ outline:2px solid var(--accent); outline-offset:2px }
.help{ color:var(--muted); font-size:.9rem; margin-top:.35rem }

# 6) Section templates

(Hero, 3-card "How it works", Leaderboard styles...)

# 7) Tables

.table{
  width:100%; border-collapse:separate; border-spacing:0; overflow:hidden;
  border:1px solid var(--border); border-radius:var(--r-lg); background:var(--bg-soft);
  box-shadow:var(--shadow-1);
}
.table thead th{
  position:sticky; top:0; background:var(--bg-soft);
  text-align:left; padding: .9rem 1rem; border-bottom:1px solid var(--border);
  font-weight:700;
}
.table tbody td{ padding:.85rem 1rem; border-bottom:1px solid var(--border); }
.table tbody tr:nth-child(odd){ background: color-mix(in oklab, var(--bg-soft) 85%, var(--bg) 15%); }
.table .num{ text-align:right; font-variant-numeric:tabular-nums; font-family:var(--font-mono); }

# 8) Motion guidelines

@media (prefers-reduced-motion: reduce){
  *{ animation:none !important; transition:none !important }
}

# 9) Accessibility must-dos

- Contrast ≥ 4.5:1
- Focus-visible rings
- ARIA live regions for dynamic data
- Proper heading order
- Skip link:
<a href="#main" class="skip">Skip to content</a>

.skip{ position:absolute; left:-9999px; top:auto }
.skip:focus{ left:var(--s-4); top:var(--s-4); background:var(--bg-soft); padding:.5rem .75rem; border-radius:var(--r-sm); border:1px solid var(--border) }

# 10) Footer

<footer style="...">...</footer>

# 11) Performance & polish checklist

- Images: WebP/AVIF + lazy load
- Fonts: system or self-hosted Inter, font-display swap
- Minify + cache
- Meta: theme-color, OG tags, favicon set, manifest
- Lighthouse: 95+ targets

# 12) Implementation order

1. Tokens + base
2. Header & Footer
3. Hero + sections
4. Tables
5. A11y
6. Perf


