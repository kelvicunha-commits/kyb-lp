# Pesquisa de percepção — LP

Landing page da pesquisa de percepção com corretores da **Alliance** e da **Urban**.
O corretor responde por um formulário próprio, no visual da página, e as respostas vão direto para o Google Forms de cada marca.

## O que tem na página

- Abertura com imersão nos empreendimentos (Tera e Marine Urban Design), que alterna entre as marcas sozinha
- Carrossel de empreendimentos
- Formulário passo a passo com:
  - contador de seções e avanço automático
  - máscara de WhatsApp e validação de CRECI
  - opção "Usar a mesma resposta" para quem trabalha com as duas marcas

## Estrutura

```
index.html        a página inteira (HTML, CSS e JavaScript)
forms-config.js   perguntas dos dois Google Forms (gerado pelo sync-forms.py)
assets/           logos, fotos dos empreendimentos, imersão e momentos
CHANGELOG.md      histórico de versões
```

## Como publicar uma atualização

1. Edite os arquivos.
2. Registre a mudança no `CHANGELOG.md`, numa versão nova.
3. Faça o commit e crie a tag da versão:
   ```
   git add -A
   git commit -m "Descrição da mudança"
   git tag -a v1.1.0 -m "v1.1.0"
   git push origin main --tags
   ```
4. O GitHub Pages publica sozinho em 1 ou 2 minutos.

## Quando mudar perguntas no Google Forms

Rode `python sync-forms.py`, que fica na pasta local do projeto e não vai para o repositório. Ele atualiza o `forms-config.js`. Depois publique como uma versão nova.

## Versionamento

Seguimos o [versionamento semântico](https://semver.org/lang/pt-BR/):
- **MAJOR** (2.0.0): mudança grande de estrutura ou de pesquisa
- **MINOR** (1.1.0): seção, recurso ou pergunta nova
- **PATCH** (1.0.1): correção de texto, foto ou detalhe visual

## Antes do lançamento oficial

A página tem `<meta name="robots" content="noindex, nofollow">`, para não aparecer no Google enquanto está em validação. Remova essa linha no lançamento.
