# Projeto 2 — O Código das Cinco Câmaras

**Aluno:** Fabio Rodrigo Cordeiro  
**Professor:** Alireza Mohebi Ashtiani  
**Disciplina:** Matemática Discreta — UTFPR (2026/2)

O Código das Cinco Câmaras é um jogo educativo em formato Escape Room. O jogador precisa resolver desafios de Análise Combinatória para desbloquear cinco ambientes e escapar do laboratório.

## Como jogar

1. Clique em **Code → Download ZIP** na página do repositório.
2. Extraia o ZIP e abra a pasta `Projeto-2-Escape-Room`.
3. Execute `JOGAR_OFFLINE.html` no navegador. Não é necessário instalar programas ou estar conectado à internet.
4. Clique em **Iniciar missão**.

## Regras

| Fase | Assunto | Acertos exigidos | Questões disponíveis |
|---|---|---:|---:|
| 1 | Contagem | 1 | 10 |
| 2 | Permutações | 2 | 10 |
| 3 | Arranjos | 2 | 10 |
| 4 | Combinações | 3 | 10 |
| 5 | Problemas com restrições | 4 | 10 |

O objetivo é alcançar 12 acertos em até 15 minutos. O limite de erros é 8, os acertos não são perdidos após uma falha e as questões não se repetem na mesma partida enquanto houver questões inéditas. É possível reiniciar o jogo.

## Código-fonte

| Arquivo | Finalidade |
|---|---|
| `index.html` | Interface do jogo e questões incorporadas |
| `style.css` | Visual, transições e layout responsivo |
| `app.js` | Regras, sorteio, pontuação e cronômetro |
| `musica-ambiente.js` | Trilha ambiente instrumental sintetizada no navegador |
| `questoes.json` | 50 questões e gabaritos para consulta e edição |
| `JOGAR_OFFLINE.html` | Jogo completo, pronto para execução em um único arquivo |
| `CODIGO_FONTE_COMPLETO.txt` | Código reunido em um documento de consulta |
| `GUIA_DE_EDICAO.md` | Instruções de modificação e manutenção |
| `BANCO_DE_QUESTOES.md` | Questões, respostas e resoluções |
| `ENTREGA_PROFESSOR.txt` | Texto de encaminhamento |
| `APRESENTACAO.md` | Roteiro para apresentação |

Para alterar as questões, edite `questoes.json` e atualize a cópia do banco dentro de `index.html`. Os scripts e a interface podem ser modificados com qualquer editor de texto.

## Trilha sonora

A trilha **Jardim de Códigos** é uma composição instrumental original, disponibilizada sob CC0 1.0 Universal e reproduzida por síntese no navegador. Não contém gravações comerciais.

## Apresentação

O material de apresentação possui sete slides, com os dados do aluno, professor, disciplina, narrativa, fases, conteúdo matemático, tecnologia e roteiro de demonstração.
