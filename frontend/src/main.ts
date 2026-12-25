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

function layout(content: string, active: string): string {
  const nav = [
    { href: '#/', label: 'Início', key: 'home' },
    { href: '#/marketplace', label: 'Marketplace', key: 'marketplace' },
    { href: '#/como-comprar', label: 'Como comprar', key: 'buy' },
    { href: '#/como-vender', label: 'Como vender', key: 'sell' },
    { href: '#/transparencia', label: 'Transparência', key: 'transparency' },
    { href: '#/ajuda', label: 'Ajuda', key: 'help' },
  ];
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
        <div class="footer-col"><h3>Confiança</h3><a href="#/transparencia">Transparência</a><a href="#/ajuda">Central de ajuda</a><a href="#/conta">Minha conta</a></div>
        <div class="footer-col"><h3>Status</h3><span class="badge-status"><span class="badge-dot"></span>Backend: não conectado</span><p class="small muted" style="margin-top:10px">Frontend estático (GitHub Pages). Operações reais exigem API/infra configuradas.</p></div>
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
        <div class="notice"><strong>Ação bloqueada (sem backend):</strong> compra, reserva, pagamento, trade Steam e liberação de saldo exigem API autenticada e integrações configuradas. Este botão não executa transação real.</div>
        <div class="detail-actions">
          <button class="btn btn-primary" id="demoBuyBtn" type="button">Comprar (demonstração)</button>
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
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Conta</p><h1>Área da conta</h1><p>Esta área requer autenticação real via backend (Steam OpenID) e serviços protegidos.</p></div></section>
  <section class="section" style="padding-top:24px"><div class="container"><div class="info-grid">
    <div class="info-card"><h3>Entrar com Steam</h3><p>Será implementado pelo backend usando OpenID oficial. Nenhuma credencial Steam é coletada pela EliteFloat.</p><p style="margin-top:12px"><span class="badge-status"><span class="badge-dot"></span>Pendente (backend)</span></p></div>
    <div class="info-card"><h3>Minha carteira</h3><p>Saldo disponível/pendente/reservado, histórico e saques dependem do ledger no backend. Sem dados fictícios aqui.</p></div>
    <div class="info-card"><h3>Meus anúncios / negociações</h3><p>Serão carregados da API autenticada quando os módulos de marketplace/ordens estiverem implementados.</p></div>
  </div></div></section>`;
}
function notFoundPage(): string {
  return `<section class="section"><div class="container"><div class="empty-state"><h3>Página não encontrada</h3><p>A rota solicitada não existe.</p><p style="margin-top:16px"><a class="btn btn-secondary" href="#/">Ir para o início</a></p></div></div></section>`;
}

function render(): void {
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
}

window.addEventListener('hashchange', render);
render();
