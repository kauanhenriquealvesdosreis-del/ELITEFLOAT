import './style.css';

type Category = 'Rifles' | 'Pistolas' | 'Snipers' | 'Luvas' | 'Facas' | 'Outros';
type Exterior = 'Factory New' | 'Minimal Wear' | 'Field-Tested' | 'Well-Worn' | 'Battle-Scarred';
interface Item {
  id: string; name: string; category: Category; exterior: Exterior; floatValue: number;
  priceBrl: number; statTrak: boolean; souvenir: boolean; image: string; seller: string; available: boolean; note: string;
}

/** DADOS DE DEMONSTRAÇÃO (local). Não são inventário/preço/negociação reais nem integração Steam. */
const DEMO_ITEMS: Item[] = [
  { id: 'demo-ak-01', name: 'AK-47 | Slate', category: 'Rifles', exterior: 'Field-Tested', floatValue: 0.183421, priceBrl: 42.9, statTrak: false, souvenir: false, image: 'https://raw.githubusercontent.com/steamdatabase/gametracking-csgo/108f1682bf7eebd0ca4e6e5f0e7f6f1f2f8e6d4e/csgo/pak01_dir/resource/flash/econ/default_generated/weapon_ak47_ak47_professional_light_png.png', seller: 'demo_seller_a', available: true, note: 'Imagem de referência pública; item de demonstração.' },
  { id: 'demo-awp-01', name: 'AWP | Atheris', category: 'Snipers', exterior: 'Minimal Wear', floatValue: 0.091233, priceBrl: 68.5, statTrak: true, souvenir: false, image: 'https://raw.githubusercontent.com/steamdatabase/gametracking-csgo/108f1682bf7eebd0ca4e6e5f0e7f6f1f2f8e6d4e/csgo/pak01_dir/resource/flash/econ/default_generated/weapon_awp_cu_awp_viper_light_png.png', seller: 'demo_seller_b', available: true, note: 'Imagem de referência pública; item de demonstração.' },
  { id: 'demo-usp-01', name: 'USP-S | Printstream', category: 'Pistolas', exterior: 'Minimal Wear', floatValue: 0.124501, priceBrl: 289.0, statTrak: false, souvenir: false, image: 'https://raw.githubusercontent.com/steamdatabase/gametracking-csgo/108f1682bf7eebd0ca4e6e5f0e7f6f1f2f8e6d4e/csgo/pak01_dir/resource/flash/econ/default_generated/weapon_usp_silencer_cu_usp_printstream_light_png.png', seller: 'demo_seller_a', available: true, note: 'Imagem de referência pública; item de demonstração.' },
  { id: 'demo-m4-01', name: 'M4A1-S | Cyrex', category: 'Rifles', exterior: 'Factory New', floatValue: 0.031102, priceBrl: 175.0, statTrak: false, souvenir: false, image: 'https://raw.githubusercontent.com/steamdatabase/gametracking-csgo/108f1682bf7eebd0ca4e6e5f0e7f6f1f2f8e6d4e/csgo/pak01_dir/resource/flash/econ/default_generated/weapon_m4a1_silencer_cu_m4a1s_cyrex_light_png.png', seller: 'demo_seller_c', available: true, note: 'Imagem de referência pública; item de demonstração.' },
  { id: 'demo-glove-01', name: 'Sport Gloves | Nocts', category: 'Luvas', exterior: 'Field-Tested', floatValue: 0.267891, priceBrl: 1240.0, statTrak: false, souvenir: false, image: 'https://raw.githubusercontent.com/steamdatabase/gametracking-csgo/108f1682bf7eebd0ca4e6e5f0e7f6f1f2f8e6d4e/csgo/pak01_dir/resource/flash/econ/default_generated/sporty_gloves_sporty_jaguar_light_png.png', seller: 'demo_seller_b', available: false, note: 'Imagem de referência pública; item de demonstração (indisponível).' },
  { id: 'demo-deagle-01', name: 'Desert Eagle | Trigger Discipline', category: 'Pistolas', exterior: 'Minimal Wear', floatValue: 0.112204, priceBrl: 19.9, statTrak: true, souvenir: false, image: 'https://raw.githubusercontent.com/steamdatabase/gametracking-csgo/108f1682bf7eebd0ca4e6e5f0e7f6f1f2f8e6d4e/csgo/pak01_dir/resource/flash/econ/default_generated/weapon_deagle_aa_trigger_discipline_light_png.png', seller: 'demo_seller_c', available: true, note: 'Imagem de referência pública; item de demonstração.' },
  { id: 'demo-knife-01', name: '★ Navaja Knife | Doppler', category: 'Facas', exterior: 'Factory New', floatValue: 0.009842, priceBrl: 980.0, statTrak: false, souvenir: false, image: 'https://raw.githubusercontent.com/steamdatabase/gametracking-csgo/108f1682bf7eebd0ca4e6e5f0e7f6f1f2f8e6d4e/csgo/pak01_dir/resource/flash/econ/default_generated/weapon_knife_gypsy_jackknife_am_ruby_marbleized_light_png.png', seller: 'demo_seller_a', available: true, note: 'Imagem de referência pública; item de demonstração.' },
  { id: 'demo-mp9-01', name: 'MP9 | Hydra', category: 'Outros', exterior: 'Well-Worn', floatValue: 0.401122, priceBrl: 34.0, statTrak: false, souvenir: false, image: 'https://raw.githubusercontent.com/steamdatabase/gametracking-csgo/108f1682bf7eebd0ca4e6e5f0e7f6f1f2f8e6d4e/csgo/pak01_dir/resource/flash/econ/default_generated/weapon_mp9_cu_mp9_hydra_light_png.png', seller: 'demo_seller_c', available: true, note: 'Imagem de referência pública; item de demonstração.' },
];
const CATEGORIES: Array<'Todos' | Category> = ['Todos', 'Rifles', 'Pistolas', 'Snipers', 'Luvas', 'Facas', 'Outros'];
const fmtBRL = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const fmtFloat = (n: number) => n.toFixed(6);
function escapeHtml(s: string): string { return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)); }
function getRoute(): { path: string; params: URLSearchParams } {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  return { path: pathPart.startsWith('/') ? pathPart : `/${pathPart}`, params: new URLSearchParams(queryPart || '') };
}
function navigate(path: string) { location.hash = path; }

