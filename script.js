// ========================== HELPERS ==========================
function getVal(id) {
    const el = document.getElementById(id);
    if (!el) return 0;
    const n = parseFloat(el.value.replace(",", "."));
    return isNaN(n) ? 0 : n;
}

function setVal(id, val, highlight = true) {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = val;
    if (highlight) highlightField(el);
}

function highlightField(el) {
    const prevBox = el.style.boxShadow;
    const prevBorder = el.style.borderColor;
    el.style.boxShadow = "0 0 10px rgba(56,189,248,0.9)";
    el.style.borderColor = "#38bdf8";
    setTimeout(() => {
        el.style.boxShadow = prevBox || "";
        el.style.borderColor = prevBorder || "#334155";
    }, 1000);
}

function insertMessage(text) {
    let section = document.querySelector('.container');
    let msg = document.getElementById('mensagem-exemplo');
    if (!msg) {
        msg = document.createElement('div');
        msg.id = 'mensagem-exemplo';
        msg.style.marginTop = '10px';
        msg.style.padding = '8px 12px';
        msg.style.borderRadius = '8px';
        msg.style.background = '#0f172a';
        msg.style.color = '#f8fafc';
        msg.style.boxShadow = '0 4px 8px rgba(0,0,0,0.35)';
        section.appendChild(msg);
    }
    msg.innerHTML = `⚽ ${text}`;
}

// ========================== PREENCHIMENTO AUTOMÁTICO ==========================
function preencherExemploGenerico(jogo = "Flamengo x Palmeiras") {
    const t1Last = [2, 1, 3, 2, 1];
    const t1LastOpp = [1, 0, 1, 1, 1];
    const t2Last = [1, 2, 1, 0, 2];
    const t2LastOpp = [0, 1, 2, 1, 1];
    for (let i = 1; i <= 5; i++) {
        setVal(`ultimo${i}-time1-t1`, t1Last[i - 1]);
        setVal(`ultimo${i}-time2-t1`, t1LastOpp[i - 1]);
        setVal(`ultimo${i}-time1-t2`, t2Last[i - 1]);
        setVal(`ultimo${i}-time2-t2`, t2LastOpp[i - 1]);
    }

    const confrontosT1 = [2, 1, 0, 3, 1];
    const confrontosT2 = [1, 1, 2, 2, 0];
    for (let i = 1; i <= 5; i++) {
        setVal(`confronto${i}-time1`, confrontosT1[i - 1]);
        setVal(`confronto${i}-time2`, confrontosT2[i - 1]);
    }

    // Estatísticas gerais
    setVal('ganhos-time1', 3); setVal('ganhos-time2', 2);
    setVal('btts-time1', 4); setVal('btts-time2', 3);
    setVal('over25-time1', 4); setVal('over25-time2', 3);
    setVal('primeiro-gol-time1', 3); setVal('primeiro-gol-time2', 2);
    setVal('sofre-primeiro-time1', 2); setVal('sofre-primeiro-time2', 3);
    setVal('empate-vitoria-time1', 3); setVal('empate-vitoria-time2', 2);
    setVal('vitoria-1tempo-time1', 2); setVal('vitoria-1tempo-time2', 1);
    setVal('clean-sheet-time1', 1); setVal('clean-sheet-time2', 2);

    // Médias
    setVal('gols-marcados-time1', 2.1); setVal('gols-marcados-time2', 1.6);
    setVal('gols-sofridos-time1', 1.1); setVal('gols-sofridos-time2', 0.9);
    setVal('xg-time1', 1.9); setVal('xg-time2', 1.4);
    setVal('xg-sofridos-time1', 1.05); setVal('xg-sofridos-time2', 0.95);
    setVal('chutes-time1', 10.2); setVal('chutes-time2', 8.1);
    setVal('chutes-gol-time1', 4.1); setVal('chutes-gol-time2', 3.0);
    setVal('escanteios-time1', 6.5); setVal('escanteios-time2', 5.7);
    setVal('cartoes-time1', 1.8); setVal('cartoes-time2', 2.6);

    // Odds
    setVal('oddCasa', 2.10); setVal('oddEmpate', 3.30); setVal('oddFora', 3.40);
    setVal('oddMais15', 1.40); setVal('oddMais25', 2.10);
    setVal('oddMenos35', 1.65); setVal('oddAmbosMarcam', 1.85);

    insertMessage(`Exemplo carregado: ${jogo} — dados médios dos últimos 5 jogos.`);
}

