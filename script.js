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

// ========================== CAPTURA DE DADOS ==========================
function capturarDados() {
    return {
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
            ambos: getVal('oddAmbosMarcam') || 1,
            escanteios: getVal('oddEscanteios') || 1
        }
    };
}

// ========================== LIMPAR ==========================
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

// ========================== CÁLCULOS ==========================
function calcularProbVitoria(dados) {
    const ataqueT1 = dados.medias.gols_m_t1 + dados.medias.xg_t1 + dados.medias.chutes_gol_t1 * 0.1;
    const defesaT1 = dados.medias.gols_s_t1 + dados.medias.xg_s_t1;
    const ataqueT2 = dados.medias.gols_m_t2 + dados.medias.xg_t2 + dados.medias.chutes_gol_t2 * 0.1;
    const defesaT2 = dados.medias.gols_s_t2 + dados.medias.xg_s_t2;

    let relT1 = ataqueT1 / (ataqueT1 + defesaT2);
    let relT2 = ataqueT2 / (ataqueT2 + defesaT1);

    const historicoEmpate = 0.2;
    const totalRel = relT1 + relT2;
    relT1 = (relT1 / totalRel) * (1 - historicoEmpate);
    relT2 = (relT2 / totalRel) * (1 - historicoEmpate);

    return {
        time1: Math.round(relT1 * 100),
        time2: Math.round(relT2 * 100),
        empate: Math.round(historicoEmpate * 100)
    };
}

function calcularProbGols(dados) {
    // Ponderação: 50% gols marcados, 30% xG, 20% chutes ao gol
    const ataqueT1 = dados.medias.gols_m_t1 * 0.5 + dados.medias.xg_t1 * 0.3 + dados.medias.chutes_gol_t1 * 0.2;
    const ataqueT2 = dados.medias.gols_m_t2 * 0.5 + dados.medias.xg_t2 * 0.3 + dados.medias.chutes_gol_t2 * 0.2;

    const mediaCombinada = (ataqueT1 + ataqueT2) / 2;

    // Histórico Over 1.5 e Over 2.5 (média últimos jogos)
    const historicoOver15 = (dados.ultimos.t1.reduce((a, b) => a + b, 0) + dados.ultimos.t2.reduce((a, b) => a + b, 0)) / 10;
    const historicoOver25 = ((dados.stats.over25_t1 + dados.stats.over25_t2) / 2) * 10;

    // Probabilidade de +1.5 Gols
    let probMais15 = Math.round(mediaCombinada * 18 + historicoOver15 * 12);
    if (probMais15 > 100) probMais15 = 100;

    // Probabilidade de +2.5 Gols (sempre <= +1.5)
    let probMais25 = Math.round(mediaCombinada * 12 + historicoOver25 * 8);
    if (probMais25 > probMais15) probMais25 = probMais15;

    // Probabilidade de Menos 3.5 Gols (complementar)
    let probMenos35 = Math.round(100 - probMais25 * 0.85);
    if (probMenos35 < 0) probMenos35 = 0;

    return { mais15: probMais15, mais25: probMais25, menos35: probMenos35 };
}




function calcularBTTS(dados) {
    const prob = Math.min(Math.round((dados.stats.btts_t1 + dados.stats.btts_t2) / 2 * 20), 100);
    return { btts: prob };
}

function calcularEscanteios(dados) {
    const mediaEsc = (dados.medias.escanteios_t1 + dados.medias.escanteios_t2) / 2;
    return Math.min(Math.round(mediaEsc * 10), 100);
}

