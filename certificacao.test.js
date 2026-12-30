'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { corrigir, valido, coberturaPorProcesso, qualidadeDasPerguntas } = require('./certificacao');
const { HOJE, MODULOS, CERTIFICADOS, PROVAS } = require('./exemplo');
const lead = require('./modulos/ciclo-do-lead.json');

test('prova devolve nota, resultado e o que rever, com o motivo', () => {
  const r = corrigir(lead, { P1: 1, P2: 1, P3: 1, P4: 1, P5: 0 });
  assert.deepStrictEqual([r.nota, r.aprovado, r.rever.length], [80, true, 1]);
  assert.match(r.rever[0].porque, /encerra/);
  assert.strictEqual(corrigir(lead, {}).nota, 0);
});

test('certificado cai se o módulo mudou depois da prova', () => {
  const m = { validadeDias: 180, atualizadoEm: '2026-05-01' };
  assert.strictEqual(valido({ aprovado: true, data: '2026-04-01' }, m, HOJE), false);
  assert.strictEqual(valido({ aprovado: true, data: '2026-05-02' }, m, HOJE), true);
});

test('cobertura mostra primeiro o processo mais exposto', () => {
  const c = coberturaPorProcesso(MODULOS, CERTIFICADOS, HOJE);
  assert.deepStrictEqual([c[0].processo, c[0].prontos, c[0].risco], ['Previsão de vendas', 0, 'parado se alguém sair']);
});

test('pergunta que os melhores erram mais que os piores deve ser reescrita', () => {
  const q = Object.fromEntries(qualidadeDasPerguntas(lead, PROVAS).map((x) => [x.pergunta, x.leitura]));
  assert.strictEqual(q.P4, 'reescrever a pergunta');
  assert.strictEqual(q.P1, 'reforçar o módulo');
  assert.strictEqual(q.P2, 'manter');
});

test('toda pergunta publicada tem resposta possível e explicação', () => {
  for (const p of lead.perguntas) assert.ok(p.opcoes[p.certa] && p.porque.length > 20, p.id);
});
