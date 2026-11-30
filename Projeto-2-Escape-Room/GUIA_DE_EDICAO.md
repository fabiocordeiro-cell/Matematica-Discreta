# Guia de consulta e edição do Projeto 2

**Aluno:** Fabio Rodrigo Cordeiro  
**Professor:** Alireza Mohebi Ashtiani  
**Disciplina:** Matemática Discreta — UTFPR (2026/2)

## Organização do projeto

O jogo foi desenvolvido em HTML, CSS e JavaScript e não requer instalação de dependências. Os arquivos estão organizados por função:

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura das telas, formulários e banco embutido de questões |
| `style.css` | Aparência, animações e regras para diferentes tamanhos de tela |
| `app.js` | Sorteio, respostas, cronômetro, acertos, erros e mudança de fases |
| `musica-ambiente.js` | Trilha instrumental sintetizada e controles de áudio |
| `questoes.json` | Banco de 50 questões editável, com gabarito e resolução |
| `JOGAR_OFFLINE.html` | Versão do jogo em um único arquivo, para execução sem internet |
| `CODIGO_FONTE_COMPLETO.txt` | Código reunido para leitura e consulta |
| `BANCO_DE_QUESTOES.md` | Enunciados, respostas e resoluções matemáticas |

## Como executar

1. Abra o repositório no GitHub e selecione **Code → Download ZIP**.
2. Extraia os arquivos.
3. Dentro da pasta `Projeto-2-Escape-Room`, abra `JOGAR_OFFLINE.html` no navegador.
4. Selecione **Iniciar missão**. O jogo funciona sem acesso à internet.

Para utilizar `index.html` em desenvolvimento, mantenha os arquivos HTML, CSS e JavaScript na mesma pasta.

## Como alterar as regras

No início de `app.js`, as constantes controlam os parâmetros principais:

```javascript
const REQUIRED = [1, 2, 2, 3, 4]; // Acertos necessários em cada fase
const MAX_ERRORS = 8;             // Erros permitidos antes da derrota
const DURATION = 15 * 60;         // Tempo máximo da partida em segundos
```

As funções `start()`, `choose()`, `submit()`, `advance()` e `end()` correspondem, respectivamente, ao início da partida, seleção de questão, validação, progressão e encerramento.

## Como editar as questões

O arquivo `questoes.json` apresenta questões na estrutura:

```json
{
  "id": "F1-01",
  "fase": 1,
  "enunciado": "Texto da questão",
  "resposta": 24,
  "resolucao": "Cálculo e explicação do resultado",
  "assunto": "Princípio Fundamental da Contagem"
}
```

Mantenha os IDs únicos, as respostas como inteiros não negativos e 10 questões em cada uma das cinco fases. O jogo utiliza uma cópia do banco dentro de `index.html`, então, depois de editar o JSON, será necessário atualizar também o banco embutido no HTML. O arquivo `JOGAR_OFFLINE.html` também precisa ser recomposto se algum código for alterado.

## Estilo e música

Para alterar cores, tipografia e animações, edite `style.css`. O arquivo `musica-ambiente.js` contém a sequência de notas, andamento, acordes e volume da trilha ambiente. Os efeitos sonoros de acerto e erro são independentes dessa trilha.

## Apresentação

Os slides e o roteiro são disponibilizados nos materiais de entrega e no arquivo `APRESENTACAO.md`. O PowerPoint é editável e contém a identificação do aluno, da disciplina e do professor.
