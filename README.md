# Playbook com certificação: em quais processos a operação depende de uma pessoa só

> Reconstrução com dados fictícios de um tipo de projeto que já construí. Não há conteúdo, telas ou marca de nenhuma empresa. O único dado real é o da seção "Resultado na vida real". Código escrito com apoio de IA.

## Em um minuto

Playbook costuma ser medido por leitura: quantos abriram, quantos terminaram. Isso não diz nada para a liderança. A pergunta útil é outra: **se a pessoa que sabe isso sair amanhã, o processo para?**

Por isso a certificação aqui não é prêmio. É o dado que mostra onde a operação está exposta.

![Cobertura por processo](imagens/cobertura.svg)

No exemplo, três pessoas foram aprovadas em previsão de vendas, mas **o módulo mudou depois da prova**. O certificado caiu, e o processo está sem ninguém atualizado. Um relatório que só conta conclusões mostraria 3 de 3.

```mermaid
flowchart LR
  A[Módulo por processo] --> B[Leitura ou áudio]
  B --> C[Prova com situações reais]
  C -- aprovado --> D[Certificado com validade]
  C -- rever --> B
  D --> E[Cobertura por processo]
  C --> F[Qualidade das perguntas]
  F --> A
  E --> G[Liderança decide quem treinar]
```

## Resultado na vida real

Construí um playbook operacional completo, com módulos, áudio, certificação e mapa de acesso para a liderança, usado por **cerca de 30 pessoas**. Os números de cobertura e das provas nesta página são fictícios.

## O que faz o playbook ser usado

- **Um módulo por processo, não por ferramenta.** Ninguém acorda querendo aprender "propriedades do CRM". A pessoa quer saber para onde vai o lead que não respondeu.
- **Regra, erro comum e a quem perguntar** na mesma página. Veja um módulo completo: [ciclo do lead](modulos/ciclo-do-lead.md) e [sua prova](modulos/ciclo-do-lead.json).
- **Pergunta de situação, não de memória.** "O lead elogiou e não pediu nada, para onde vai?" mede decisão.
- **Errou, vê o motivo na hora.** A prova também ensina.
- **O módulo tem dono e validade.** Mudou o processo, o certificado antigo deixa de valer.

## A prova também é avaliada

Quando muita gente erra, a culpa nem sempre é de quem respondeu.

| O que os dados mostram | O que significa | O que faço |
|---|---|---|
| Muitos erram, os melhores acertam | O conteúdo não ensinou | Reforçar o módulo |
| Os melhores erram mais que os piores | A pergunta é ambígua | Reescrever a pergunta |
| Quase todos acertam | Conhecimento consolidado | Manter |

No exemplo, a P4 é errada justamente por quem vai melhor no resto. Antes de treinar o time de novo, eu reescreveria a pergunta.

## Como medir resultado

| Pergunta | Indicador | Fonte |
|---|---|---|
| A operação está protegida? | Processos cobertos sobre o total | Certificados válidos |
| O conteúdo resolve? | Dúvidas repetidas por tema | Canal de chamados |
| Mudou o trabalho? | Erros de preenchimento por quem se certificou, antes e depois | CRM |

O terceiro é o que importa e o mais difícil. Cruzo com o [índice de saúde do CRM](https://github.com/camillafonsecaops-alt/indice-saude-crm).

## Implantar

1. Escolher **três processos** pelo risco, não pela facilidade.
2. Escrever com quem executa e testar com quem acabou de entrar.
3. Definir com a liderança quantas pessoas cada processo precisa ter.
4. Publicar, ouvir dúvidas por 30 dias e corrigir.
5. Só então abrir os próximos módulos.

Arquitetura: site com acesso pela conta corporativa, banco para progresso e provas, e painel da liderança. Cada pessoa vê o próprio resultado. A liderança vê a cobertura.

## Executar

```bash
npm run relatorio   # cobertura, qualidade das perguntas e gráfico
npm test            # 5 testes
```

Node.js 20 ou mais novo, sem dependências.

## Limites

- Prova mede conhecimento, não prática. Processo crítico pede também um caso acompanhado.
- Com poucas provas, a leitura das perguntas oscila. Eu esperaria pelo menos 30 antes de decidir.
