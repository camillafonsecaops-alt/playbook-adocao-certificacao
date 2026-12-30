'use strict';
const { mkdirSync, writeFileSync } = require('node:fs');
const { barras } = require('./grafico');
const { coberturaPorProcesso, qualidadeDasPerguntas } = require('./certificacao');
const { HOJE, MODULOS, CERTIFICADOS, PROVAS } = require('./exemplo');
const cobertura = coberturaPorProcesso(MODULOS, CERTIFICADOS, HOJE);
console.table(cobertura);
console.table(qualidadeDasPerguntas(require('./modulos/ciclo-do-lead.json'), PROVAS));
mkdirSync('imagens', { recursive: true });
writeFileSync('imagens/cobertura.svg', barras({
  titulo: `${cobertura[0].processo} está sem ninguém com certificado válido`, apoio: 'Pessoas certificadas sobre o mínimo para o processo não parar. Dados fictícios.',
  legenda: [['vermelho', 'Descoberto'], ['cinza', 'Depende de poucos'], ['azul', 'Coberto']],
  itens: cobertura.map((x) => ({ nome: { 'Passagem para o pós-venda': 'Passagem ao pós-venda', 'Cadastro e qualidade de dados': 'Cadastro e dados' }[x.processo] || x.processo, valor: Math.round((x.prontos / x.precisa) * 100), rotulo: `${Math.round((x.prontos / x.precisa) * 100)}% (${x.prontos} de ${x.precisa})`, cor: x.prontos === 0 ? 'vermelho' : x.prontos < x.precisa ? 'cinza' : 'azul' })),
}));
