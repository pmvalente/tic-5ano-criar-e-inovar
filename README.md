# Programar com Scratch – 5.º ano

Site com aulas passo a passo para alunos do 5.º ano aprenderem algoritmos e programação com Scratch (TIC, domínio Criar e Inovar).

**Site:** https://pmvalente.github.io/tic-5ano-criar-e-inovar/

- **Aulas 1 a 5:** algoritmos (sem computador), conhecer o Scratch, repetir, caçar bugs e o labirinto (se… então).
- **Aulas 6 a 8:** projeto final. Cada aluno planeia, cria e apresenta uma história, cartão ou quiz no Scratch.

Cada aula tem uma **Missão** (lista de tarefas guardada no browser) e, na maioria, um **Desafio** (perguntas de escolha múltipla). A página **Socorro!** tem soluções para os problemas mais comuns.

## Ficheiros

| Ficheiro | Conteúdo |
|---|---|
| `index.html` | Página inicial com o mapa das 8 aulas |
| `aula1.html` … `aula8.html` | Uma página por aula |
| `ajuda.html` | Socorro! (problemas comuns e truques) |
| `css/estilo.css` | Aspeto do site |
| `js/script.js` | Missões, desafios, fichas com gravação automática e progresso |
| `img/robi.svg` | O Robi, a personagem das aulas |
| `Fichas/` | Fichas das aulas 2 a 8, em PDF (a da Aula 1 só em papel) |
| `Projetos_Scratch/` | Projetos `.sb3` (exemplos, bugs para corrigir e labirinto) |

## Ícones dos botões

Os nomes dos botões do Scratch aparecem com um pequeno desenho, parecido com o do Scratch (não são as imagens oficiais). Os desenhos estão no `css/estilo.css`; a pasta `img/icones/` tem cópias só para esta tabela.

**Botão com caixa** (nome do botão escrito):

| Ícone | Botão | Como escrever no HTML |
|---|---|---|
| <img src="img/icones/extensao.svg" width="22" alt=""> | Adicionar Extensão | `<span class="btn-scr ic ic-extensao">…</span>` |
| <img src="img/icones/lingua.svg" width="22" alt=""> | Language (globo) | `<span class="btn-scr ic ic-lingua">…</span>` |
| <img src="img/icones/ator.svg" width="22" alt=""> | Escolher um Actor | `<span class="btn-scr ic ic-ator">…</span>` |
| <img src="img/icones/cenario.svg" width="22" alt=""> | Escolher um Cenário | `<span class="btn-scr ic ic-cenario">…</span>` |
| <img src="img/icones/som.svg" width="22" alt=""> | Escolher um Som / separador Sons | `<span class="btn-scr ic ic-som">…</span>` |
| <img src="img/icones/pintar.svg" width="22" alt=""> | Pintar | `<span class="btn-scr ic ic-pintar">…</span>` |
| <img src="img/icones/mostrar.svg" width="22" alt=""> | Mostrar (olho) | `<span class="btn-scr ic ic-mostrar">…</span>` |

**Ícone sozinho** (no meio de uma frase):

| Ícone | O que é | Como escrever no HTML |
|---|---|---|
| <img src="img/icones/editar.svg" width="22" alt=""> | menu Editar (lápis) | `<span class="ic-so ic-editar" role="img" aria-label="…"></span>` |
| <img src="img/icones/definicoes.svg" width="22" alt=""> | definições (engrenagem) | `<span class="ic-so ic-definicoes" role="img" aria-label="…"></span>` |
| <img src="img/icones/ficheiro.svg" width="22" alt=""> | menu Ficheiro (folha) | `<span class="ic-so ic-ficheiro" role="img" aria-label="…"></span>` |
| <img src="img/icones/parar.svg" width="22" alt=""> | sinal vermelho | `<span class="ic-so ic-parar" role="img" aria-label="…"></span>` |
| <img src="img/icones/bandeira.svg" width="22" alt=""> | bandeira verde | `<span class="bandeira"></span>` |

Na barra roxa do desenho do ecrã (Aula 2 e Socorro!), a engrenagem, a folha e o lápis aparecem a branco.
