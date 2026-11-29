// Semana 4: modo "o caixa confirma cada pedido" (mesa 4 pede, central mostra "Para aprovar"). Gera d-pedidos-aprovar.jpg e d-cardapio-aprovar.jpg.
const { chromium } = require('playwright');
const K = 'chamar-garcom:demo:v3', U = 'http://localhost:4177';
const hide = (p) => p.addStyleTag({ content: '.demo-banner{display:none!important}' });
const shot = async (p, n, w = 1600) => { await p.waitForTimeout(w); await hide(p); await p.screenshot({ path: n, type: 'jpeg', quality: 90 }); };
async function login(p) { await p.goto(U + '/admin/'); await p.waitForTimeout(1200); const b = p.getByText('Entrar na demonstração'); if (await b.count()) { await b.click(); await p.waitForTimeout(1200); } }
(async () => {
  const b = await chromium.launch();
  const mob = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); const p = await mob.newPage();
  await login(p);
  await p.evaluate((K) => { const d = JSON.parse(localStorage.getItem(K)); d.settings.demo.ordersApproval = true; localStorage.setItem(K, JSON.stringify(d)); }, K);
  const T = await p.evaluate((K) => Object.fromEntries(JSON.parse(localStorage.getItem(K)).tables.demo.map((t) => [t.number, t.token])), K);
  await p.goto(U + '/mesa.html?id=' + T[4]); await p.waitForTimeout(1500);
  await p.getByText('Ver cardápio e pedir').click(); await p.waitForTimeout(1200);
  await p.getByText('Casquinha de siri').first().click(); await p.waitForTimeout(800); await p.getByRole('button', { name: /Adicionar/ }).click(); await p.waitForTimeout(2600);
  await p.getByRole('button', { name: /Ver sacola/ }).click(); await p.waitForTimeout(1500);
  await p.getByRole('button', { name: /Enviar pedido/ }).click(); await shot(p, 'p-aguardando.jpg', 2600);
  const st = await p.evaluate((K) => localStorage.getItem(K), K);
  const dk = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 }); const q = await dk.newPage();
  await q.goto(U + '/admin/'); await q.evaluate(([K, s]) => localStorage.setItem(K, s), [K, st]); await login(q);
  await q.goto(U + '/admin/#/pedidos'); await shot(q, 'd-pedidos-aprovar.jpg', 1800);
  await q.goto(U + '/admin/#/cardapio'); await shot(q, 'd-cardapio-aprovar.jpg', 1500);
  await b.close(); console.log('ok');
})();