type AppConfig = { apiBaseUrl: string };
const CONFIG_KEY = 'elitefloat_config_v1';
const DEFAULT_CONFIG: AppConfig = { apiBaseUrl: '' };
function loadConfig(): AppConfig {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (!raw) return { ...DEFAULT_CONFIG };
    const parsed = JSON.parse(raw) as Partial<AppConfig>;
    return { apiBaseUrl: typeof parsed.apiBaseUrl === 'string' ? parsed.apiBaseUrl.trim().replace(/\/+$/, '') : '' };
  } catch { return { ...DEFAULT_CONFIG }; }
}
function saveConfig(cfg: AppConfig) { localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg)); }
function getApiBase(): string { return loadConfig().apiBaseUrl; }
async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const base = getApiBase();
  if (!base) throw new Error('API não configurada');
  const res = await fetch(`${base}${path}`, { credentials: 'include', ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API ${res.status}: ${text || res.statusText}`);
  }
  return res.json() as Promise<T>;
}

function layout(content: string, active: string): string {
  const nav = [
    { href: '#/', label: 'Início', key: 'home' },
    { href: '#/marketplace', label: 'Marketplace', key: 'marketplace' },
    { href: '#/como-comprar', label: 'Como comprar', key: 'buy' },
    { href: '#/como-vender', label: 'Como vender', key: 'sell' },
    { href: '#/transparencia', label: 'Transparência', key: 'transparency' },
    { href: '#/ajuda', label: 'Ajuda', key: 'help' },
    { href: '#/configuracoes', label: 'Configurações', key: 'settings' },
  ];
  const api = getApiBase();
  const navLinks = nav.map((n) => `<a href="${n.href}" ${active === n.key ? 'aria-current="page"' : ''}>${n.label}</a>`).join('');
  return `
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="#/" aria-label="EliteFloat início"><span class="brand-mark">EF</span><span class="brand-name">EliteFloat</span></a>
      <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mainNav" aria-label="Abrir menu"><span></span></button>
      <nav class="main-nav" id="mainNav" aria-label="Principal">${navLinks}</nav>
      <div class="header-actions"><a class="btn btn-secondary btn-sm" href="#/conta" title="Área da conta (requer backend)">Entrar</a></div>
    </div>
  </header>
  <main id="main-content">${content}</main>
  <footer class="site-footer"><div class="container">
    <div class="footer-grid">
      <div class="footer-brand"><div class="brand"><span class="brand-mark">EF</span><span class="brand-name">EliteFloat</span></div><p>Marketplace independente de itens de CS2. Transparência na taxa, clareza na operação e segurança como base.</p></div>
      <div class="footer-cols">
        <div class="footer-col"><h3>Plataforma</h3><a href="#/marketplace">Marketplace</a><a href="#/como-comprar">Como comprar</a><a href="#/como-vender">Como vender</a></div>
        <div class="footer-col"><h3>Confiança</h3><a href="#/transparencia">Transparência</a><a href="#/ajuda">Central de ajuda</a><a href="#/configuracoes">Configurações</a></div>
        <div class="footer-col"><h3>Status</h3><span class="badge-status"><span class="badge-dot ${api ? 'ok' : ''}"></span>${api ? 'API configurada' : 'API: não configurada (modo demo)'}</span><p class="small muted" style="margin-top:10px">${api ? `Endpoint: ${escapeHtml(api)}` : 'Configure a URL da API em Configurações para conectar o servidor online.'}</p></div>
      </div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} EliteFloat. Projeto em desenvolvimento.</span><span>Taxa: 5% (95% ao vendedor) — cálculo oficial no backend.</span></div>
  </div></footer>`;
}

function itemCard(item: Item): string {
  return `<article class="card">
    <a href="#/item/${encodeURIComponent(item.id)}" aria-label="Ver ${escapeHtml(item.name)}">
      <div class="card-media"><span class="card-badge">${escapeHtml(item.category)}</span><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" /></div>
    </a>
    <div class="card-body">
      <div class="card-type">${escapeHtml(item.exterior)}</div>
      <a href="#/item/${encodeURIComponent(item.id)}"><h3 class="card-title">${escapeHtml(item.name)}</h3></a>
      <div class="card-meta">
        <span class="pill">Float ${fmtFloat(item.floatValue)}</span>
        ${item.statTrak ? '<span class="pill">StatTrak</span>' : ''}
        ${item.souvenir ? '<span class="pill">Souvenir</span>' : ''}
        ${!item.available ? '<span class="pill">Indisponível (demo)</span>' : ''}
      </div>
      <div class="card-footer">
        <div><div class="price">${fmtBRL(item.priceBrl)}</div><div class="price-sub">Vendedor recebe ${fmtBRL(item.priceBrl * 0.95)} (95%)</div></div>
        <a class="btn btn-secondary btn-sm" href="#/item/${encodeURIComponent(item.id)}">Detalhes</a>
      </div>
    </div>
  </article>`;
}

function homePage(): string {
  const featured = DEMO_ITEMS.filter((i) => i.available).slice(0, 4);
  return `
  <section class="hero"><div class="container hero-grid">
    <div>
      <p class="eyebrow">Marketplace de CS2</p>
      <h1>Compre e venda skins com taxa clara.</h1>
      <p class="hero-lead">A EliteFloat foi desenhada para operar com transparência: 95% do valor da venda para o vendedor e 5% para a plataforma. Sem promessa vazia — só o que dá para sustentar.</p>
      <div class="hero-actions"><a class="btn btn-primary" href="#/marketplace">Explorar marketplace</a><a class="btn btn-secondary" href="#/transparencia">Ver política de taxa</a></div>
      <p class="hero-note">Aviso: o catálogo usa <strong>dados de demonstração local</strong> (sem integração Steam/pagamento real). Integrações reais dependem de backend e credenciais.</p>
    </div>
    <div class="hero-panel" aria-label="Exemplo de comissão">
      <h2>Exemplo de comissão (5%)</h2>
      <div class="fee-rows">
        <div class="fee-row"><span>Preço de venda</span><strong>${fmtBRL(100)}</strong></div>
        <div class="fee-row"><span>Vendedor recebe (95%)</span><strong>${fmtBRL(95)}</strong></div>
        <div class="fee-row"><span>Taxa EliteFloat (5%)</span><strong>${fmtBRL(5)}</strong></div>
      </div>
      <div class="fee-total fee-row"><span>Regra</span><strong>Calculada no backend</strong></div>
      <p class="fee-disclaimer">Cálculo final considera valor bruto e custos explicitamente informados. Sem taxa escondida. Transações históricas preservam a taxa aplicada.</p>
    </div>
  </div></section>
  <section class="section"><div class="container"><div class="stats-grid">
    <div class="stat-card"><span class="stat-label">Taxa da plataforma</span><div class="stat-value">5%</div><div class="stat-meta">95% destinado ao vendedor</div></div>
    <div class="stat-card"><span class="stat-label">Integração Steam</span><div class="stat-value">Pendente</div><div class="stat-meta">OpenID/inventário/trade via backend</div></div>
    <div class="stat-card"><span class="stat-label">Pagamentos</span><div class="stat-value">Pendente</div><div class="stat-meta">Provider configurável (webhook verificado)</div></div>
    <div class="stat-card"><span class="stat-label">Frontend</span><div class="stat-value">Estático</div><div class="stat-meta">Publicável no GitHub Pages</div></div>
  </div></div></section>
  <section class="section" style="padding-top:0"><div class="container">
    <div class="section-header"><div><p class="eyebrow">Demonstração</p><h2>Itens em destaque</h2><p>Exemplos visuais para validar layout e fluxo. Não são anúncios reais.</p></div><a class="btn btn-secondary" href="#/marketplace">Ver todos</a></div>
    <div class="catalog-grid">${featured.map(itemCard).join('')}</div>
  </div></section>
  <section class="section" style="padding-top:0"><div class="container">
    <div class="section-header"><div><p class="eyebrow">Como funciona</p><h2>Fluxo simples, regras explícitas.</h2><p>O frontend mostra o fluxo; a validação real pertence ao backend.</p></div></div>
    <div class="info-grid">
      <div class="info-card"><div class="step-num">1</div><h3>Conecte a Steam</h3><p>Login por OpenID no domínio oficial da Steam. A EliteFloat nunca pede senha, Steam Guard ou códigos.</p></div>
      <div class="info-card"><div class="step-num">2</div><h3>Anuncie ou compre</h3><p>O vendedor define o preço e vê a taxa antes de publicar. O comprador vê o valor final antes de confirmar.</p></div>
      <div class="info-card"><div class="step-num">3</div><h3>Conclusão com rastreio</h3><p>Pagamento, negociação e entrega precisam ser confirmados pelo backend antes de liberar valores ao vendedor.</p></div>
    </div>
  </div></section>`;
}

interface Filters { q: string; cat: string; sort: string; avail: string; maxPrice: string; }
function readFilters(params: URLSearchParams): Filters {
  return { q: (params.get('q') || '').trim(), cat: params.get('cat') || 'Todos', sort: params.get('sort') || 'relevance', avail: params.get('avail') || 'all', maxPrice: params.get('max') || '' };
}
function applyFilters(items: Item[], f: Filters): Item[] {
  let out = [...items];
  if (f.q) { const q = f.q.toLowerCase(); out = out.filter((i) => `${i.name} ${i.category} ${i.exterior} ${i.seller}`.toLowerCase().includes(q)); }
  if (f.cat && f.cat !== 'Todos') out = out.filter((i) => i.category === f.cat);
  if (f.avail === 'available') out = out.filter((i) => i.available);
  if (f.avail === 'unavailable') out = out.filter((i) => !i.available);
  const max = Number(f.maxPrice);
  if (f.maxPrice && Number.isFinite(max) && max > 0) out = out.filter((i) => i.priceBrl <= max);
  switch (f.sort) {
    case 'price-asc': out.sort((a, b) => a.priceBrl - b.priceBrl); break;
    case 'price-desc': out.sort((a, b) => b.priceBrl - a.priceBrl); break;
    case 'float-asc': out.sort((a, b) => a.floatValue - b.floatValue); break;
    case 'float-desc': out.sort((a, b) => b.floatValue - a.floatValue); break;
  }
  return out;
}

function marketplacePage(params: URLSearchParams): string {
  const f = readFilters(params);
  const items = applyFilters(DEMO_ITEMS, f);
  const options = CATEGORIES.map((c) => `<option value="${escapeHtml(c)}" ${f.cat === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('');
  return `
  <section class="page-hero"><div class="container"><p class="eyebrow">Marketplace</p><h1>Catálogo de skins</h1><p>Filtros e busca funcionam localmente sobre dados de demonstração. Anúncios reais só existirão quando a API + Steam + pagamentos estiverem integrados.</p></div></section>
  <section class="section" style="padding-top:24px"><div class="container">
    <div class="notice" style="margin-bottom:20px"><strong>Dados de demonstração:</strong> nenhum item abaixo é anúncio real, não há cobrança, não há trade Steam e não há saldo. Objetivo: validar UI/fluxo.</div>
    <form id="filterForm" class="toolbar" aria-label="Filtros do catálogo">
      <div class="field"><label for="q">Buscar</label><input id="q" name="q" type="search" placeholder="Nome, categoria..." value="${escapeHtml(f.q)}" /></div>
      <div class="field"><label for="cat">Categoria</label><select id="cat" name="cat">${options}</select></div>
      <div class="field"><label for="sort">Ordenar</label><select id="sort" name="sort">
        <option value="relevance" ${f.sort === 'relevance' ? 'selected' : ''}>Padrão</option>
        <option value="price-asc" ${f.sort === 'price-asc' ? 'selected' : ''}>Preço: menor</option>
        <option value="price-desc" ${f.sort === 'price-desc' ? 'selected' : ''}>Preço: maior</option>
        <option value="float-asc" ${f.sort === 'float-asc' ? 'selected' : ''}>Float: menor</option>
        <option value="float-desc" ${f.sort === 'float-desc' ? 'selected' : ''}>Float: maior</option>
      </select></div>
      <div class="field"><label for="avail">Disponibilidade</label><select id="avail" name="avail">
        <option value="all" ${f.avail === 'all' ? 'selected' : ''}>Todos</option>
        <option value="available" ${f.avail === 'available' ? 'selected' : ''}>Disponíveis</option>
        <option value="unavailable" ${f.avail === 'unavailable' ? 'selected' : ''}>Indisponíveis</option>
      </select></div>
      <div class="field"><label for="max">Preço máx. (R$)</label><input id="max" name="max" type="number" min="0" step="1" placeholder="Ex.: 200" value="${escapeHtml(f.maxPrice)}" /></div>
    </form>
    <div class="toolbar-meta"><span class="small muted">${items.length} item(ns) encontrado(s) (demonstração).</span><button class="btn btn-ghost btn-sm" id="clearFilters" type="button">Limpar filtros</button></div>
    ${items.length ? `<div class="catalog-grid">${items.map(itemCard).join('')}</div>` : `<div class="empty-state"><h3>Nenhum item encontrado</h3><p>Ajuste os filtros ou limpe a busca para ver os itens de demonstração.</p></div>`}

    <div class="hero-panel" style="margin-top:24px; max-width:900px">
      <h2>Preços ao vivo (Steam Market)</h2>
      <p class="small muted" style="margin-bottom:14px">Fonte: <code>steamcommunity.com/market/priceoverview</code> (público, sem chave). Carregado via backend com cache.</p>
      <div id="steamFeatured" class="stack"><p class="small muted">Carregando...</p></div>
    </div>

    <div class="hero-panel" style="margin-top:24px; max-width:900px">
      <h2>Pedido online (tempo real via API)</h2>
      <p class="small muted" style="margin-bottom:14px">Envie um pedido de compra/venda para o servidor. Funciona quando a API está configurada em <a href="#/configuracoes">Configurações</a>. No servidor atual (scaffold) os pedidos ficam em memória (não persistentes) e são transmitidos por SSE.</p>
      <form id="intentForm" class="toolbar" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:12px">
        <div class="field"><label for="intentType">Tipo</label><select id="intentType" name="type"><option value="WANT_TO_BUY">Quero comprar</option><option value="WANT_TO_SELL">Quero vender</option></select></div>
        <div class="field"><label for="intentItem">Skin/item</label><input id="intentItem" name="itemName" maxlength="120" placeholder="Ex.: AWP | Atheris" required /></div>
        <div class="field"><label for="intentPrice">Preço máx. (R$)</label><input id="intentPrice" name="maxPrice" type="number" min="0" step="0.01" placeholder="Opcional" /></div>
        <div class="field" style="display:flex;align-items:end"><button class="btn btn-primary" type="submit">Enviar pedido</button></div>
      </form>
      <p id="intentMsg" class="small muted" aria-live="polite" style="min-height:1.2em"></p>
      <div id="intentList" class="stack" style="margin-top:10px"></div>
    </div>
  </div></section>`;
}

function itemPage(id: string): string {
  const item = DEMO_ITEMS.find((i) => i.id === id);
  if (!item) return `<section class="section"><div class="container"><div class="empty-state"><h3>Item não encontrado</h3><p>O item solicitado não existe no catálogo de demonstração.</p><p style="margin-top:16px"><a class="btn btn-secondary" href="#/marketplace">Voltar ao marketplace</a></p></div></div></section>`;
  const fee = item.priceBrl * 0.05; const seller = item.priceBrl - fee;
  return `
  <section class="section"><div class="container">
    <p class="small muted" style="margin-bottom:18px"><a href="#/marketplace">← Voltar ao marketplace</a></p>
    <div class="detail-layout">
      <div class="detail-media"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" /></div>
      <div class="detail-body">
        <p class="eyebrow">${escapeHtml(item.category)} · Demonstração</p>
        <h1>${escapeHtml(item.name)}</h1>
        <p class="muted">${escapeHtml(item.exterior)} · Float ${fmtFloat(item.floatValue)}</p>
        <div class="detail-price">${fmtBRL(item.priceBrl)}</div>
        <p class="small muted">Preço bruto de demonstração. Custos de pagamento/saque podem ser separados quando houver provedor real.</p>
        <dl class="detail-kv">
          <dt>Vendedor recebe (95%)</dt><dd>${fmtBRL(seller)}</dd>
          <dt>Taxa EliteFloat (5%)</dt><dd>${fmtBRL(fee)}</dd>
          <dt>Float</dt><dd>${fmtFloat(item.floatValue)}</dd>
          <dt>Exterior</dt><dd>${escapeHtml(item.exterior)}</dd>
          <dt>StatTrak</dt><dd>${item.statTrak ? 'Sim' : 'Não'}</dd>
          <dt>Souvenir</dt><dd>${item.souvenir ? 'Sim' : 'Não'}</dd>
          <dt>Vendedor</dt><dd>${escapeHtml(item.seller)} (demo)</dd>
          <dt>Disponibilidade</dt><dd>${item.available ? 'Disponível (demo)' : 'Indisponível (demo)'}</dd>
        </dl>
        <div class="notice"><strong>Preço Steam (real):</strong> <span id="steamPriceBox">Clique para carregar via API (priceoverview, sem chave).</span></div>
        <div class="detail-actions">
          <button class="btn btn-primary" id="demoBuyBtn" type="button">Comprar (demonstração)</button>
          <button class="btn btn-secondary" id="loadSteamPriceBtn" type="button" data-hash="${escapeHtml(item.name)}">Carregar preço Steam</button>
          <a class="btn btn-secondary" href="#/transparencia">Ver política de taxa</a>
        </div>
        <p id="demoBuyMsg" class="small muted" style="margin-top:14px; min-height:1.2em" aria-live="polite"></p>
      </div>
    </div>
  </div></section>`;
}

function transparencyPage(): string {
  return `
  <section class="page-hero"><div class="container"><p class="eyebrow">Transparência</p><h1>Taxa clara. Sem surpresa.</h1><p>A regra comercial da EliteFloat é simples: 95% para o vendedor e 5% para a plataforma, calculados no backend no momento da operação.</p></div></section>
  <section class="section" style="padding-top:24px"><div class="container stack">
    <div class="table-wrap"><table aria-label="Exemplos de comissão"><thead><tr><th>Preço de venda</th><th>Vendedor (95%)</th><th>EliteFloat (5%)</th></tr></thead><tbody>
      <tr><td>${fmtBRL(50)}</td><td>${fmtBRL(47.5)}</td><td>${fmtBRL(2.5)}</td></tr>
      <tr><td>${fmtBRL(100)}</td><td>${fmtBRL(95)}</td><td>${fmtBRL(5)}</td></tr>
      <tr><td>${fmtBRL(250)}</td><td>${fmtBRL(237.5)}</td><td>${fmtBRL(12.5)}</td></tr>
      <tr><td>${fmtBRL(1000)}</td><td>${fmtBRL(950)}</td><td>${fmtBRL(50)}</td></tr>
    </tbody></table></div>
    <div class="info-grid">
      <div class="info-card"><h3>O que é mostrado antes</h3><p>Preço bruto, taxa da plataforma, valor líquido estimado ao vendedor e custos adicionais separados (quando existirem).</p></div>
      <div class="info-card"><h3>O que não fazemos</h3><p>Não aplicar taxa escondida, não alterar transação histórica, não liberar saldo sem confirmação válida da operação.</p></div>
      <div class="info-card"><h3>Onde o cálculo acontece</h3><p>No backend. O frontend apenas exibe estimativas. O valor efetivo é registrado no ledger da transação.</p></div>
    </div>
    <div class="hero-panel" style="max-width:560px">
      <h2>Simulador (estimativa local)</h2>
      <div class="field" style="margin-bottom:14px"><label for="simPrice">Preço de venda (R$)</label><input id="simPrice" type="number" min="0" step="0.01" value="100" /></div>
      <div class="fee-rows">
        <div class="fee-row"><span>Vendedor recebe (95%)</span><strong id="simSeller">${fmtBRL(95)}</strong></div>
        <div class="fee-row"><span>Taxa EliteFloat (5%)</span><strong id="simFee">${fmtBRL(5)}</strong></div>
      </div>
      <p class="fee-disclaimer">Estimativa local no navegador. O valor oficial é calculado e registrado pelo backend.</p>
    </div>
  </div></section>`;
}

function howToBuyPage(): string {
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Como comprar</p><h1>Comprar com clareza.</h1><p>Fluxo planejado. A execução real depende de backend, pagamento e integração Steam.</p></div></section>
  <section class="section" style="padding-top:24px"><div class="container"><div class="info-grid">
    <div class="info-card"><div class="step-num">1</div><h3>Escolha o item</h3><p>Use busca e filtros para encontrar o anúncio. Confira preço, float, condição e disponibilidade.</p></div>
    <div class="info-card"><div class="step-num">2</div><h3>Confirme o valor</h3><p>Veja o preço e as condições antes de confirmar. Pagamento só é aceito após validação no backend.</p></div>
    <div class="info-card"><div class="step-num">3</div><h3>Receba com rastreio</h3><p>A negociação Steam e a entrega são verificadas antes de concluir a operação. Estados ficam registrados.</p></div>
  </div><div class="notice" style="margin-top:20px"><strong>Status atual:</strong> fluxo de compra real <strong>PENDENTE</strong> (requer API, provedor de pagamento e integração Steam operacional).</div></div></section>`;
}
function howToSellPage(): string {
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Como vender</p><h1>Venda com taxa previsível.</h1><p>Você anuncia, define o preço e vê o valor líquido estimado antes de publicar.</p></div></section>
  <section class="section" style="padding-top:24px"><div class="container"><div class="info-grid">
    <div class="info-card"><div class="step-num">1</div><h3>Conecte sua Steam</h3><p>Autenticação via OpenID oficial. O backend valida a identidade e associa o SteamID à sua conta.</p></div>
    <div class="info-card"><div class="step-num">2</div><h3>Selecione o item</h3><p>O inventário é consultado/sincronizado pelo backend. Só itens elegíveis e validados podem ser anunciados.</p></div>
    <div class="info-card"><div class="step-num">3</div><h3>Receba 95%</h3><p>Após pagamento confirmado e entrega verificada, o valor líquido é creditado conforme regras do ledger.</p></div>
  </div><div class="notice" style="margin-top:20px"><strong>Status atual:</strong> login Steam, inventário, anúncio real e carteira <strong>PENDENTES</strong> (backend/credenciais não configurados).</div></div></section>`;
}
function helpPage(): string {
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Central de ajuda</p><h1>Ajuda e status do projeto</h1><p>Informações objetivas sobre o que já existe e o que depende de integração.</p></div></section>
  <section class="section" style="padding-top:24px"><div class="container"><div class="info-grid">
    <div class="info-card"><h3>O que já funciona</h3><p>Frontend estático responsivo, navegação, catálogo de demonstração com busca/filtros/ordenação e cálculo estimado de taxa 95/5.</p></div>
    <div class="info-card"><h3>O que ainda não funciona</h3><p>Login Steam real, inventário real, anúncios reais, pagamentos, carteira/ledger em produção, trade offers e painel administrativo operacional.</p></div>
    <div class="info-card"><h3>Por quê?</h3><p>Essas operações exigem backend, banco, segredos e integrações externas (Steam/provedor de pagamento) configurados com segurança.</p></div>
  </div></div></section>`;
}
function accountPage(): string {
  const base = getApiBase();
  const loginHref = base ? `${base}/api/auth/steam` : '#/configuracoes';
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Conta</p><h1>Área da conta</h1><p>Login Steam usa OpenID oficial (backend). Carteira/negociação real ainda dependem de módulos pendentes.</p></div></section>
  <section class="section" style="padding-top:24px"><div class="container stack">
    <div class="info-grid">
      <div class="info-card"><h3>Entrar com Steam</h3><p>OpenID oficial da Steam (sem senha/Steam Guard coletados pela EliteFloat). Requer API configurada.</p>
        <p style="margin-top:12px"><a class="btn btn-primary btn-sm" href="${escapeHtml(loginHref)}">Entrar com Steam</a> <button class="btn btn-secondary btn-sm" id="logoutBtn" type="button">Sair</button></p>
        <p id="authMe" class="small muted" style="margin-top:10px">Verificando sessão...</p></div>
      <div class="info-card"><h3>Minha carteira</h3><p>Saldo disponível/pendente/reservado, histórico e saques dependem do ledger no backend. Sem dados fictícios aqui.</p></div>
      <div class="info-card"><h3>Status da conexão</h3><p id="accountApiStatus" class="small muted">Verificando...</p></div>
    </div>
    <div class="hero-panel" style="max-width:900px">
      <h2>Criar anúncio (DEMO online)</h2>
      <p class="small muted" style="margin-bottom:14px">Sem Steam/auth real: envia um anúncio demo para a API configurada (in-memory). Serve para validar o servidor online e o fluxo básico.</p>
      <form id="listingForm" class="toolbar" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:12px">
        <div class="field"><label for="lName">Nome</label><input id="lName" required maxlength="120" placeholder="AK-47 | Slate" /></div>
        <div class="field"><label for="lCat">Categoria</label><select id="lCat"><option>Rifles</option><option>Pistolas</option><option>Snipers</option><option>Luvas</option><option>Facas</option><option>Outros</option></select></div>
        <div class="field"><label for="lPrice">Preço (R$)</label><input id="lPrice" type="number" min="1" step="0.01" required placeholder="100.00" /></div>
        <div class="field" style="display:flex;align-items:end"><button class="btn btn-primary" type="submit">Publicar demo</button></div>
      </form>
      <p id="listingMsg" class="small muted" aria-live="polite"></p>
    </div>
  </div></section>`;
}

function settingsPage(): string {
  const cfg = loadConfig();
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Configurações</p><h1>Configurações do site</h1><p>Tudo aqui fica salvo no seu navegador (localStorage). Sem .env, sem editar arquivo, sem novo deploy.</p></div></section>
  <section class="section" style="padding-top:24px"><div class="container stack">
    <div class="hero-panel" style="max-width:760px">
      <h2>Servidor / API online</h2>
      <p class="small muted" style="margin-bottom:14px">Cole a URL base do backend EliteFloat (ex.: <code>http://localhost:4000</code> ou <code>https://sua-api.exemplo.com</code>). Deixe vazio para usar modo demo local.</p>
      <div class="field" style="margin-bottom:14px"><label for="apiBaseUrl">URL da API</label><input id="apiBaseUrl" type="url" placeholder="https://sua-api.exemplo.com" value="${escapeHtml(cfg.apiBaseUrl)}" /></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-primary" id="saveSettingsBtn" type="button">Salvar</button>
        <button class="btn btn-secondary" id="testApiBtn" type="button">Testar conexão</button>
        <button class="btn btn-ghost" id="clearSettingsBtn" type="button">Usar modo demo</button>
      </div>
      <p id="settingsMsg" class="small muted" style="margin-top:14px; min-height:1.2em" aria-live="polite"></p>
    </div>
    <div class="info-grid">
      <div class="info-card"><h3>Como fica online de verdade</h3><p>O frontend (GitHub Pages) é estático. Para mercado real entre usuários, hospede o <code>backend/</code> em um servidor (Docker/VPS/Render/Fly/Railway) e cole a URL aqui. O backend já expõe API + SSE.</p></div>
      <div class="info-card"><h3>Sem .env no site</h3><p>A configuração fica no navegador e vale na hora. Você pode trocar a API sem rebuild/deploy.</p></div>
      <div class="info-card"><h3>Segurança</h3><p>Não coloque segredos aqui. Tokens/chaves privadas ficam só no servidor. A URL da API é informação de conexão.</p></div>
    </div>
  </div></section>`;
}
function notFoundPage(): string {
  return `<section class="section"><div class="container"><div class="empty-state"><h3>Página não encontrada</h3><p>A rota solicitada não existe.</p><p style="margin-top:16px"><a class="btn btn-secondary" href="#/">Ir para o início</a></p></div></div></section>`;
}

let eventsSource: EventSource | null = null;
function stopEvents() { if (eventsSource) { eventsSource.close(); eventsSource = null; } }
function startEvents() {
  stopEvents();
  const base = getApiBase();
  if (!base) return;
  try {
    eventsSource = new EventSource(`${base}/api/events`);
    eventsSource.addEventListener('market.intent', () => { void loadIntents(); });
    eventsSource.addEventListener('hello', () => {
      const msg = document.getElementById('intentMsg');
      if (msg && !msg.textContent) msg.textContent = 'Conectado ao servidor em tempo real (SSE).';
    });
    eventsSource.onerror = () => {
      const msg = document.getElementById('intentMsg');
      if (msg) msg.textContent = 'Conexão SSE perdida (tentando reconectar...).';
    };
  } catch { /* ignore */ }
}

async function loadSteamFeatured(): Promise<void> {
  const box = document.getElementById('steamFeatured');
  if (!box) return;
  const base = getApiBase();
  if (!base) { box.innerHTML = '<p class="small muted">Configure a API em Configurações para carregar preços reais da Steam.</p>'; return; }
  box.innerHTML = '<p class="small muted">Consultando Steam market (pode levar alguns segundos no primeiro carregamento)...</p>';
  try {
    const d = await apiFetch<{ items: Array<any> }>('/api/steam/featured?appid=730&currency=7');
    const items = d.items || [];
    if (!items.length) { box.innerHTML = '<p class="small muted">Sem dados retornados.</p>'; return; }
    box.innerHTML = `<div class="table-wrap"><table aria-label="Preços Steam"><thead><tr><th>Item</th><th>Menor preço</th><th>Mediano</th><th>Volume 24h</th></tr></thead><tbody>
      ${items.map((it: any) => `<tr><td>${escapeHtml(String(it.market_hash_name || ''))}</td><td>${escapeHtml(String(it.lowest_price || (it.success ? '—' : 'erro')))}</td><td>${escapeHtml(String(it.median_price || '—'))}</td><td>${escapeHtml(String(it.volume || '—'))}</td></tr>`).join('')}
    </tbody></table></div><p class="small muted" style="margin-top:8px">Fonte: Steam Community Market (priceoverview). Cache no backend para respeitar rate limit.</p>`;
  } catch (e) {
    box.innerHTML = `<p class="small muted">Falha ao carregar preços da Steam: ${escapeHtml((e as Error).message)}</p>`;
  }
}

async function loadIntents(): Promise<void> {
  const base = getApiBase();
  const box = document.getElementById('intentList');
  if (!box) return;
  if (!base) { box.innerHTML = '<p class="small muted">Modo demo local: conecte uma API para ver/enviar pedidos online.</p>'; return; }
  try {
    const data = await apiFetch<{ items: Array<{ id: string; type: string; itemName: string; maxPriceCents?: number; createdAt: string; source: string }> }>('/api/marketplace/intents');
    const items = data.items || [];
    if (!items.length) { box.innerHTML = '<p class="small muted">Nenhum pedido ainda. Envie o primeiro.</p>'; return; }
    box.innerHTML = items.slice(0, 10).map((it) => `
      <div class="notice" style="padding:10px 12px">
        <strong>${it.type === 'WANT_TO_BUY' ? 'Compra' : 'Venda'}:</strong> ${escapeHtml(it.itemName)}
        ${typeof it.maxPriceCents === 'number' ? ` · até ${fmtBRL(it.maxPriceCents / 100)}` : ''}
        <span class="small muted"> · ${new Date(it.createdAt).toLocaleString('pt-BR')} · ${escapeHtml(it.source)}</span>
      </div>`).join('');
  } catch (e) {
    box.innerHTML = `<p class="small muted">Não foi possível carregar pedidos: ${escapeHtml((e as Error).message)}</p>`;
  }
}

async function hydrateMarketplaceFromApi(): Promise<void> {
  const { path, params } = getRoute();
  if (path !== '/marketplace') return;
  const base = getApiBase();
  if (!base) return; // demo mode
  const meta = document.querySelector('.toolbar-meta .small');
  if (meta) meta.textContent = 'Carregando da API...';
  try {
    const f = readFilters(params);
    const qs = new URLSearchParams();
    if (f.q) qs.set('q', f.q);
    if (f.cat && f.cat !== 'Todos') qs.set('category', f.cat);
    if (f.avail === 'available') qs.set('status', 'ACTIVE');
    if (f.avail === 'unavailable') qs.set('status', 'UNAVAILABLE');
    if (f.maxPrice) { const n = Number(f.maxPrice); if (Number.isFinite(n) && n > 0) qs.set('maxPriceCents', String(Math.round(n * 100))); }
    const sortMap: Record<string,string> = { 'price-asc': 'price_asc', 'price-desc': 'price_desc', 'float-asc': 'float_asc', 'float-desc': 'float_desc' };
    if (sortMap[f.sort]) qs.set('sort', sortMap[f.sort]);
    const data = await apiFetch<{ source?: string; count?: number; items: Array<any> }>(`/api/marketplace/listings${qs.toString() ? `?${qs}` : ''}`);
    const items: Item[] = (data.items || []).map((i: any) => ({
      id: String(i.id),
      name: String(i.name),
      category: (i.category || 'Outros') as Category,
      exterior: String(i.exterior || '') as Exterior,
      floatValue: Number(i.floatValue || 0),
      priceBrl: Number(i.priceCents || 0) / 100,
      statTrak: Boolean(i.statTrak),
      souvenir: Boolean(i.souvenir),
      image: `https://community.cloudflare.steamstatic.com/economy/image/class/730/${encodeURIComponent(String(i.classId || ''))}/360fx360f`,
      seller: String(i.seller || 'seller'),
      available: i.status === 'ACTIVE',
      note: String(i.source || 'API'),
    }));
    // For demo server items we don't have image URLs; keep local demo images when IDs match.
    for (const it of items) {
      const local = DEMO_ITEMS.find((d) => d.id === it.id);
      if (local) it.image = local.image;
    }
    const container = document.querySelector('.catalog-grid') || document.querySelector('.empty-state');
    if (container) {
      if (items.length) {
        const grid = document.createElement('div');
        grid.className = 'catalog-grid';
        grid.innerHTML = items.map(itemCard).join('');
        container.replaceWith(grid);
      } else {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.innerHTML = '<h3>Nenhum item encontrado</h3><p>A API respondeu, mas não há itens para os filtros atuais.</p>';
        container.replaceWith(empty);
      }
    }
    if (meta) meta.textContent = `${items.length} item(ns) da API (${escapeHtml(String(data.source || 'online'))}).`;
    const notice = document.querySelector('.notice');
    if (notice) notice.innerHTML = `<strong>Online (API):</strong> dados carregados de <code>${escapeHtml(base)}</code>. ${data.source === 'DEMO' ? 'O servidor ainda está servindo catálogo DEMO (sem DB real).' : ''}`;
  } catch (e) {
    if (meta) meta.textContent = `Falha ao carregar API (${(e as Error).message}). Mostrando demo local.`;
  }
}

