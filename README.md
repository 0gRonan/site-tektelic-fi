# tektelic.fi

TEKTELIC Suomi – website (main site + blog, Finnish) for [tektelic.fi](https://tektelic.fi), operated by E2Technologies OÜ (registry code 17321777, Tallinn, Estonia; operator confirmed by the Chairman). Static Jekyll site built natively by GitHub Pages (no workflow, no build step to maintain). Content language: `fi`.

Sister site of tektelic.ee (same structure, Finnish copy). Built from the shared template (`/workspace/blogs/_template` on the box) plus the overlay in `site_fi_src/`.

## Structure

| URL | Source |
|---|---|
| `/` | `index.html` (hero, why TEKTELIC, solutions, products, latest articles, about, contact) |
| `/tuotteet/` | products overview, data in `_data/products.yml` |
| `/ratkaisut/` | solutions / use-cases, data in `_data/solutions.yml` |
| `/blogi/` | blog index |
| `/blogi/<slug>/` | `_posts/YYYY-MM-DD-<slug>.md` |
| `/meista/` | about |
| `/yhteystiedot/` | contact (form → Supabase, mailto fallback) |
| `/tietosuoja/` | privacy policy (draft, see TODO) |
| `/sitemap.xml`, `/feed.xml`, `/robots.txt`, `/404.html` | generated |

Menu, footer text, call-to-action and operator details are in `_config.yml`.

## Launch switch

`_config.yml` → `launched: false`

- `false` (current): every page has `<meta name="robots" content="noindex, nofollow">` and `robots.txt` says `Disallow: /`.
- `true`: pages become indexable, `robots.txt` allows crawling and advertises `sitemap.xml`.

Do this only once publication is approved by the Chairman.

## Add an article

Create `_posts/YYYY-MM-DD-your-slug.md` (front matter as in the existing posts: `layout: post`, `title`, `description`, `date`, `slug`, `lang: fi`, `image`, `image_alt`, `category`). Quote values that contain `: `. Images go in `assets/img/posts/`. A future `date` keeps the article unpublished until that date (rebuild needed).

## Legal entity

Operator: **E2Technologies OÜ**. Registry code 17321777, Lõõtsa tn 5, Lasnamäe linnaosa, 11415 Tallinn (Estonia). Not liable to VAT (e-Business Register, 28/11/2026). Public contact: `info@0gbaltics.com` (no phone published). No Finnish entity is used.

## TODO before launch

- Privacy policy (`/tietosuoja/`): **needs legal review** and a native Finnish proofread. Retention (24 months for enquiries without follow-up) is a placeholder to confirm.
- Product, solution and article copy is written in Finnish from the LV/LT/EE sources; **have a native Finnish speaker proofread** before launch.
- Contact form: posts JSON to Supabase PostgREST (Eric-OS `public.web_form_leads`, `site='tektelic.fi'`, `lang='fi'`; insert-only for role `anon` via RLS + column grants; no SELECT). `supabase_anon_key` is the PUBLIC publishable key. NEVER put the service_role key here. On failure the UI offers a prefilled mailto. Honeypot skips the insert. Lead alert workflow (n8n) is pending and must cover both sites.

## DNS

`A` (apex) → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `AAAA` → 2606:50c0:8000::153, 8001::153, 8002::153, 8003::153 (optional); `CNAME www` → `0gronan.github.io`. The `CNAME` file holds the custom domain; do not delete it.

## Product pages (fiche produit)

- One page per product: `/tuotteet/<slug>/` (layout `_layouts/product.html`, data `_data/product_specs.yml`). Cards on `/tuotteet/`, the home page, the solutions page and the blog 'Tuote:' links point to them.
- Specs and official page URLs come ONLY from tektelic.com (official product pages + datasheets, checked 28/11/2026). Unverifiable specs are omitted. **Datasheet PDFs are not published or linked** on the site for now (Eric, 28/11/2026: no downloads yet). A link to the official tektelic.com product page is kept.
- Regenerate with `/workspace/blogs/.venv/bin/python /workspace/blogs/product_pages_src/gen_product_pages.py` (writes the overlays), then `build_site_fi.py`. `check_site.py` validates cards, pages, anchors, links and the absence of `.pdf` hrefs (local build or live).
- JSON-LD `Product` (no price/rating) + `BreadcrumbList`; product URLs are in `sitemap.xml`; `launched: false` still applies (noindex).
- Finnish copy for labels/units needs native proofreading before launch.

- On-page SEO (28/11/2026): 404 stays `noindex` even after launch; `hreflang` et↔fi on counterpart pages; titles use a short `| TEKTELIC` suffix; blog listing/home use `image_alt`; blog images are resized to ~1200px / 80–120 KB at build time; sitemap has `lastmod` on every URL. `launched: false` still applies (global noindex + robots Disallow).
