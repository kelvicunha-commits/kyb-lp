# Histórico de versões

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e [versionamento semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

## [4.1.1] — 2026-12-02

### Segurança
- Código JavaScript em arquivos separados (`inicio.js` e `app.js`), sem script dentro do HTML. A página funciona com Content-Security-Policy `script-src 'self'`.

## [4.1.0] — 2026-12-02

### Adicionado
- Justificativa opcional das notas de 0 a 3 passa a valer (pergunta criada nos Google Forms).
- Alliance: opção "Dificuldade de negociação" na pergunta de maior dificuldade.

## [4.0.0] — 2026-12-02

Lançamento oficial da pesquisa.

### Removido
- Bloqueio de indexação em buscadores (`noindex`).

## [3.4.2] — 2026-12-01

### Removido
- Item "Depois" no texto ao lado do formulário.

## [3.4.1] — 2026-11-30

### Removido
- Link "Prefere o Google Forms?" no topo do formulário.

## [3.4.0] — 2026-11-27

### Alterado
- A pergunta de autorização (LGPD), com os links das políticas de privacidade, passa a abrir o formulário.

### Removido
- Pergunta "Quer ser convidado para as próximas ações com corretores da Alliance (ou da Urban)?" e a seção "Fechamento". O formulário passa a ter 6 seções.

## [3.3.0] — 2026-11-27

### Adicionado
- Justificativa opcional para as notas de 0 a 3 na avaliação: um campo aparece embaixo de cada item com nota baixa, e a página não avança sozinha enquanto houver nota baixa. Passa a valer quando a pergunta "Justificativa das notas (opcional)" existir no Google Forms.

### Alterado
- Pergunta de recomendação: "Você recomendaria a Alliance (ou a Urban) para outro corretor?".

## [3.2.0] — 2026-11-27

### Alterado
- Perguntas atualizadas com a versão atual dos Google Forms:
  - "Qual o seu foco de venda?" sem limite de marcação;
  - "Cite 5 pontos fortes" e "Cite 5 pontos de melhoria", em campos numerados;
  - ferramentas que ajudariam a vender: até 4;
  - maior dificuldade: até 3, ou "Não se aplica".
- As opções de lotes continuam fora da pesquisa da Urban, mesmo depois de sincronizar com os Google Forms.

### Removido
- Pergunta "Se pudesse mudar uma coisa…", que já tinha saído dos Google Forms.

## [3.1.1] — 2026-11-27

### Removido
- Opções "Lotes" e "Lotes/loteamentos" na pesquisa da Urban, que não trabalha com lotes.

## [3.1.0] — 2026-11-27

### Removido
- Opção "Usar a mesma resposta para a [outra marca]" em cada pergunta, junto com o preenchimento automático da pesquisa da outra marca.
- Trecho "dá para reaproveitar respostas de uma na outra" no texto ao lado do formulário.

## [3.0.0] — 2026-11-27

A página passa a ter só o formulário da pesquisa.

### Removido
- Abertura com a imersão nos empreendimentos e a faixa de números.
- Carrossel de empreendimentos.
- Rodapé.

## [2.0.0] — 2026-11-27

### Adicionado
- Abertura com as logos da Alliance e da Urban e imersão nos empreendimentos (Tera e Marine Urban Design), com troca automática de marca.
- Carrossel de empreendimentos das duas marcas, com bairro e cidade.
- Formulário próprio integrado aos Google Forms da Alliance e da Urban:
  - uma pergunta por vez, contador de seções e avanço automático;
  - grade de notas de 0 a 5, limites de marcação e "Não se aplica" com ⓘ;
  - "Cite 5 pontos" em campos numerados;
  - máscara de WhatsApp e validação de CRECI;
  - opção "Usar a mesma resposta" para quem trabalha com as duas marcas;
  - links para as políticas de privacidade da Alliance e da Urban na pergunta de aceite da LGPD.
- Bloqueio de indexação em buscadores (`noindex`) e da tradução automática do navegador.
