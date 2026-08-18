/**
 * UpGrade — calculadoras de saúde e treino.
 *
 * Fórmulas usadas (todas de domínio público e amplamente validadas):
 *   IMC        peso (kg) / altura (m)²                        — classificação da OMS
 *   TMB        Mifflin-St Jeor (1990)                         — mais exacta que Harris-Benedict
 *   TDEE       TMB × factor de actividade                     — Nível de Actividade Física
 *   Macros     proteína por kg + gordura em % das calorias    — restante em hidratos
 *   1RM        média entre Epley (1985) e Brzycki (1993)
 *   Água       35 ml por kg + reposição do que se perde a treinar
 *
 * Os resultados são estimativas estatísticas: servem como ponto de partida,
 * não substituem avaliação de um profissional de saúde.
 */
(function () {
    "use strict";

    /* ----------------------------------------------------------------------
       Auxiliares
       ---------------------------------------------------------------------- */

    var $ = function (sel, root) {
        return (root || document).querySelector(sel);
    };

    /** Lê um campo numérico e devolve NaN se estiver vazio ou for inválido. */
    function num(id) {
        var el = document.getElementById(id);
        if (!el || el.value.trim() === "") return NaN;
        return parseFloat(el.value.replace(",", "."));
    }

    /** Lê o valor do botão de rádio seleccionado de um grupo. */
    function radio(name) {
        var el = document.querySelector('input[name="' + name + '"]:checked');
        return el ? el.value : null;
    }

    /** Formata um número com separador decimal português. */
    function fmt(value, decimals) {
        return value.toLocaleString("pt-PT", {
            minimumFractionDigits: decimals || 0,
            maximumFractionDigits: decimals || 0
        });
    }

    /** Escreve uma mensagem de erro na área de resultado. */
    function showError(output, message) {
        output.innerHTML =
            '<p class="calc__placeholder"><i class="bi bi-exclamation-triangle" ' +
            'aria-hidden="true"></i><br>' +
            message +
            "</p>";
    }

    /**
     * Liga um formulário de calculadora à sua função de cálculo.
     * A função recebe o elemento de saída e devolve HTML (ou null em caso de erro).
     */
    function connect(formId, outputId, compute) {
        var form = document.getElementById(formId);
        var output = document.getElementById(outputId);
        if (!form || !output) return;

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var html = compute(output);
            if (html) {
                output.innerHTML = html;
                // Anuncia o resultado a leitores de ecrã.
                output.setAttribute("aria-busy", "false");
            }
        });

        form.addEventListener("reset", function () {
            window.setTimeout(function () {
                output.innerHTML =
                    '<p class="calc__placeholder">Preenche os campos e carrega em ' +
                    "<strong>Calcular</strong>.</p>";
            }, 0);
        });
    }

    /* ----------------------------------------------------------------------
       1. Índice de Massa Corporal
       ---------------------------------------------------------------------- */

    /** Classificação da OMS para adultos. */
    var IMC_CLASSES = [
        { max: 18.5, nome: "Baixo peso", badge: "badge--info" },
        { max: 25, nome: "Peso normal", badge: "badge--ok" },
        { max: 30, nome: "Excesso de peso", badge: "badge--warn" },
        { max: 35, nome: "Obesidade grau I", badge: "badge--warn" },
        { max: 40, nome: "Obesidade grau II", badge: "badge--danger" },
        { max: Infinity, nome: "Obesidade grau III", badge: "badge--danger" }
    ];

    function classifyIMC(imc) {
        for (var i = 0; i < IMC_CLASSES.length; i++) {
            if (imc < IMC_CLASSES[i].max) return IMC_CLASSES[i];
        }
        return IMC_CLASSES[IMC_CLASSES.length - 1];
    }

    connect("form-imc", "out-imc", function (output) {
        var peso = num("imc-peso");
        var altura = num("imc-altura");

        if (isNaN(peso) || isNaN(altura)) {
            showError(output, "Preenche o peso e a altura.");
            return null;
        }

        // Aceita a altura em metros (1,75) ou em centímetros (175).
        if (altura > 3) altura = altura / 100;

        if (peso < 20 || peso > 300 || altura < 1 || altura > 2.5) {
            showError(output, "Valores fora do intervalo esperado. Verifica os dados.");
            return null;
        }

        var imc = peso / (altura * altura);
        var classe = classifyIMC(imc);

        // Intervalo de peso correspondente a um IMC entre 18,5 e 24,9.
        var pesoMin = 18.5 * altura * altura;
        var pesoMax = 24.9 * altura * altura;

        // Posição do marcador na escala visual (15 a 40 mapeado para 0–100 %).
        var pos = Math.max(0, Math.min(100, ((imc - 15) / 25) * 100));

        return (
            '<div class="result-label">O teu IMC</div>' +
            '<div class="result-value">' +
            fmt(imc, 1) +
            " <small>kg/m²</small></div>" +
            '<div class="badge-row"><span class="badge ' +
            classe.badge +
            '">' +
            classe.nome +
            "</span></div>" +
            '<div class="imc-scale">' +
            '<div class="imc-scale__track">' +
            '<span class="imc-scale__marker" style="left:' +
            pos.toFixed(1) +
            '%"></span></div>' +
            '<div class="imc-scale__labels"><span>15</span><span>18,5</span>' +
            "<span>25</span><span>30</span><span>35</span><span>40</span></div>" +
            "</div>" +
            '<ul class="result-list">' +
            '<li><span class="k">Peso saudável para a tua altura</span>' +
            '<span class="v">' +
            fmt(pesoMin, 1) +
            " – " +
            fmt(pesoMax, 1) +
            " kg</span></li>" +
            '<li><span class="k">Altura considerada</span><span class="v">' +
            fmt(altura, 2) +
            " m</span></li>" +
            "</ul>" +
            '<p class="text-muted mb-0" style="font-size:.82rem;margin-top:1rem">' +
            "O IMC não distingue massa muscular de gordura. Quem treina a sério " +
            "pode ter um IMC alto sem excesso de gordura — usa-o como indicador " +
            "geral, não como veredicto.</p>"
        );
    });

    /* ----------------------------------------------------------------------
       2. Metabolismo basal, gasto diário e macronutrientes
       ---------------------------------------------------------------------- */

    var ACTIVITY = {
        "1.2": "Sedentário — trabalho parado, sem treino",
        "1.375": "Leve — treino 1 a 3 vezes por semana",
        "1.55": "Moderado — treino 3 a 5 vezes por semana",
        "1.725": "Intenso — treino 6 a 7 vezes por semana",
        "1.9": "Muito intenso — atleta ou trabalho físico pesado"
    };

    var GOALS = {
        cut: { nome: "Perder gordura", ajuste: -0.2, prot: 2.2, gorduraPct: 0.25 },
        manter: { nome: "Manter peso", ajuste: 0, prot: 1.8, gorduraPct: 0.28 },
        bulk: { nome: "Ganhar massa", ajuste: 0.12, prot: 1.9, gorduraPct: 0.25 }
    };

    connect("form-tdee", "out-tdee", function (output) {
        var peso = num("tdee-peso");
        var altura = num("tdee-altura");
        var idade = num("tdee-idade");
        var sexo = radio("tdee-sexo");
        var fator = parseFloat($("#tdee-atividade").value);
        var objetivo = $("#tdee-objetivo").value;

        if (isNaN(peso) || isNaN(altura) || isNaN(idade) || !sexo) {
            showError(output, "Preenche todos os campos para calcular.");
            return null;
        }

        if (altura < 3) altura = altura * 100; // aceita metros

        if (idade < 10 || idade > 100 || peso < 25 || peso > 300) {
            showError(output, "Valores fora do intervalo esperado. Verifica os dados.");
            return null;
        }

        // Mifflin-St Jeor
        var tmb = 10 * peso + 6.25 * altura - 5 * idade + (sexo === "m" ? 5 : -161);
        var tdee = tmb * fator;

        var meta = GOALS[objetivo];
        var alvo = tdee * (1 + meta.ajuste);

        // Macronutrientes: proteína por kg, gordura em % das calorias, resto hidratos.
        var proteinaG = peso * meta.prot;
        var gorduraG = (alvo * meta.gorduraPct) / 9;
        var hidratosG = (alvo - proteinaG * 4 - gorduraG * 9) / 4;

        // Se sobrar pouco para hidratos, reduz-se a gordura antes de ir a negativo.
        if (hidratosG < 30) {
            gorduraG = Math.max(peso * 0.6, (alvo - proteinaG * 4 - 30 * 4) / 9);
            hidratosG = (alvo - proteinaG * 4 - gorduraG * 9) / 4;
        }

        var kcalProt = proteinaG * 4;
        var kcalGord = gorduraG * 9;
        var kcalHc = hidratosG * 4;
        var total = kcalProt + kcalGord + kcalHc;

        var pctProt = (kcalProt / total) * 100;
        var pctHc = (kcalHc / total) * 100;
        var pctGord = (kcalGord / total) * 100;

        var diff = alvo - tdee;
        var diffTexto =
            diff === 0
                ? "igual ao gasto estimado"
                : (diff > 0 ? "+" : "−") +
                  fmt(Math.abs(diff), 0) +
                  " kcal face ao gasto estimado";

        return (
            '<div class="result-label">Calorias diárias — ' +
            meta.nome.toLowerCase() +
            "</div>" +
            '<div class="result-value">' +
            fmt(alvo, 0) +
            " <small>kcal</small></div>" +
            '<p class="text-muted" style="font-size:.85rem">' +
            diffTexto +
            "</p>" +
            '<div class="macro-bar" role="img" aria-label="Distribuição de macronutrientes">' +
            '<span class="m-prot" style="width:' +
            pctProt.toFixed(1) +
            '%"></span>' +
            '<span class="m-hc" style="width:' +
            pctHc.toFixed(1) +
            '%"></span>' +
            '<span class="m-gord" style="width:' +
            pctGord.toFixed(1) +
            '%"></span></div>' +
            '<div class="macro-legend">' +
            '<span><i style="background:#ef4444"></i>Proteína ' +
            fmt(pctProt, 0) +
            "%</span>" +
            '<span><i style="background:#3b82f6"></i>Hidratos ' +
            fmt(pctHc, 0) +
            "%</span>" +
            '<span><i style="background:#f59e0b"></i>Gordura ' +
            fmt(pctGord, 0) +
            "%</span></div>" +
            '<ul class="result-list">' +
            '<li><span class="k">Proteína</span><span class="v">' +
            fmt(proteinaG, 0) +
            " g</span></li>" +
            '<li><span class="k">Hidratos de carbono</span><span class="v">' +
            fmt(hidratosG, 0) +
            " g</span></li>" +
            '<li><span class="k">Gordura</span><span class="v">' +
            fmt(gorduraG, 0) +
            " g</span></li>" +
            '<li><span class="k">Metabolismo basal (TMB)</span><span class="v">' +
            fmt(tmb, 0) +
            " kcal</span></li>" +
            '<li><span class="k">Gasto total estimado (TDEE)</span><span class="v">' +
            fmt(tdee, 0) +
            " kcal</span></li>" +
            "</ul>" +
            '<p class="text-muted mb-0" style="font-size:.82rem;margin-top:1rem">' +
            "Fórmula de Mifflin-St Jeor com factor de actividade " +
            fmt(fator, 3).replace(",000", "") +
            ". Pesa-te à mesma hora durante duas semanas e ajusta as calorias " +
            "conforme a balança responder.</p>"
        );
    });

    /* ----------------------------------------------------------------------
       3. Repetição máxima (1RM)
       ---------------------------------------------------------------------- */

    var RM_PERCENT = [
        { reps: 1, pct: 100 },
        { reps: 3, pct: 93 },
        { reps: 5, pct: 87 },
        { reps: 8, pct: 78 },
        { reps: 10, pct: 74 },
        { reps: 12, pct: 70 },
        { reps: 15, pct: 65 }
    ];

    connect("form-1rm", "out-1rm", function (output) {
        var peso = num("rm-peso");
        var reps = num("rm-reps");

        if (isNaN(peso) || isNaN(reps)) {
            showError(output, "Indica a carga e o número de repetições.");
            return null;
        }

        if (reps < 1 || reps > 15) {
            showError(
                output,
                "As fórmulas só são fiáveis entre 1 e 15 repetições."
            );
            return null;
        }

        if (peso <= 0 || peso > 600) {
            showError(output, "Carga fora do intervalo esperado.");
            return null;
        }

        var epley = peso * (1 + reps / 30);
        var brzycki = peso * (36 / (37 - reps));
        var media = (epley + brzycki) / 2;

        var linhas = RM_PERCENT.map(function (r) {
            return (
                '<li><span class="k">' +
                r.reps +
                (r.reps === 1 ? " repetição" : " repetições") +
                " <small>(" +
                r.pct +
                "%)</small></span>" +
                '<span class="v">' +
                fmt((media * r.pct) / 100, 1) +
                " kg</span></li>"
            );
        }).join("");

        return (
            '<div class="result-label">Força máxima estimada</div>' +
            '<div class="result-value">' +
            fmt(media, 1) +
            " <small>kg</small></div>" +
            '<p class="text-muted" style="font-size:.85rem">Média entre Epley (' +
            fmt(epley, 1) +
            " kg) e Brzycki (" +
            fmt(brzycki, 1) +
            " kg).</p>" +
            '<div class="result-label" style="margin-top:1rem">Cargas de treino</div>' +
            '<ul class="result-list">' +
            linhas +
            "</ul>" +
            '<p class="text-muted mb-0" style="font-size:.82rem;margin-top:1rem">' +
            "Estimativa a partir de uma série levada perto da falha. Nunca tentes " +
            "uma máxima real sozinho nem sem aquecimento progressivo.</p>"
        );
    });

    /* ----------------------------------------------------------------------
       4. Necessidades de água
       ---------------------------------------------------------------------- */

    connect("form-agua", "out-agua", function (output) {
        var peso = num("agua-peso");
        var minutos = num("agua-treino");
        var clima = $("#agua-clima").value;

        if (isNaN(peso)) {
            showError(output, "Indica o teu peso.");
            return null;
        }

        if (isNaN(minutos)) minutos = 0;

        if (peso < 25 || peso > 300 || minutos < 0 || minutos > 480) {
            showError(output, "Valores fora do intervalo esperado.");
            return null;
        }

        var base = peso * 35; // ml — referência comum para adultos
        var treino = (minutos / 60) * 600; // ~600 ml por hora de exercício
        var extraClima = clima === "quente" ? base * 0.15 : 0;
        var total = base + treino + extraClima;

        var copos = Math.round(total / 250);

        return (
            '<div class="result-label">Água por dia</div>' +
            '<div class="result-value">' +
            fmt(total / 1000, 1) +
            " <small>litros</small></div>" +
            '<p class="text-muted" style="font-size:.85rem">Cerca de ' +
            copos +
            " copos de 250 ml ao longo do dia.</p>" +
            '<ul class="result-list">' +
            '<li><span class="k">Necessidade base (35 ml/kg)</span><span class="v">' +
            fmt(base, 0) +
            " ml</span></li>" +
            '<li><span class="k">Reposição do treino</span><span class="v">' +
            fmt(treino, 0) +
            " ml</span></li>" +
            '<li><span class="k">Ajuste pelo clima</span><span class="v">' +
            fmt(extraClima, 0) +
            " ml</span></li>" +
            "</ul>" +
            '<p class="text-muted mb-0" style="font-size:.82rem;margin-top:1rem">' +
            "Sopa, fruta e legumes também contam. Um indicador simples e fiável: " +
            "urina de cor clara ao longo do dia.</p>"
        );
    });
})();