// ========================== CAPTURA DE DADOS ==========================
function capturarDados() {
    const dados = {
        ultimos: {
            t1: [...Array(5)].map((_, i) => getVal(`ultimo${i + 1}-time1-t1`)),
            t1_opp: [...Array(5)].map((_, i) => getVal(`ultimo${i + 1}-time2-t1`)),
            t2: [...Array(5)].map((_, i) => getVal(`ultimo${i + 1}-time1-t2`)),
            t2_opp: [...Array(5)].map((_, i) => getVal(`ultimo${i + 1}-time2-t2`))
        },
        confronto: {
            t1: [...Array(5)].map((_, i) => getVal(`confronto${i + 1}-time1`)),
            t2: [...Array(5)].map((_, i) => getVal(`confronto${i + 1}-time2`))
        },
        stats: {
            ganhos_t1: getVal('ganhos-time1'), ganhos_t2: getVal('ganhos-time2'),
            btts_t1: getVal('btts-time1'), btts_t2: getVal('btts-time2'),
            over25_t1: getVal('over25-time1'), over25_t2: getVal('over25-time2'),
            primeiro_gol_t1: getVal('primeiro-gol-time1'), primeiro_gol_t2: getVal('primeiro-gol-time2'),
            sofre_primeiro_t1: getVal('sofre-primeiro-time1'), sofre_primeiro_t2: getVal('sofre-primeiro-time2'),
            empate_vitoria_t1: getVal('empate-vitoria-time1'), empate_vitoria_t2: getVal('empate-vitoria-time2'),
            vitoria_1t_t1: getVal('vitoria-1tempo-time1'), vitoria_1t_t2: getVal('vitoria-1tempo-time2'),
            clean_sheet_t1: getVal('clean-sheet-time1'), clean_sheet_t2: getVal('clean-sheet-time2')
        },
        medias: {
            gols_m_t1: getVal('gols-marcados-time1'), gols_m_t2: getVal('gols-marcados-time2'),
            gols_s_t1: getVal('gols-sofridos-time1'), gols_s_t2: getVal('gols-sofridos-time2'),
            xg_t1: getVal('xg-time1'), xg_t2: getVal('xg-time2'),
            xg_s_t1: getVal('xg-sofridos-time1'), xg_s_t2: getVal('xg-sofridos-time2'),
            chutes_t1: getVal('chutes-time1'), chutes_t2: getVal('chutes-time2'),
            chutes_gol_t1: getVal('chutes-gol-time1'), chutes_gol_t2: getVal('chutes-gol-time2'),
            escanteios_t1: getVal('escanteios-time1'), escanteios_t2: getVal('escanteios-time2'),
            cartoes_t1: getVal('cartoes-time1'), cartoes_t2: getVal('cartoes-time2')
        },
        odds: {
            casa: getVal('oddCasa') || 1,
            empate: getVal('oddEmpate') || 1,
            fora: getVal('oddFora') || 1,
            mais15: getVal('oddMais15') || 1,
            mais25: getVal('oddMais25') || 1,
            menos35: getVal('oddMenos35') || 1,
            ambos: getVal('oddAmbosMarcam') || 1
        }
    };
    return dados;
}

function limparTudo() {
    document.querySelectorAll('input').forEach(i => i.value = '');
    const res = document.getElementById('resultado-analise');
    if (res) res.innerHTML = '';
    const msg = document.getElementById('mensagem-exemplo');
    if (msg) msg.remove();

    const combinada = document.getElementById('resultado-combinada');
    if (combinada) combinada.innerHTML = '';
}