// ========================== GERAR PALPITES COMPLETOS ==========================
function gerarPalpitesCompletos(dados) {
    const probV = calcularProbVitoria(dados);
    const probG = calcularProbGols(dados);
    const probB = calcularBTTS(dados);
    const probE = calcularEscanteios(dados);

    const palpites = [
        // Resultado
        { nome: 'Vitória Time 1', prob: probV.time1, justificativa: 'Ofensiva + histórico', ev: calcularEV(probV.time1, dados.odds.casa), tipo: 'vit' },
        { nome: 'Empate', prob: probV.empate, justificativa: 'Equilíbrio e empates históricos', ev: calcularEV(probV.empate, dados.odds.empate), tipo: 'emp' },
        { nome: 'Vitória Time 2', prob: probV.time2, justificativa: 'Ofensiva + histórico', ev: calcularEV(probV.time2, dados.odds.fora), tipo: 'vit' },

        // Gols / Ambos Marcam
        { nome: '+1.5 Gols', prob: probG.mais15, justificativa: 'Média + xG + chutes', ev: calcularEV(probG.mais15, dados.odds.mais15), tipo: 'gol' },
        { nome: '+2.5 Gols', prob: probG.mais25, justificativa: 'Média + histórico', ev: calcularEV(probG.mais25, dados.odds.mais25), tipo: 'gol' },
        { nome: 'Menos 3.5 Gols', prob: probG.menos35, justificativa: 'Tendência a poucos gols', ev: calcularEV(probG.menos35, dados.odds.menos35), tipo: 'gol' },
        { nome: 'Ambos Marcam', prob: probB.btts, justificativa: 'Times marcam com frequência', ev: calcularEV(probB.btts, dados.odds.ambos), tipo: 'btts' },

        // Escanteios
        { nome: '+5 Escanteios', prob: probE, justificativa: 'Pressão ofensiva gera escanteios', ev: dados.odds.escanteios ? calcularEV(probE, dados.odds.escanteios) : 0, tipo: 'esc' }
    ];

    // Ajustes lógicos
    if (probG.mais15 > probB.btts) palpites.find(p => p.nome === 'Ambos Marcam').prob = Math.min(probB.btts, probG.mais15 - 10);
    if (probG.mais25 > probG.menos35) palpites.find(p => p.nome === 'Menos 3.5 Gols').prob = Math.min(probG.menos35, probG.mais25 - 10);

    // Ordenar **do maior para o menor** com base na probabilidade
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

// ========================== APOSTA COMBINADA ==========================
function gerarApostaCombinadaInteligente(dados) {
    const palpites = gerarPalpitesCompletos(dados);

    const categorias = {
        resultado: palpites.filter(p => ['Vitória Time 1', 'Empate', 'Vitória Time 2'].includes(p.nome)),
        gols: palpites.filter(p => ['+1.5 Gols', '+2.5 Gols', 'Menos 3.5 Gols', 'Ambos Marcam'].includes(p.nome)),
        escanteios: palpites.filter(p => p.nome === '+5 Escanteios')
    };

    const melhorProb = arr => arr.length ? arr.reduce((a, b) => a.prob > b.prob ? a : b) : null;
    const combinada = [];

    const palpiteResultado = melhorProb(categorias.resultado);
    if (palpiteResultado) combinada.push(palpiteResultado);

    let palpiteGol = null;
    const probMais15 = categorias.gols.find(p => p.nome === '+1.5 Gols')?.prob || 0;
    const probMais25 = categorias.gols.find(p => p.nome === '+2.5 Gols')?.prob || 0;
    const probMenos35 = categorias.gols.find(p => p.nome === 'Menos 3.5 Gols')?.prob || 0;
    const probBtts = categorias.gols.find(p => p.nome === 'Ambos Marcam')?.prob || 0;

    const opcoesGol = [];
    if (probMais15 > probBtts && probMais15 > 30) opcoesGol.push(categorias.gols.find(p => p.nome === '+1.5 Gols'));
    else if (probBtts > 30) opcoesGol.push(categorias.gols.find(p => p.nome === 'Ambos Marcam'));
    if (probMais25 > probMenos35 && probMais25 > 30) opcoesGol.push(categorias.gols.find(p => p.nome === '+2.5 Gols'));
    else if (probMenos35 > 30) opcoesGol.push(categorias.gols.find(p => p.nome === 'Menos 3.5 Gols'));

    palpiteGol = melhorProb(opcoesGol.filter(p => p));
    if (palpiteGol) combinada.push(palpiteGol);

    const palpiteEsc = melhorProb(categorias.escanteios);
    if (palpiteEsc && palpiteEsc.prob > 50) combinada.push(palpiteEsc);

    const selecionados = combinada.filter(p => p).slice(0, 4);
    const oddCombinada = selecionados.reduce((acc, p) => {
        let odd = 1;
        switch (p.nome) {
            case 'Vitória Time 1': odd = dados.odds.casa; break;
            case 'Empate': odd = dados.odds.empate; break;
            case 'Vitória Time 2': odd = dados.odds.fora; break;
            case '+1.5 Gols': odd = dados.odds.mais15; break;
            case '+2.5 Gols': odd = dados.odds.mais25; break;
            case 'Menos 3.5 Gols': odd = dados.odds.menos35; break;
            case 'Ambos Marcam': odd = dados.odds.ambos; break;
            case '+5 Escanteios': odd = dados.odds.escanteios; break;
        }
        return acc * odd;
    }, 1);

    const container = document.getElementById('resultado-combinada');
    container.innerHTML = '';
    const div = document.createElement('div');
    div.className = 'card-combinada';
    div.innerHTML = `<strong>${selecionados.map(p => p.nome).join(' + ')}</strong><br>Odd combinada: <strong>${oddCombinada.toFixed(2)}</strong>`;
    container.appendChild(div);
}

function gerarApostaCombinadaValidada() {
    const dados = capturarDados();
    gerarApostaCombinadaInteligente(dados);
}

// ========================== EVENT LISTENERS ==========================
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('auto-preencher')?.addEventListener('click', preencherExemplo);
    document.getElementById('gerar-analise')?.addEventListener('click', () => exibirResultados(capturarDados()));
    document.getElementById('gerar-combinada')?.addEventListener('click', gerarApostaCombinadaValidada);
    document.getElementById('limpar')?.addEventListener('click', limparTudo);
});

