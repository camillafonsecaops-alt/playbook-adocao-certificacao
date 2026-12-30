'use strict';
// Barras horizontais em SVG, sem dependências: rótulo em toda barra, legenda de cor e ordem decrescente.
const CORES = { azul: '#3548D4', cinza: '#B4BCCB', vermelho: '#D9472B' };
const TINTA = '#1B2236', APOIO = '#667085';

function barras({ titulo, apoio, legenda, itens }) {
  const ordenados = [...itens].sort((a, b) => b.valor - a.valor);
  const x0 = 210, topo = 112, passo = 42, maximo = Math.max(...ordenados.map((i) => i.valor), 1);
  const altura = topo + ordenados.length * passo + 14;
  const texto = (x, y, tam, t, extra = '') => `<text x="${x}" y="${y}" font-size="${tam}" ${extra}>${t}</text>`;
  let x = 24;
  const leg = legenda.map(([cor, nome]) => {
    const g = `<rect x="${x}" y="78" width="12" height="12" rx="2" fill="${CORES[cor]}"/>` + texto(x + 18, 89, 13, nome, `fill="${TINTA}"`);
    x += 42 + nome.length * 7.4;
    return g;
  }).join('');
  const corpo = ordenados.map((i, k) => {
    const y = topo + k * passo, w = Math.max(3, (i.valor / maximo) * 340);
    return texto(x0 - 10, y + 20, 14, i.nome, `text-anchor="end" fill="${TINTA}"`)
      + `<rect x="${x0}" y="${y}" width="${w.toFixed(1)}" height="28" rx="3" fill="${CORES[i.cor || 'cinza']}"/>`
      + texto((x0 + w + 8).toFixed(1), y + 20, 14, i.rotulo, `font-weight="700" fill="${TINTA}"`);
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 ${altura}" font-family="Arial, sans-serif" role="img" aria-label="${titulo}"><rect width="740" height="${altura}" fill="#FFFFFF"/>`
    + texto(24, 34, 20, titulo, `font-weight="700" fill="${TINTA}"`) + texto(24, 58, 13, apoio, `fill="${APOIO}"`) + leg + corpo + '</svg>\n';
}

module.exports = { barras };