// ========================== EV ==========================
function calcularEV(prob, odd) {
    if (!prob || !odd) return 0;
    return Math.round((prob / 100 * odd - 1) * 100) / 100;
}

// ========================== CÁLCULO DE PROBABILIDADES ==========================
function calcularProbVitoria(dados) {
    const forcaT1 = dados.medias.gols_m_t1 + dados.medias.xg_t1 * 0.5 + dados.medias.chutes_gol_t1 * 0.2 - dados.medias.gols_s_t1 - dados.medias.xg_s_t1 * 0.5;
    const forcaT2 = dados.medias.gols_m_t2 + dados.medias.xg_t2 * 0.5 + dados.medias.chutes_gol_t2 * 0.2 - dados.medias.gols_s_t2 - dados.medias.xg_s_t2 * 0.5;
    const total = Math.max(forcaT1 + forcaT2 + 0.25, 1);
    const p1 = Math.round((forcaT1 / total) * 100);
    const p2 = Math.round((forcaT2 / total) * 100);
    return { time1: Math.max(0, p1), time2: Math.max(0, p2), empate: Math.max(0, 100 - p1 - p2) };
}

function calcularProbGols(dados) {
    const mediaGols = (dados.medias.gols_m_t1 + dados.medias.gols_m_t2 + dados.medias.xg_t1 + dados.medias.xg_t2) / 2;
    return {
        mais15: Math.min(Math.round(mediaGols * 25), 100),
        mais25: Math.min(Math.round(mediaGols * 18), 100),
        menos35: Math.max(100 - Math.round(mediaGols * 15), 5)
    };
}

function calcularBTTS(dados) {
    const t1 = dados.stats.btts_t1, t2 = dados.stats.btts_t2;
    return { btts: Math.min(Math.round(((t1 + t2) / 10) * 100), 100) };
}

function calcularEscanteios(dados) {
    const t1 = dados.medias.escanteios_t1 + dados.medias.chutes_t1 * 0.15;
    const t2 = dados.medias.escanteios_t2 + dados.medias.chutes_t2 * 0.15;
    return Math.min(Math.round((t1 + t2) * 8), 100);
}

// ========================== GERAR PALPITES ==========================
function gerarPalpitesCompletos(dados) {
    const probV = calcularProbVitoria(dados);
    const probG = calcularProbGols(dados);
    const probB = calcularBTTS(dados);
    const probE = calcularEscanteios(dados);

    const palpites = [
        { nome: 'Vitória Time 1', prob: probV.time1, justificativa: 'Ofensiva + histórico', ev: calcularEV(probV.time1, dados.odds.casa), tipo: 'vit' },
        { nome: 'Empate', prob: probV.empate, justificativa: 'Equilíbrio e empates históricos', ev: calcularEV(probV.empate, dados.odds.empate), tipo: 'emp' },
        { nome: 'Vitória Time 2', prob: probV.time2, justificativa: 'Ofensiva + histórico', ev: calcularEV(probV.time2, dados.odds.fora), tipo: 'vit' },
        { nome: '+1.5 Gols', prob: probG.mais15, justificativa: 'Média gols combinada alta', ev: calcularEV(probG.mais15, dados.odds.mais15), tipo: 'gol' },
        { nome: '+2.5 Gols', prob: probG.mais25, justificativa: 'Ataques produtivos', ev: calcularEV(probG.mais25, dados.odds.mais25), tipo: 'gol' },
        { nome: 'Menos 3.5 Gols', prob: probG.menos35, justificativa: 'Tendência a poucos gols', ev: calcularEV(probG.menos35, dados.odds.menos35), tipo: 'gol' },
        { nome: 'Ambos Marcam', prob: probB.btts, justificativa: 'Times marcam com frequência', ev: calcularEV(probB.btts, dados.odds.ambos), tipo: 'btts' },
        { nome: '+5 Escanteios', prob: probE, justificativa: 'Pressão ofensiva gera escanteios', ev: calcularEV(probE, 1.8), tipo: 'esc' }
    ];

    return palpites.sort((a, b) => b.prob - a.prob);
}