// ========================== PREENCHIMENTO AUTOMÁTICO ==========================
function preencherExemplo() {
    for (let i = 1; i <= 5; i++) {
        setVal(`ultimo${i}-time1-t1`, 1); setVal(`ultimo${i}-time2-t1`, 2);
        setVal(`ultimo${i}-time1-t2`, 2); setVal(`ultimo${i}-time2-t2`, 1);
        setVal(`confronto${i}-time1`, 1); setVal(`confronto${i}-time2`, 2);
    }

    setVal('ganhos-time1', 2); setVal('ganhos-time2', 1);
    setVal('btts-time1', 1); setVal('btts-time2', 1);
    setVal('over25-time1', 1); setVal('over25-time2', 0);
    setVal('primeiro-gol-time1', 1); setVal('primeiro-gol-time2', 0);
    setVal('sofre-primeiro-time1', 0); setVal('sofre-primeiro-time2', 1);
    setVal('empate-vitoria-time1', 1); setVal('empate-vitoria-time2', 0);
    setVal('vitoria-1tempo-time1', 1); setVal('vitoria-1tempo-time2', 0);
    setVal('clean-sheet-time1', 0); setVal('clean-sheet-time2', 0);

    setVal('gols-marcados-time1', 2); setVal('gols-marcados-time2', 1);
    setVal('gols-sofridos-time1', 1); setVal('gols-sofridos-time2', 2);
    setVal('xg-time1', 1.2); setVal('xg-time2', 0.8);
    setVal('xg-sofridos-time1', 1.1); setVal('xg-sofridos-time2', 1);
    setVal('chutes-time1', 10); setVal('chutes-time2', 8);
    setVal('chutes-gol-time1', 5); setVal('chutes-gol-time2', 4);
    setVal('escanteios-time1', 6); setVal('escanteios-time2', 4);
    setVal('cartoes-time1', 1); setVal('cartoes-time2', 2);

    setVal('oddCasa', 1.9); setVal('oddEmpate', 3.2); setVal('oddFora', 2.5);
    setVal('oddMais15', 1.5); setVal('oddMais25', 2.0); setVal('oddMenos35', 1.7);
    setVal('oddAmbosMarcam', 1.8); setVal('oddEscanteios', 1.6);

    insertMessage("Exemplo preenchido!");
}





