function render(): void {
  stopEvents();
  const root = document.getElementById('app');
  if (!root) return;
  const { path, params } = getRoute();
  let content = '';
  let active = '';

  if (path === '/' || path === '') { content = homePage(); active = 'home'; }
  else if (path === '/marketplace') { content = marketplacePage(params); active = 'marketplace'; }
  else if (path.startsWith('/item/')) { content = itemPage(decodeURIComponent(path.replace('/item/', ''))); active = 'marketplace'; }
  else if (path === '/transparencia') { content = transparencyPage(); active = 'transparency'; }
  else if (path === '/como-comprar') { content = howToBuyPage(); active = 'buy'; }
  else if (path === '/como-vender') { content = howToSellPage(); active = 'sell'; }
  else if (path === '/ajuda') { content = helpPage(); active = 'help'; }
  else if (path === '/conta') { content = accountPage(); active = 'account'; }
  else if (path === '/configuracoes') { content = settingsPage(); active = 'settings'; }
  else { content = notFoundPage(); active = ''; }

  root.innerHTML = layout(content, active);
  bindEvents();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function bindEvents(): void {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle?.addEventListener('click', () => {
    const open = mainNav?.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  const filterForm = document.getElementById('filterForm') as HTMLFormElement | null;
  if (filterForm) {
    const update = () => {
      const fd = new FormData(filterForm);
      const next = new URLSearchParams();
      for (const [k, v] of fd.entries()) { const val = String(v).trim(); if (val && val !== 'Todos' && val !== 'all' && val !== 'relevance') next.set(k, val); }
      const qs = next.toString();
      navigate(`/marketplace${qs ? `?${qs}` : ''}`);
    };
    filterForm.addEventListener('input', (e) => { if ((e.target as HTMLElement).id === 'q') return; update(); });
    filterForm.addEventListener('change', update);
    filterForm.addEventListener('submit', (e) => { e.preventDefault(); update(); });
  }
  document.getElementById('clearFilters')?.addEventListener('click', () => navigate('/marketplace'));

  document.getElementById('demoBuyBtn')?.addEventListener('click', () => {
    const msg = document.getElementById('demoBuyMsg');
    if (msg) msg.textContent = 'Demonstração: nenhuma transação foi criada. Compra real requer backend, pagamento verificado e integração Steam.';
  });

  const loadSteamPriceBtn = document.getElementById('loadSteamPriceBtn') as HTMLButtonElement | null;
  const loadSteamPrice = async () => {
    const box = document.getElementById('steamPriceBox');
    const base = getApiBase();
    const hash = loadSteamPriceBtn?.dataset.hash || '';
    if (!box) return;
    if (!base) { box.textContent = 'Configure a API em Configurações para consultar o Steam Market.'; return; }
    if (!hash) { box.textContent = 'Nome do item indisponível.'; return; }
    box.textContent = 'Consultando Steam market priceoverview...';
    try {
      const d = await apiFetch<any>(`/api/steam/priceoverview?appid=730&currency=7&market_hash_name=${encodeURIComponent(hash)}`);
      if (d?.success) {
        const parts = [d.lowest_price ? `menor: ${d.lowest_price}` : null, d.median_price ? `mediano: ${d.median_price}` : null, d.volume ? `volume 24h: ${d.volume}` : null].filter(Boolean);
        box.textContent = parts.length ? parts.join(' · ') + (d.cached ? ' (cache)' : '') : 'Steam respondeu sem preço para este item.';
      } else {
        box.textContent = 'Steam não retornou preço para este item (success=false).';
      }
    } catch (e) {
      box.textContent = `Falha ao consultar Steam: ${(e as Error).message}`;
    }
  };
  loadSteamPriceBtn?.addEventListener('click', () => { void loadSteamPrice(); });
  // Auto-load on item page when API configured
  if (loadSteamPriceBtn && getApiBase()) { void loadSteamPrice(); }

  const simPrice = document.getElementById('simPrice') as HTMLInputElement | null;
  if (simPrice) {
    const sync = () => {
      const v = Number(simPrice.value);
      const gross = Number.isFinite(v) && v >= 0 ? v : 0;
      const seller = gross * 0.95; const fee = gross * 0.05;
      const s = document.getElementById('simSeller'); const f = document.getElementById('simFee');
      if (s) s.textContent = fmtBRL(seller); if (f) f.textContent = fmtBRL(fee);
    };
    simPrice.addEventListener('input', sync);
  }

  const saveSettingsBtn = document.getElementById('saveSettingsBtn');
  if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener('click', () => {
      const input = document.getElementById('apiBaseUrl') as HTMLInputElement | null;
      const msg = document.getElementById('settingsMsg');
      const value = (input?.value || '').trim().replace(/\/+$/, '');
      if (value) {
        try { const u = new URL(value); if (!['http:', 'https:'].includes(u.protocol)) throw new Error('bad'); }
        catch { if (msg) msg.textContent = 'URL inválida. Use http(s)://...'; return; }
      }
      saveConfig({ apiBaseUrl: value });
      if (msg) msg.textContent = value ? 'Salvo. O site vai usar essa API.' : 'Modo demo local ativado.';
      render();
    });
  }
  document.getElementById('clearSettingsBtn')?.addEventListener('click', () => {
    saveConfig({ apiBaseUrl: '' });
    const msg = document.getElementById('settingsMsg');
    if (msg) msg.textContent = 'Modo demo local ativado.';
    render();
  });
  document.getElementById('testApiBtn')?.addEventListener('click', async () => {
    const input = document.getElementById('apiBaseUrl') as HTMLInputElement | null;
    const msg = document.getElementById('settingsMsg');
    const value = (input?.value || '').trim().replace(/\/+$/, '');
    if (!value) { if (msg) msg.textContent = 'Informe uma URL para testar.'; return; }
    if (msg) msg.textContent = 'Testando conexão...';
    try {
      const res = await fetch(`${value}/api/health`);
      const data = await res.json();
      if (msg) msg.textContent = res.ok ? `Conectado: ${data.service || 'API'} (${data.status || 'ok'})` : `Falha: HTTP ${res.status}`;
    } catch (e) {
      if (msg) msg.textContent = `Falha ao conectar: ${(e as Error).message}`;
    }
  });

  const accountApiStatus = document.getElementById('accountApiStatus');
  if (accountApiStatus) {
    const base = getApiBase();
    if (!base) accountApiStatus.textContent = 'API não configurada (modo demo local). Vá em Configurações.';
    else {
      accountApiStatus.textContent = 'Testando API...';
      fetch(`${base}/api/health`).then(r => r.json()).then(d => { accountApiStatus.textContent = `Conectado: ${d.service || 'API'} (${d.status})`; }).catch((e) => { accountApiStatus.textContent = `Sem conexão: ${(e as Error).message}`; });
    }
  }

  const authMe = document.getElementById('authMe');
  if (authMe) {
    const base = getApiBase();
    if (!base) authMe.textContent = 'Configure a API para usar login Steam.';
    else {
      apiFetch<{ authenticated: boolean; user?: { steamId64: string; profileUrl: string } }>('/api/auth/me')
        .then((d) => { authMe.innerHTML = d.authenticated && d.user ? `Logado (SteamID64): <code>${escapeHtml(d.user.steamId64)}</code> · <a href="${escapeHtml(d.user.profileUrl)}" target="_blank" rel="noopener noreferrer">Perfil Steam</a>` : 'Não autenticado.'; })
        .catch((e) => { authMe.textContent = `Sessão não verificada: ${(e as Error).message}`; });
    }
  }
  document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    const msg = document.getElementById('authMe');
    try { await apiFetch('/api/auth/logout', { method: 'POST' }); if (msg) msg.textContent = 'Sessão encerrada.'; }
    catch (e) { if (msg) msg.textContent = `Falha ao sair: ${(e as Error).message}`; }
  });

  const listingForm = document.getElementById('listingForm') as HTMLFormElement | null;
  if (listingForm) {
    listingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('listingMsg');
      const base = getApiBase();
      if (!base) { if (msg) msg.textContent = 'Configure a API em Configurações para publicar online.'; return; }
      const name = (document.getElementById('lName') as HTMLInputElement).value.trim();
      const category = (document.getElementById('lCat') as HTMLSelectElement).value;
      const price = Number((document.getElementById('lPrice') as HTMLInputElement).value);
      if (!name || !Number.isFinite(price) || price <= 0) { if (msg) msg.textContent = 'Preencha nome e preço válidos.'; return; }
      if (msg) msg.textContent = 'Publicando...';
      try {
        await apiFetch('/api/marketplace/listings', { method: 'POST', body: JSON.stringify({ name, category, priceCents: Math.round(price * 100), exterior: 'Field-Tested', floatValue: 0.15, seller: 'demo_user' }) });
        if (msg) msg.textContent = 'Anúncio DEMO publicado no servidor em memória. Veja no Marketplace.';
        (document.getElementById('lName') as HTMLInputElement).value = '';
      } catch (err) { if (msg) msg.textContent = `Falha: ${(err as Error).message}`; }
    });
  }

  const steamFeatured = document.getElementById('steamFeatured');
  if (steamFeatured) { void loadSteamFeatured(); }

  const intentForm = document.getElementById('intentForm') as HTMLFormElement | null;
  if (intentForm) {
    intentForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('intentMsg');
      const base = getApiBase();
      if (!base) { if (msg) msg.textContent = 'Configure a URL da API em Configurações para enviar pedidos online.'; return; }
      const fd = new FormData(intentForm);
      const itemName = String(fd.get('itemName') || '').trim();
      const type = String(fd.get('type') || 'WANT_TO_BUY');
      const maxPrice = Number(fd.get('maxPrice'));
      const body: any = { type, itemName };
      if (Number.isFinite(maxPrice) && maxPrice > 0) body.maxPriceCents = Math.round(maxPrice * 100);
      if (msg) msg.textContent = 'Enviando...';
      try {
        await apiFetch('/api/marketplace/intents', { method: 'POST', body: JSON.stringify(body) });
        if (msg) msg.textContent = 'Pedido enviado ao servidor (demo in-memory).';
        (intentForm.querySelector('#intentItem') as HTMLInputElement | null)!.value = '';
        await loadIntents();
      } catch (err) {
        if (msg) msg.textContent = `Falha: ${(err as Error).message}`;
      }
    });
    loadIntents();
    startEvents();
  }

  // If API is configured, try to hydrate marketplace from server.
  hydrateMarketplaceFromApi();
}

window.addEventListener('hashchange', render);
render();
