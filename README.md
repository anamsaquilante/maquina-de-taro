# Máquina de Tarô

Versão só em software de uma máquina de tarô de bancada: tela LCD, visor que gira as cartas, botões ▲ ▼ ● e uma impressora de recibos — tudo desenhado na tela.

## Como usar

Abra `index.html` no navegador. Use os botões da máquina ou o teclado (↑ ↓ e Enter).

Modos: **Carta Única**, **Passado, Presente, Futuro** e **Carta da Semana** (a mesma carta para todo mundo até domingo).

## Como o código é organizado

Tudo está em `index.html`, em 5 partes comentadas:

1. **Dados** — as 78 cartas e seus significados.
2. **Sorteio** — embaralhamento de Fisher–Yates; a Carta da Semana usa ano + semana como semente.
3. **Hardware virtual** — o visor de cartas (no lugar do motor) e a impressora de recibos.
4. **Máquina de estados** — Despertar → Menu → Adivinhando → Resultado → Imprimir? → Imprimindo → Até a próxima.
5. **Botões e teclado**.

## Imagens

As cartas em `cartas/01.jpg` … `cartas/78.jpg` seguem a ordem do baralho no código. São do tarô Rider-Waite-Smith (Pamela Colman Smith, 1909), na versão levemente recolorida e traduzida pelo Tarot Diário Blog (tarotdiario.com.br).
