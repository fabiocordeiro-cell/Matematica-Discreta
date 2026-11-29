# Projeto 2 — Escape Room: O Código das Cinco Câmaras

Jogo de Análise Combinatória desenvolvido para a disciplina de Matemática Discreta (UTFPR).

## Execução

- Abra `index.html` com todos os arquivos da pasta para executar a versão do projeto.
- Ou abra `JOGAR_OFFLINE.html`, que contém todo o código do jogo e a música em um arquivo único, sem necessidade de internet.
- Ao clicar em **Iniciar missão**, a música ambiente começa; use os controles **Música** e **Volume** na barra superior para pausar ou ajustar.
- A opção **Som** liga e desliga os efeitos dos desafios separadamente.

## Arquivos

- `index.html`: interface do jogo.
- `style.css`: identidade visual e layout responsivo.
- `app.js`: regras, etapas, erros, pontuação e cronômetro.
- `musica-ambiente.js`: trilha instrumental original, sintetizada no navegador.
- `questoes.json`: 50 questões para consulta; a versão executável já inclui o banco de questões.
- `JOGAR_OFFLINE.html`: jogo autônomo (HTML, CSS e scripts em um arquivo).
- `BANCO_DE_QUESTOES.md`: enunciados, respostas e resoluções.
- `APRESENTACAO.md`: roteiro da apresentação do projeto.

## Regras

Cinco fases com metas de 1, 2, 2, 3 e 4 acertos (12 no total). São 10 questões por fase, sorteadas sem repetição durante a partida. Limite de 15 minutos ou 8 erros. Possibilidade de reinício.

## Trilha sonora e direitos de uso

**Jardim de Códigos** é uma trilha instrumental calma, criada para este jogo, com sintetização em tempo real (teclas suaves e acordes prolongados), sem utilizar gravações comerciais. A composição e o arranjo são disponibilizados sob **CC0 1.0 Universal**, para uso livre inclusive em apresentações e publicações, sem necessidade de crédito.

Licença: https://creativecommons.org/publicdomain/zero/1.0/deed.pt_BR

O áudio só começa depois do clique do jogador devido às políticas dos navegadores. A música toca continuamente e reinicia sua sequência ao terminar o ciclo de aproximadamente 53 segundos. O controle de volume é independente dos efeitos sonoros das respostas.

## Publicação no GitHub Pages

Para colocar o jogo on-line, configure o GitHub Pages para publicar a branch `main`, pasta `/ (root)` do repositório. Depois, utilize o caminho `Projeto-2-Escape-Room/` no endereço do site.

Antes da entrega, a equipe deve validar a correção dos cálculos, testar a navegação e preparar a demonstração.
