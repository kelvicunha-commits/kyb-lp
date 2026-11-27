# Histórico de versões

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e [versionamento semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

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
