/* Máquina de Tarô — lógica do programa */
{
	/* ============ 1. DADOS: o baralho ============ */
	const MAIORES = [
		["O Louco", "0", "Ar", "Urano", "Um salto no desconhecido. Confie no começo, mesmo sem enxergar o caminho inteiro.", "Impulso sem direção. Olhe onde pisa antes de saltar."],
		["O Mago", "I", "Ar", "Mercúrio", "Você já tem as ferramentas. Concentre a vontade e transforme ideia em ação.", "Talento disperso ou usado para iludir. Alinhe intenção e gesto."],
		["A Alta Sacerdotisa", "II", "Água", "Lua", "A resposta mora no silêncio. Escute a intuição antes de agir.", "Ruído interno e segredos. Volte ao que você já sabe por dentro."],
		["A Imperatriz", "III", "Terra", "Vênus", "Fertilidade, cuidado e abundância. Deixe crescer o que você plantou.", "Descuido consigo mesmo. Nutra a si antes de nutrir os outros."],
		["O Imperador", "IV", "Fogo", "Áries", "Estrutura e firmeza. Crie regras que protejam o que importa.", "Rigidez e controle demais. Autoridade não é dominação."],
		["O Hierofante", "V", "Terra", "Touro", "Tradição e aprendizado. Um mestre ou um caminho conhecido ajuda agora.", "Questione regras que já não servem. Encontre sua própria fé."],
		["Os Enamorados", "VI", "Ar", "Gêmeos", "Uma escolha do coração. Alinhe seus valores aos seus afetos.", "Dúvida e desequilíbrio. Decida a partir do que você valoriza."],
		["O Carro", "VII", "Água", "Câncer", "Vitória pela determinação. Segure as rédeas e avance.", "Forças puxando para lados opostos. Recupere o rumo."],
		["A Força", "VIII", "Fogo", "Leão", "Coragem gentil. Doma-se o instinto com paciência, não com violência.", "Insegurança ou raiva guardada. Seja gentil com a sua própria fera."],
		["O Eremita", "IX", "Terra", "Virgem", "Recolhimento e busca interior. Sua própria luz guia o caminho.", "Isolamento demais. Volte a dividir a sua luz."],
		["A Roda da Fortuna", "X", "Fogo", "Júpiter", "Os ciclos giram. Aproveite a virada da maré.", "Resistência à mudança. O que desce também volta a subir."],
		["A Justiça", "XI", "Ar", "Libra", "Causa e efeito. Decida com honestidade e equilíbrio.", "Evasão ou injustiça. Assuma a sua parte."],
		["O Pendurado", "XII", "Água", "Netuno", "Pausa e entrega. Olhar de outro ângulo revela a saída.", "Adiamento sem sentido. Pare de esperar o momento perfeito."],
		["A Morte", "XIII", "Água", "Escorpião", "Um fim que abre espaço. Deixe ir o que já terminou.", "Apego ao que acabou. A transformação pede licença para entrar."],
		["A Temperança", "XIV", "Fogo", "Sagitário", "Equilíbrio e paciência. Misture os opostos na medida certa.", "Excesso e pressa. Reajuste as doses."],
		["O Diabo", "XV", "Terra", "Capricórnio", "Correntes que você mesmo aceitou. Dê nome ao medo ou ao vício.", "A libertação começa. As correntes eram mais frouxas do que pareciam."],
		["A Torre", "XVI", "Fogo", "Marte", "Ruptura súbita. O que era falso cai para o verdadeiro aparecer.", "Mudança evitada. Melhor ceder do que desabar."],
		["A Estrela", "XVII", "Ar", "Aquário", "Esperança e cura. Depois da tempestade, a calma.", "Fé abalada. Pequenos gestos reacendem a confiança."],
		["A Lua", "XVIII", "Água", "Peixes", "Sonhos e ilusões. Nem tudo é o que parece: avance com cuidado.", "A névoa se dissipa. O medo perde força quando ganha nome."],
		["O Sol", "XIX", "Fogo", "Sol", "Alegria, clareza e vitalidade. Mostre-se como você é.", "Brilho encoberto. A alegria está aí, só precisa de espaço."],
		["O Julgamento", "XX", "Fogo", "Plutão", "Despertar e chamado. Hora de responder à sua vocação.", "Autocrítica pesada demais. Perdoe-se e siga."],
		["O Mundo", "XXI", "Terra", "Saturno", "Conclusão e integração. Um ciclo se completa.", "Falta um último passo. Termine antes de começar outro."],
	];
	const NAIPES = [
		{ id: "paus", nome: "Paus", el: "Fogo", t: "na ação e na criatividade" },
		{ id: "copas", nome: "Copas", el: "Água", t: "nas emoções e nos laços" },
		{ id: "espadas", nome: "Espadas", el: "Ar", t: "nas ideias e nas palavras" },
		{ id: "ouros", nome: "Ouros", el: "Terra", t: "no trabalho e no dinheiro" },
	];
	// {t} é trocado pelo tema do naipe
	const NUMEROS = [
		["Ás", "Uma semente nova {t}. Aceite o convite enquanto ele está quente.", "Um começo travado {t}. Espere a hora ou mude a abordagem."],
		["Dois", "Escolha ou parceria {t}. Dois caminhos pedem equilíbrio.", "Indecisão {t}. Adiar também é escolher."],
		["Três", "Crescimento {t}. A colaboração faz o projeto se expandir.", "Desencontros {t}. Revise os combinados."],
		["Quatro", "Estabilidade {t}. Um alicerce firme permite descansar.", "Estagnação {t}. Segurança demais vira prisão."],
		["Cinco", "Atrito {t}. Uma perda ou disputa ensina o que importa.", "O conflito {t} começa a se resolver. Solte o orgulho."],
		["Seis", "Harmonia {t}. Dar e receber voltam ao equilíbrio.", "Desequilíbrio {t}. Observe quem dá e quem só recebe."],
		["Sete", "Desafio {t}. Defenda sua posição e avalie com calma.", "Cansaço {t}. Escolha quais batalhas valem a pena."],
		["Oito", "Movimento rápido {t}. Esforço e foco trazem avanço.", "Energia presa {t}. Pare e reorganize antes de seguir."],
		["Nove", "Quase lá {t}. Resiliência e orgulho do que foi construído.", "Ansiedade {t}. O peso é menor do que a mente diz."],
		["Dez", "Um ciclo completo {t}. Colha, mas repare no que ficou pesado.", "Sobrecarga {t}. Solte o que não precisa carregar sozinho."],
		["Valete", "Uma notícia ou curiosidade {t}. Aprenda como iniciante.", "Imaturidade {t}. Escute antes de agir."],
		["Cavaleiro", "Ação intensa {t}. Avance com coragem.", "Pressa {t}. Velocidade sem direção é só desgaste."],
		["Rainha", "Maestria interior {t}. Cuide com sabedoria e calor.", "Insegurança {t}. Volte ao seu centro."],
		["Rei", "Liderança madura {t}. Assuma a responsabilidade com visão.", "Controle demais {t}. Lidere sem dominar."],
	];
	const DECK = [];
	MAIORES.forEach(([nome, rom, el, astro, up, rev]) => DECK.push({ maior: true, nome, rom, el, astro, up, rev }));
	NAIPES.forEach((n) => NUMEROS.forEach(([r, up, rev], i) => DECK.push({ maior: false, nome: `${r} de ${n.nome}`, rank: i + 1, naipe: n, el: n.el, up: up.replace("{t}", n.t), rev: rev.replace("{t}", n.t) })));
	DECK.forEach((c, i) => {
		c.num = i + 1;
		c.img = `cartas/${String(i + 1).padStart(2, "0")}.jpg`;
	});
	// pré-carrega as imagens para o visor girar sem engasgar
	DECK.forEach((c) => {
		const im = new Image();
		im.src = c.img;
	});

	/* Conselhos por área. Arcanos maiores: texto próprio para cada área,
   na ordem [relac. normal, relac. invertida, finanças normal, finanças invertida, trabalho normal, trabalho invertida] */
	const AREAS = { rel: { nome: "Relacionamentos", t: "nos seus laços" }, fin: { nome: "Conselho Financeiro", t: "nas suas finanças" }, tra: { nome: "Trabalho & Estudos", t: "no trabalho e nos estudos" } };
	const CONSELHOS_MAIORES = [
		["Deixe a relação respirar com leveza: um convite inesperado pode renovar o vínculo.", "Cuidado com promessas feitas no impulso; combinem expectativas antes de se jogar.", "Abra espaço para uma oportunidade nova, mas só com um valor que você pode perder.", "Evite gastos por impulso e apostas sem pesquisa.", "Comece aquele curso ou projeto sem esperar estar pronta.", "Falta planejamento: anote os próximos passos antes de mudar de rumo."],
		["Diga com clareza o que você sente; suas palavras têm força agora.", "Desconfie de charme demais e de jogos de convencimento, seus ou dos outros.", "Use o que você já tem: uma habilidade sua pode virar renda.", "Desconfie de propostas boas demais para ser verdade.", "Junte suas ferramentas e mostre do que é capaz: é hora de apresentar.", "Energia espalhada em mil tarefas; escolha uma e termine."],
		["Escute mais do que fala; nem tudo precisa ser dito hoje.", "Algo está sendo escondido. Uma conversa honesta desfaz o mal-estar.", "Antes de decidir, estude com calma e ouça sua intuição sobre os números.", "Faltam informações: leia as letras miúdas antes de assinar.", "Estude em silêncio e aprofunde; o conhecimento discreto vale ouro.", "Você está ignorando o que já sabe. Confie na sua leitura da situação."],
		["Cuide e deixe-se cuidar: gestos de carinho fortalecem os laços.", "Não se anule para agradar; cuidar de si também é cuidar do outro.", "Momento fértil: invista no que cresce devagar e com constância.", "Conforto custa caro: revise gastos com mimos e excessos.", "Criatividade em alta; trabalhos com seu toque pessoal florescem.", "Bloqueio criativo: descanse e volte ao que te dá prazer em fazer."],
		["Estabeleça limites saudáveis e acordos claros.", "Controle demais sufoca. Troque a ordem pelo diálogo.", "Organize o orçamento com disciplina: metas, prazos e anotações.", "Rigidez ou descontrole: reveja quem manda no seu dinheiro.", "Monte uma rotina firme e assuma o comando do seu tempo.", "Atrito com chefe ou professor; mostre firmeza sem confronto."],
		["Valores em comum unem. O conselho de alguém mais velho ajuda.", "Pressões da família ou da tradição pesam; escolha pelo que você acredita.", "Prefira caminhos seguros e peça orientação de quem entende.", "Fuja da fórmula pronta: o que serve para todos pode não servir para você.", "Procure um mentor, um curso formal ou um método já testado.", "O método de sempre não está funcionando; experimente outro jeito de aprender."],
		["Escolha com o coração, mas alinhe valores: o vínculo pede compromisso.", "Desencontro de valores; conversem antes de decidir qualquer coisa.", "Uma decisão importante: escolha o que combina com seus valores.", "Indecisão entre opções custa dinheiro; defina um critério e decida.", "Parcerias funcionam: um trabalho ou estudo em dupla rende mais.", "Dividida entre dois caminhos? Liste prós e contras e escolha um."],
		["Seguir juntos exige direção comum; combinem para onde estão indo.", "Cada um puxando para um lado: parem e reencontrem o objetivo comum.", "Foco e disciplina levam à meta; mantenha o plano.", "Gastos fora de controle; retome as rédeas antes de avançar.", "Avance com determinação: provas, entregas e metas estão ao seu alcance.", "Pressa e falta de foco atrapalham; organize antes de acelerar."],
		["Paciência e gentileza resolvem mais do que discussão.", "Raiva guardada ou insegurança; fale do que sente, com calma.", "Domine impulsos de consumo com calma e constância.", "A ansiedade com dinheiro leva a más escolhas; respire antes de decidir.", "Persistência gentil: um pouco por dia vence a matéria difícil.", "Confiança baixa; lembre-se do que você já conquistou."],
		["Um tempo sozinha ajuda a entender o que você quer das pessoas.", "Isolamento demais esfria os vínculos; procure quem te faz bem.", "Reflita antes de gastar: menos é mais neste momento.", "Evitar olhar as contas não as resolve; encare os números.", "Estudo profundo e concentrado; desligue as distrações.", "Isolada demais no problema; peça ajuda a colegas ou professores."],
		["Os ciclos mudam: receba a nova fase com abertura.", "Você repete o mesmo padrão; perceba o ciclo para quebrá-lo.", "Maré favorável: aproveite, mas guarde para a próxima virada.", "Aperto passageiro; corte o supérfluo e espere a virada.", "Oportunidades surgindo: esteja pronta para agarrar a chance.", "Imprevistos atrasam planos; tenha um plano B."],
		["Equilíbrio entre dar e receber; seja justa com o outro e consigo.", "Algo está desigual; diga o que precisa ser ajustado.", "Contratos, impostos e acordos em dia; decida com a razão.", "Cuidado com dívidas e papéis pendentes; regularize logo.", "Seja honesta e organizada: esforço justo traz resultado justo.", "Avaliação injusta ou erro seu? Assuma a sua parte e corrija."],
		["Veja a situação pelos olhos do outro antes de reagir.", "Sacrifícios sem retorno; pare de esperar que o outro mude.", "Adie grandes compras; esperar agora é ganhar depois.", "Dinheiro parado por indecisão; dê a si mesma um prazo para agir.", "Uma pausa ou um novo ponto de vista destrava o projeto.", "Procrastinação disfarçada de espera; comece hoje, mesmo pequeno."],
		["Algo precisa terminar para o vínculo renascer: um hábito, uma mágoa ou um ciclo.", "Apego ao que já acabou; permita-se seguir em frente.", "Corte gastos e encerre dívidas antigas; um recomeço está perto.", "Resistência a mudar hábitos de consumo; a mudança é necessária.", "O fim de uma fase abre outra: nova área, novo curso ou nova rotina.", "Insistindo no que já não serve; tenha coragem de encerrar."],
		["Paciência e meio-termo; jeitos diferentes podem se completar.", "Excessos e brigas por pouco; volte ao equilíbrio.", "Equilibre gastar e poupar; constância vale mais que esforço extremo.", "O que sai não bate com o que entra; ajuste as doses.", "Dose o esforço: pausas regulares rendem mais que maratonas.", "Sobrecarga; reduza o ritmo antes de se esgotar."],
		["Observe ciúmes e dependências; desejo forte pede responsabilidade.", "Você está se soltando de um padrão que prendia; siga firme.", "Cuidado com dívidas, cartão de crédito e compras compulsivas.", "Hora de sair das dívidas: um plano firme quebra as correntes.", "Perceba se está presa a um emprego ou curso só por medo.", "Você está largando a procrastinação; mantenha o ritmo."],
		["Uma verdade vem à tona; mesmo difícil, ela limpa o terreno.", "Evitar a crise só a adia; conversem antes que desabe.", "Imprevisto possível; tenha uma reserva de emergência.", "Sinais de alerta foram ignorados; ajuste agora para evitar o tombo.", "Mudança brusca de planos; adapte-se rápido e reconstrua melhor.", "Algo está prestes a ruir; revise o projeto antes do prazo."],
		["Esperança e cura; um gesto sincero reaproxima as pessoas.", "Desânimo com os outros; volte a confiar, aos poucos.", "Planeje com otimismo realista; metas de longo prazo dão certo.", "O pessimismo atrapalha; pequenos avanços também contam.", "Siga seus sonhos profissionais; você está no caminho certo.", "Falta motivação; lembre-se do porquê de estudar ou trabalhar."],
		["Nem tudo está claro; evite conclusões apressadas e fofocas.", "Mal-entendidos se desfazem; a verdade aparece.", "Cuidado com golpes e informações confusas; confira tudo.", "A situação fica mais clara; agora dá para planejar.", "Insegurança com o futuro; anote fatos, não medos.", "A confusão passa; o caminho fica mais nítido."],
		["Alegria e transparência; ótimo momento para celebrar juntos.", "Cobranças encobrem a alegria; brinque mais, cobre menos.", "Fase próspera; colha os frutos e compartilhe.", "Ganhos menores que o esperado, mas ainda positivos.", "Sucesso e reconhecimento; mostre seu trabalho.", "Confiança demais; revise antes de entregar."],
		["Perdão e recomeço; uma conversa importante renova os laços.", "Ressentimentos antigos; revise o passado sem se condenar.", "Faça um balanço das finanças e decida com consciência.", "Você repete erros antigos com dinheiro; aprenda com eles.", "Um chamado profissional; responda à sua vocação.", "O medo de ser julgada te trava; arrisque mesmo assim."],
		["Plenitude; celebre o que vocês construíram juntos.", "Falta fechar um ciclo; resolva o pendente para seguir inteira.", "Meta alcançada ou quase; comemore com responsabilidade.", "Quase lá: não abandone o plano no final.", "Conclusão e conquista: formatura, entrega, promoção.", "Falta o último passo; termine o que começou."],
	];
	// Arcanos menores: frase do número na área + dica do naipe na área
	const NAIPE_AREA = { paus: { rel: "Tome a iniciativa: proponha um encontro ou uma conversa franca.", fin: "Ponha energia em gerar renda: uma ideia ou um projeto paralelo.", tra: "Mão na massa: ação vale mais que planejar sem fim." }, copas: { rel: "Mostre o que sente; a vulnerabilidade aproxima.", fin: "Repare em como suas emoções guiam seus gastos.", tra: "Busque o que te motiva: prazer no estudo melhora o resultado." }, espadas: { rel: "Fale com clareza e escute sem armadura.", fin: "Analise os números com frieza antes de decidir.", tra: "Organize as ideias: resumos, listas e prioridades." }, ouros: { rel: "Demonstre afeto com presença e atitudes concretas.", fin: "Pense no longo prazo: poupar um pouco todo mês faz diferença.", tra: "Constância e prática diária constroem a habilidade." } };
	DECK.forEach((c, i) => {
		c.area = {};
		Object.keys(AREAS).forEach((a, k) => {
			if (c.maior) {
				c.area[a] = [CONSELHOS_MAIORES[i][k * 2], CONSELHOS_MAIORES[i][k * 2 + 1]];
			} else {
				const [, up, rev] = NUMEROS[c.rank - 1],
					t = AREAS[a].t,
					d = NAIPE_AREA[c.naipe.id][a];
				c.area[a] = [up.replace("{t}", t) + " " + d, rev.replace("{t}", t) + " " + d];
			}
		});
	});
	// texto que aparece para uma carta sorteada, conforme o modo
	const texto = (x, m) => (m.area ? x.c.area[m.area][x.inv ? 1 : 0] : x.inv ? x.c.rev : x.c.up);

	// "Escolha sua Leitura" é só a tela inicial do menu: não sorteia nada (inicio:true)
	const MODOS = [
		{ nome: "Escolha sua Leitura", n: 0, inicio: true },
		{ nome: "Passado, Presente, Futuro", n: 3, pos: ["Passado", "Presente", "Futuro"] },
		{ nome: "Carta da Semana", n: 1, semana: true },
		{ nome: "Relacionamentos", n: 1, area: "rel", sub: "amor, família e amigos" },
		{ nome: "Financeiro", n: 1, area: "fin" },
		{ nome: "Trabalho & Estudos", n: 1, area: "tra" },
	];

	/* ============ 2. SORTE: aleatório e semente da semana ============ */
	const rnd = () => {
		try {
			return crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
		} catch (e) {
			return Math.random();
		}
	};
	function mulberry(a) {
		return () => {
			a |= 0;
			a = (a + 0x6d2b79f5) | 0;
			let t = Math.imul(a ^ (a >>> 15), 1 | a);
			t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
			return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
		};
	}
	// Texto → número de 32 bits (hash FNV-1a), usado como semente
	function hash(txt) {
		let h = 2166136261;
		for (const ch of txt) {
			h ^= ch.codePointAt(0);
			h = Math.imul(h, 16777619);
		}
		return h >>> 0;
	}
	// Identifica o dispositivo: na primeira visita cria um código aleatório e guarda no navegador (localStorage).
	// Se o navegador não deixar guardar, usa características do aparelho (tela, idioma, fuso, navegador) como reserva.
	function idDispositivo() {
		try {
			let id = localStorage.getItem("taro-dispositivo");
			if (!id) {
				id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
				localStorage.setItem("taro-dispositivo", id);
			}
			return id;
		} catch (e) {
			return [navigator.userAgent, screen.width, screen.height, screen.colorDepth, navigator.language, Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.hardwareConcurrency].join("|");
		}
	}
	function semanaISO(d) {
		const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
		const w = t.getUTCDay() || 7;
		t.setUTCDate(t.getUTCDate() + 4 - w);
		const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
		return [t.getUTCFullYear(), Math.ceil(((t - y0) / 864e5 + 1) / 7)];
	}
	function sortear(modo) {
		// Carta da Semana: semente = dispositivo + ano + semana → muda a cada semana e é diferente em cada aparelho
		const r = modo.semana
			? mulberry(
					(() => {
						const [y, w] = semanaISO(new Date());
						return hash(idDispositivo() + "|" + y + "-" + w);
					})(),
				)
			: rnd;
		const idx = [...DECK.keys()];
		for (let i = idx.length - 1; i > 0; i--) {
			const j = Math.floor(r() * (i + 1));
			[idx[i], idx[j]] = [idx[j], idx[i]];
		} // Fisher–Yates
		return idx.slice(0, modo.n).map((i) => ({ c: DECK[i], inv: r() < 0.5 }));
	}

	/* ============ 3. "HARDWARE" virtual ============ */
	const $ = (id) => document.getElementById(id);
	const scr = $("scr"),
		card = $("card");
	let ac = null;
	function bip(f = 900, d = 0.03, v = 0.04, tipo = "square") {
		try {
			ac = ac || new AudioContext();
			const o = ac.createOscillator(),
				g = ac.createGain();
			o.type = tipo;
			o.frequency.value = f;
			g.gain.value = v;
			o.connect(g);
			g.connect(ac.destination);
			o.start();
			o.stop(ac.currentTime + d);
		} catch (e) {}
	}
	const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

	// visor de cartas (substitui o motor com cartões físicos)
	function mostrarCarta(n, nome) {
		$("cn").textContent = n;
		$("cm").textContent = nome;
		const ci = $("ci");
		if (n > 0) {
			ci.src = DECK[n - 1].img;
			ci.alt = nome;
			ci.hidden = false;
		} else {
			ci.hidden = true;
			ci.alt = "";
		}
		const f = document.createElement("div");
		f.className = "flap";
		card.appendChild(f);
		setTimeout(() => f.remove(), 160);
		bip(200 + rnd() * 80, 0.02, 0.05, "triangle");
	}
	async function girarAte(alvo) {
		const passos = 16;
		for (let i = 0; i < passos; i++) {
			const c = DECK[Math.floor(rnd() * DECK.length)];
			mostrarCarta(c.num, c.nome);
			await dormir(55 + i * i * 1.4); // desacelera como um motor parando
		}
		mostrarCarta(alvo.num, alvo.nome);
		await dormir(500);
	}

	// desenho da carta no recibo
	function arte(c, inv) {
		return `<img class="art${inv ? " rev" : ""}" src="${c.img}" alt="${c.nome}">`;
	}
	function arteSVG(c, inv) {
		// desenho antigo, sem imagem (não usado)
		let d = "";
		if (c.maior) {
			d = `<path d="M30 16l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="30" y="66" text-anchor="middle" font-size="${c.rom.length > 3 ? 15 : 20}" font-family="Georgia,serif" fill="currentColor">${c.rom}</text>`;
		} else {
			const p = `#p-${c.naipe.id}`;
			if (c.rank > 10) {
				d = `<use href="${p}" x="18" y="22" width="24" height="24"/><text x="30" y="76" text-anchor="middle" font-size="18" font-family="Georgia,serif" fill="currentColor">${["V", "C", "Ra", "R"][c.rank - 11]}</text>`;
			} else if (c.rank === 1) {
				d = `<use href="${p}" x="12" y="32" width="36" height="36"/>`;
			} else {
				const n = c.rank,
					cols = n <= 3 ? 1 : 2,
					rows = Math.ceil(n / cols);
				for (let k = 0; k < n; k++) {
					const r = Math.floor(k / cols),
						col = k % cols,
						last = cols === 2 && n % 2 && k === n - 1;
					const x = last ? 24 : cols === 1 ? 24 : 14 + col * 20,
						y = 12 + (r + 0.5) * (76 / rows) - 6;
					d += `<use href="${p}" x="${x}" y="${y.toFixed(1)}" width="12" height="12"/>`;
				}
			}
		}
		return `<svg class="art${inv ? " rev" : ""}" viewBox="0 0 60 100" aria-hidden="true"><rect x="2" y="2" width="56" height="96" rx="3" fill="none" stroke="currentColor" stroke-width="2"/>${d}</svg>`;
	}
	function recibo(modo, tiragem) {
		const data = new Date().toLocaleDateString("pt-BR");
		const partes = tiragem
			.map(
				(x, i) => `${modo.pos ? `<div class="pos">— ${modo.pos[i].toUpperCase()} —</div>` : ""}
    <h3>${x.c.nome}</h3>${arte(x.c, x.inv)}
    <div>Orientação: ${x.inv ? "Invertida" : "Normal"}<br>Elemento: ${x.c.el}<br>${x.c.maior ? "Astro: " + x.c.astro : "Naipe: " + x.c.naipe.nome}</div>
    <hr>${modo.area ? `<div class="sm">CONSELHO · ${AREAS[modo.area].nome.toUpperCase()}</div>` : ""}<div>${texto(x, modo)}</div>`,
			)
			.join("");
		const el = document.createElement("article");
		el.className = "rc";
		el.innerHTML = `<div class="sm">MÁQUINA DE TARÔ</div><div class="sm">${modo.nome.toUpperCase()} · ${data}</div>${partes}<hr><div class="sm">até a próxima</div><button class="cp">Copiar texto</button>`;
		return el;
	}
	async function imprimir(el) {
		const w = $("rcwrap");
		w.innerHTML = "";
		w.appendChild(el);
		const alvo = Math.min(el.scrollHeight, 320);
		requestAnimationFrame(() => requestAnimationFrame(() => (el.style.height = alvo + "px")));
		for (let i = 0; i < 30; i++) {
			bip(1400 + rnd() * 300, 0.012, 0.015);
			await dormir(100);
		}
		await dormir(900);
		el.classList.add("gone");
		await dormir(650);
		const copia = el.cloneNode(true);
		copia.className = "rc";
		copia.style.height = "";
		$("tray").prepend(copia);
		w.innerHTML = "";
	}

	/* ============ 4. MÁQUINA DE ESTADOS ============ */
	// nomes dos estados (referência; ver COMO-FUNCIONA.txt)
	const ESTADOS = { boot: "Despertar", menu: "Menu", adivinhando: "Adivinhando", resultado: "Resultado", imprimir: "Imprimir?", imprimindo: "Imprimindo", tchau: "Até a próxima" };
	const S = { st: "boot", modo: 0, tiragem: [], pag: 0 };
	const titulo = `<div class="t">Máquina de Tarô</div>`;
	function tela() {
		const m = MODOS[S.modo];
		let h = "";
		switch (S.st) {
			case "boot":
				h = `${titulo}<div class="s dots">despertando</div>`;
				break;
			case "menu": {
				const extra = m.semana ? `<div class="s">semana ${semanaISO(new Date())[1]} · só sua</div>` : m.sub ? `<div class="s">${m.sub}</div>` : "";
				const dica = m.inicio ? "use ▲ ▼ para escolher uma leitura" : "aperte ● para começar";
				h = `${titulo}<div class="arr">▲</div><div class="big">${m.nome}</div><div class="arr">▼</div>${extra}<div class="s">${dica}</div>`;
				break;
			}
			case "adivinhando":
				h = `<div class="t dots">Adivinhando</div>${m.pos ? `<div class="s">${m.pos[S.pag]}</div>` : ""}`;
				break;
			case "resultado": {
				const x = S.tiragem[S.pag];
				h = `<div class="res"><img class="lci${x.inv ? " rev" : ""}" src="${x.c.img}" alt=""><div>${m.pos ? `<div class="s">${m.pos[S.pag]} · ${S.pag + 1}/3</div>` : ""}<div class="t">${x.c.nome}</div><div class="s">${x.inv ? "invertida" : "normal"}</div><div class="b">${texto(x, m)}</div></div></div><div class="s">${m.pos ? "▲▼ ver cartas · " : ""}● continuar</div>`;
				break;
			}
			case "imprimir":
				h = `<div class="t">Imprimir recibo?</div><div class="s">▲ sim &nbsp;&nbsp; ▼ não</div>`;
				break;
			case "imprimindo":
				h = `<div class="t dots">Imprimindo</div>`;
				break;
			case "tchau":
				h = `<div class="t">Até a próxima…</div>`;
				break;
		}
		scr.innerHTML = h;
		scr.classList.toggle("tight", S.st === "resultado");
		$("ledR").classList.toggle("on", ["adivinhando", "imprimindo"].includes(S.st));
	}
	function ir(st) {
		S.st = st;
		tela();
	}

	async function adivinhar() {
		const m = MODOS[S.modo];
		S.tiragem = sortear(m);
		for (S.pag = 0; S.pag < m.n; S.pag++) {
			ir("adivinhando");
			await girarAte(S.tiragem[S.pag].c);
		}
		S.pag = 0;
		if (m.n > 1) mostrarCarta(S.tiragem[0].c.num, S.tiragem[0].c.nome);
		ir("resultado");
	}
	async function despedir() {
		ir("tchau");
		await dormir(2200);
		mostrarCarta(0, "Início!");
		ir("menu");
	}

	function entrada(b) {
		const m = MODOS[S.modo];
		bip(b === "ok" ? 660 : 520, 0.04, 0.05);
		switch (S.st) {
			case "menu":
				if (b === "up") S.modo = (S.modo + MODOS.length - 1) % MODOS.length;
				if (b === "dn") S.modo = (S.modo + 1) % MODOS.length;
				if (b === "ok") {
					if (m.inicio) return;
					return adivinhar();
				} // na tela inicial o ● não faz nada
				return tela();
			case "resultado":
				if (b === "ok") return ir("imprimir");
				if (m.n > 1) {
					S.pag = (S.pag + (b === "up" ? m.n - 1 : 1)) % m.n;
					const c = S.tiragem[S.pag].c;
					mostrarCarta(c.num, c.nome);
					tela();
				}
				return;
			case "imprimir":
				if (b === "up") {
					ir("imprimindo");
					return imprimir(recibo(m, S.tiragem)).then(despedir);
				}
				if (b === "dn") return despedir();
				return;
			default:
				return; // boot, adivinhando, imprimindo, tchau: botões ignorados
		}
	}

	/* ============ 5. BOTÕES E TECLADO ============ */
	const mapa = { bUp: "up", bDn: "dn", bOk: "ok" };
	Object.entries(mapa).forEach(([id, b]) => $(id).addEventListener("click", () => entrada(b)));
	document.addEventListener("keydown", (e) => {
		if (e.target.closest && e.target.closest("button") && (e.key === "Enter" || e.key === " ")) return; // o próprio botão já dispara click
		const b = { ArrowUp: "up", ArrowDown: "dn", Enter: "ok", " ": "ok" }[e.key];
		if (!b) return;
		e.preventDefault();
		const id = Object.keys(mapa).find((k) => mapa[k] === b);
		$(id).classList.add("down");
		setTimeout(() => $(id).classList.remove("down"), 110);
		entrada(b);
	});
	$("tray").addEventListener("click", async (e) => {
		const bt = e.target.closest(".cp");
		if (!bt) return;
		const rc = bt.closest(".rc");
		const txt = rc.innerText.replace("Copiar texto", "").trim();
		try {
			await navigator.clipboard.writeText(txt);
			bt.textContent = "Copiado";
		} catch (err) {
			bt.textContent = "Não deu para copiar";
		}
		setTimeout(() => (bt.textContent = "Copiar texto"), 1600);
	});

	// posição da fenda da impressora → de onde o recibo sai
	function posFenda() {
		const l = $("left"),
			s = $("slot");
		$("rcwrap").style.setProperty("--slotY", s.offsetTop + s.offsetHeight - 2 + "px");
	}
	new ResizeObserver(posFenda).observe($("left"));

	tela();
	setTimeout(() => ir("menu"), 1800);
}
