# Máquina de Tarô

Versão só em software de uma máquina de tarô de bancada: tela LCD, visor que gira as cartas, botões ▲ ▼ ● e uma impressora de recibos — tudo desenhado na tela.

## Como usar

Abra `index.html` no navegador. Use os botões da máquina ou o teclado (↑ ↓ e Enter).

O menu começa em **Carta Única**, que é só a tela inicial (o ● não sorteia nada ali). Use ▲ ▼ para escolher uma leitura:

- **Passado, Presente, Futuro**
- **Carta da Semana** (cada dispositivo tem a sua carta, que fica a mesma até domingo)
- **Relacionamentos** (amor, família e amigos)
- **Conselho Financeiro**
- **Trabalho & Estudos**

Nas leituras por área, cada arcano maior tem um conselho próprio; nos menores, o conselho junta o sentido do número com uma dica do naipe para aquela área.

## Como o código é organizado

Veja também `COMO-FUNCIONA.txt`, que explica a máquina de estados e cada parte em detalhe.

O projeto tem três arquivos de código:

- `index.html` — a estrutura da página (a máquina, os botões e a bandeja de recibos).
- `style.css` — a aparência.
- `script.js` — a lógica, em 5 partes comentadas:

1. **Dados** — as 78 cartas e seus significados.
2. **Sorteio** — embaralhamento de Fisher–Yates; a Carta da Semana usa dispositivo + ano + semana como semente.
3. **Hardware virtual** — o visor de cartas (no lugar do motor) e a impressora de recibos.
4. **Máquina de estados** — Despertar → Menu → Adivinhando → Resultado → Imprimir? → Imprimindo → Até a próxima.
5. **Botões e teclado**.

## Imagens

As cartas em `cartas/01.jpg` … `cartas/78.jpg` seguem a ordem do baralho no código. São do tarô Rider-Waite-Smith (Pamela Colman Smith, 1909), na versão levemente recolorida e traduzida pelo Tarot Diário Blog (tarotdiario.com.br).
