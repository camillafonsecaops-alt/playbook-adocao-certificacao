'use strict';
const HOJE = '2026-06-30';
const m = (modulo, processo, minimoDePessoas, atualizadoEm) => ({ modulo, processo, minimoDePessoas, atualizadoEm, validadeDias: 180 });
const MODULOS = [
  m('ciclo-do-lead', 'Passagem de lead', 4, '2026-02-01'), m('previsao', 'Previsão de vendas', 3, '2026-05-20'),
  m('bastao', 'Passagem para o pós-venda', 3, '2026-01-10'), m('cadastro', 'Cadastro e qualidade de dados', 5, '2026-01-10'),
];
const c = (modulo, pessoas, data) => pessoas.map((p) => ({ modulo, pessoa: `Pessoa ${p}`, data, aprovado: true }));
const CERTIFICADOS = [
  ...c('ciclo-do-lead', [1, 2, 3], '2026-03-10'), ...c('previsao', [4, 5, 6], '2026-04-02'),
  ...c('bastao', [1, 7], '2026-03-15'), ...c('cadastro', [1, 2, 4, 5, 6, 8], '2026-04-20'),
];
const r = (...v) => Object.fromEntries(v.map((x, i) => [`P${i + 1}`, x]));
const PROVAS = [r(1, 1, 1, 1, 2), r(1, 1, 1, 0, 2), r(1, 1, 1, 0, 2), r(1, 1, 0, 0, 2), r(0, 1, 1, 0, 2), r(0, 1, 0, 1, 2), r(0, 1, 0, 1, 2), r(0, 0, 0, 1, 2), r(0, 1, 0, 1, 0)];
module.exports = { HOJE, MODULOS, CERTIFICADOS, PROVAS };
