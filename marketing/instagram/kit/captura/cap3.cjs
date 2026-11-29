// Semana 4: cardápio digital e pedidos (Bistrô do Porto, mesa 3). Gera p-*.jpg, d-pedidos.jpg, m-pedidos.jpg na pasta atual.
const { chromium } = require('playwright');
const K = 'chamar-garcom:demo:v3', U = 'http://localhost:4177';
const hide = (p) => p.addStyleTag({ content: '.demo-banner{display:none!important}' });
const shot = async (p, n, w = 1600) => { await p.waitForTimeout(w); await hide(p); await p.screenshot({ path: n, type: 'jpeg', quality: 90 }); };
const dump = (p) => p.evaluate((K) => localStorage.getItem(K), K), load = (p, s) => p.evaluate(([K, s]) => localStorage.setItem(K, s), [K, s]);
async function login(p) { await p.goto(U + '/admin/'); await p.waitForTimeout(1200); const b = p.getByText('Entrar na demonstração'); if (await b.count()) { await b.click(); await p.waitForTimeout(1200); } }
(async () => {
  const b = await chromium.launch();
  const mob = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); const p = await mob.newPage();
  await login(p);
  const T = await p.evaluate((K) => Object.fromEntries(JSON.parse(localStorage.getItem(K)).tables.demo.map((t) => [t.number, t.token])), K);
  await p.goto(U + '/mesa.html?id=' + T[3]); await shot(p, 'p-mesa.jpg');
  await p.getByText('Ver cardápio e pedir').click(); await shot(p, 'p-cardapio.jpg', 1200);
  await p.getByText('Moqueca de peixe').first().click(); await shot(p, 'p-item.jpg', 900);
  await p.getByRole('button', { name: /Adicionar/ }).click(); await p.waitForTimeout(600);
  await p.getByText('Chope').first().click(); await p.waitForTimeout(700); await p.locator('button').filter({ hasText: /^\+$/ }).last().click(); await p.waitForTimeout(300);
  await p.getByRole('button', { name: /Adicionar/ }).click(); await p.waitForTimeout(600); await shot(p, 'p-cardapio-sacola.jpg', 2600);
  await p.getByRole('button', { name: /Ver sacola/ }).click(); await shot(p, 'p-sacola.jpg', 2800);
  await p.getByRole('button', { name: /Enviar pedido/ }).click(); await shot(p, 'p-enviado.jpg', 2600);
  // central no computador
  const st = await dump(p);
  const dk = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 }); const q = await dk.newPage();
  await q.goto(U + '/admin/'); await load(q, st); await login(q);
  await q.goto(U + '/admin/#/pedidos'); await shot(q, 'd-pedidos.jpg', 1800);
  await q.goto(U + '/admin/#/cardapio'); await shot(q, 'd-cardapio2.jpg', 1500);
  // garçom no celular: aba Pedidos
  await p.goto(U + '/admin/#/pedidos'); await shot(p, 'm-pedidos.jpg', 1800);
  // marcar o pedido da mesa 3 como pronto (pela central) e ver no celular do cliente
  await q.goto(U + '/admin/#/pedidos'); await q.waitForTimeout(1500);
  const card = q.locator('article, li, div').filter({ hasText: /Pedido n.? ?4/ }).filter({ has: q.getByRole('button', { name: /Começar preparo/ }) }).last();
  await card.getByRole('button', { name: /Começar preparo/ }).click(); await q.waitForTimeout(800);
  const card2 = q.locator('article, li, div').filter({ hasText: /Pedido n.? ?4/ }).filter({ has: q.getByRole('button', { name: /Pronto/ }) }).last();
  await card2.getByRole('button', { name: /^.?Pronto$/ }).click(); await shot(q, 'd-pedidos-pronto.jpg', 1500);
  await load(p, await dump(q));
  await p.goto(U + '/mesa.html?id=' + T[3]); await p.waitForTimeout(1500); await p.getByText('Meus pedidos').click(); await shot(p, 'p-pronto.jpg', 1500);
  await b.close(); console.log('ok');
})();