// ========================== EXIBIR RESULTADOS ==========================
function exibirResultados(dados) {
    const container = document.getElementById('resultado-analise');
    container.innerHTML = '';
    const palpites = gerarPalpitesCompletos(dados);

    palpites.forEach(p => {
        const div = document.createElement('div');
        div.style.padding = '6px 10px';
        div.style.margin = '4px 0';
        div.style.borderRadius = '8px';
        div.style.display = 'flex';
        div.style.justifyContent = 'space-between';
        div.style.alignItems = 'center';
        div.style.fontSize = '0.95rem';

        const cores = { vit: '#1e293b', emp: '#334155', gol: '#0f766e', btts: '#7c3aed', esc: '#f59e0b' };
        div.style.backgroundColor = cores[p.tipo] || '#1e293b';

        div.innerHTML = `<span>${p.nome} — ${p.prob}% (${p.justificativa})</span> <span title="EV = ${p.ev}">${p.ev > 0 ? `✅ +${p.ev}` : `❌ ${p.ev}`}</span>`;
        container.appendChild(div);
    });
}

// ========================== SUGESTÃO DE APOSTA COMBINADA ==========================
function gerarApostaCombinada(dados) {
    const palpites = gerarPalpitesCompletos(dados);

    const filtrados = palpites.filter(p => {
        const odd = (() => {
            switch (p.nome) {
                case 'Vitória Time 1': return dados.odds.casa;
                case 'Empate': return dados.odds.empate;
                case 'Vitória Time 2': return dados.odds.fora;
                case '+1.5 Gols': return dados.odds.mais15;
                case '+2.5 Gols': return dados.odds.mais25;
                case 'Menos 3.5 Gols': return dados.odds.menos35;
                case 'Ambos Marcam': return dados.odds.ambos;
                case '+5 Escanteios': return 1.8;
                default: return 1;
            }
        })();
        return odd > 2 && p.ev > 0;
    });

    const container = document.getElementById('resultado-combinada');
    container.innerHTML = ''; // limpa a aposta combinada anterior

    if (filtrados.length < 2) {
        container.innerHTML = "<span>Não há palpites suficientes com odds > 2 e EV positivo para combinar.</span>";
        return;
    }

    const combinada = filtrados.slice(0, 2);
    const oddCombinada = combinada.reduce((acc, p) => {
        const odd = (() => {
            switch (p.nome) {
                case 'Vitória Time 1': return dados.odds.casa;
                case 'Empate': return dados.odds.empate;
                case 'Vitória Time 2': return dados.odds.fora;
                case '+1.5 Gols': return dados.odds.mais15;
                case '+2.5 Gols': return dados.odds.mais25;
                case 'Menos 3.5 Gols': return dados.odds.menos35;
                case 'Ambos Marcam': return dados.odds.ambos;
                case '+5 Escanteios': return 1.8;
                default: return 1;
            }
        })();
        return acc * odd;
    }, 1);

    const div = document.createElement('div');
    div.className = 'card-combinada';
    div.innerHTML = `<strong>${combinada.map(p => p.nome).join(' + ')}</strong><br>Odd combinada: <strong>${oddCombinada.toFixed(2)}</strong>`;
    container.appendChild(div);
}


// ========================== EVENT LISTENERS ==========================
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('auto-preencher')?.addEventListener('click', () => preencherExemploGenerico());
    document.getElementById('gerar-analise')?.addEventListener('click', () => exibirResultados(capturarDados()));
    document.getElementById('limpar')?.addEventListener('click', () => limparTudo());
    document.getElementById('gerar-combinada')?.addEventListener('click', () => gerarApostaCombinada(capturarDados()));
});


























