'use strict';
// Corrige provas, mostra onde a operação está exposta e se a pergunta mede conhecimento ou só confunde.
const DIA = 864e5;

function corrigir(modulo, respostas) {
  const erradas = modulo.perguntas.filter((p) => respostas[p.id] !== p.certa);
  const nota = Math.round(((modulo.perguntas.length - erradas.length) / modulo.perguntas.length) * 100);
  return { nota, aprovado: nota >= modulo.minimo, rever: erradas.map((p) => ({ pergunta: p.id, porque: p.porque })) };
}

// Certificado vence quando passa o prazo ou quando o módulo muda depois da prova.
const valido = (c, modulo, hoje) => c.aprovado && new Date(hoje) - new Date(c.data) <= modulo.validadeDias * DIA && new Date(c.data) >= new Date(modulo.atualizadoEm);

// Risco por processo: quantas pessoas certificadas existem contra quantas o processo precisa para não parar.
function coberturaPorProcesso(modulos, certificados, hoje) {
  return modulos.map((m) => {
    const prontos = new Set(certificados.filter((c) => c.modulo === m.modulo && valido(c, m, hoje)).map((c) => c.pessoa)).size;
    const risco = prontos === 0 ? 'parado se alguém sair' : prontos < m.minimoDePessoas ? 'depende de poucos' : 'coberto';
    return { processo: m.processo, prontos, precisa: m.minimoDePessoas, risco };
  }).sort((a, b) => a.prontos / a.precisa - b.prontos / b.precisa);
}

// Pergunta que quase todos erram aponta conteúdo ruim. Pergunta que os melhores erram tanto quanto os piores aponta pergunta ruim.
function qualidadeDasPerguntas(modulo, provas) {
  const ordenadas = provas.map((r) => ({ r, nota: corrigir(modulo, r).nota })).sort((a, b) => b.nota - a.nota);
  const parte = Math.max(1, Math.floor(ordenadas.length / 3));
  const taxa = (l, p) => l.filter((x) => x.r[p.id] === p.certa).length / l.length;
  return modulo.perguntas.map((p) => {
    const acerto = taxa(ordenadas, p);
    const separa = taxa(ordenadas.slice(0, parte), p) - taxa(ordenadas.slice(-parte), p);
    const leitura = acerto < 0.5 ? (separa <= 0 ? 'reescrever a pergunta' : 'reforçar o módulo') : separa < 0 ? 'reescrever a pergunta' : 'manter';
    return { pergunta: p.id, acerto: Math.round(acerto * 100), separa: Math.round(separa * 100), leitura };
  }).sort((a, b) => b.acerto - a.acerto);
}

module.exports = { corrigir, valido, coberturaPorProcesso, qualidadeDasPerguntas };
