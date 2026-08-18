/**
 * UpGrade — biblioteca de exercícios com pesquisa e filtros.
 *
 * Lê os dados de `window.UPGRADE_EXERCICIOS` (dados-exercicios.js) e desenha-os
 * agrupados por grupo muscular. Os filtros combinam-se entre si: texto livre,
 * grupo muscular, material disponível e nível de experiência.
 */
(function () {
    "use strict";

    var dados = window.UPGRADE_EXERCICIOS;
    var lista = document.getElementById("lista-exercicios");
    if (!dados || !lista) return;

    var contador = document.getElementById("contador-exercicios");
    var campoPesquisa = document.getElementById("pesquisa-exercicio");
    var seletorMaterial = document.getElementById("filtro-material");
    var seletorNivel = document.getElementById("filtro-nivel");
    var chips = Array.prototype.slice.call(
        document.querySelectorAll("[data-grupo]")
    );

    /* Etiquetas legíveis para os códigos usados nos dados. */
    var NOMES_GRUPO = {
        peito: "Peito",
        costas: "Costas",
        ombros: "Ombros",
        biceps: "Bíceps",
        triceps: "Tríceps",
        pernas: "Pernas",
        core: "Abdominais e core"
    };

    var NOMES_MATERIAL = {
        barra: "Barra",
        halteres: "Halteres",
        maquina: "Máquina",
        cabo: "Polia",
        corpo: "Peso do corpo"
    };

    var NOMES_NIVEL = {
        iniciante: "Iniciante",
        intermedio: "Intermédio",
        avancado: "Avançado"
    };

    var CLASSE_NIVEL = {
        iniciante: "badge--ok",
        intermedio: "badge--info",
        avancado: "badge--warn"
    };

    /* Ordem fixa de apresentação dos grupos musculares. */
    var ORDEM = ["peito", "costas", "ombros", "biceps", "triceps", "pernas", "core"];

    /* Imagem ilustrativa de cada grupo. Bíceps e tríceps partilham a mesma. */
    var IMAGEM_GRUPO = {
        peito: "peito-img.webp",
        costas: "costas-img.jpeg",
        ombros: "ombros-img.webp",
        biceps: "biceps-img.jpeg",
        triceps: "biceps-img.jpeg",
        pernas: "pernas-img.jpeg",
        core: "abdominais-img.webp"
    };

    var estado = {
        texto: "",
        grupo: "todos",
        material: "todos",
        nivel: "todos"
    };

    /**
     * Remove acentos e passa a minúsculas, para que "biceps" encontre "bíceps".
     */
    var ACENTOS = /[\u0300-\u036f]/g;

    function normalizar(texto) {
        return texto.toLowerCase().normalize("NFD").replace(ACENTOS, "");
    }

    function escapar(texto) {
        return texto
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function corresponde(ex) {
        if (estado.grupo !== "todos" && ex.grupo !== estado.grupo) return false;
        if (estado.material !== "todos" && ex.material !== estado.material) return false;
        if (estado.nivel !== "todos" && ex.nivel !== estado.nivel) return false;

        if (estado.texto) {
            var alvo = normalizar(ex.nome + " " + ex.grupo + " " + ex.nota);
            if (alvo.indexOf(estado.texto) === -1) return false;
        }

        return true;
    }

    function cartao(ex) {
        return (
            '<article class="exercise">' +
            '<div class="exercise__top">' +
            '<h4 class="exercise__name">' +
            escapar(ex.nome) +
            "</h4>" +
            '<a class="exercise__play" href="' +
            ex.video +
            '" target="_blank" rel="noopener noreferrer" ' +
            'aria-label="Ver demonstração de ' +
            escapar(ex.nome) +
            ' no YouTube" title="Ver demonstração">' +
            '<i class="bi bi-play-fill" aria-hidden="true"></i></a>' +
            "</div>" +
            '<div class="exercise__meta">' +
            '<span class="badge ' +
            CLASSE_NIVEL[ex.nivel] +
            '">' +
            NOMES_NIVEL[ex.nivel] +
            "</span>" +
            '<span class="badge">' +
            NOMES_MATERIAL[ex.material] +
            "</span>" +
            '<span class="badge">' +
            (ex.tipo === "composto" ? "Composto" : "Isolado") +
            "</span>" +
            "</div>" +
            '<p class="exercise__note">' +
            escapar(ex.nota) +
            "</p>" +
            "</article>"
        );
    }

    function desenhar() {
        var visiveis = dados.filter(corresponde);

        if (contador) {
            contador.textContent =
                visiveis.length === 0
                    ? "Nenhum exercício encontrado"
                    : visiveis.length +
                      (visiveis.length === 1
                          ? " exercício encontrado"
                          : " exercícios encontrados");
        }

        if (visiveis.length === 0) {
            lista.innerHTML =
                '<div class="empty-state">' +
                '<i class="bi bi-search" aria-hidden="true"></i>' +
                "<p><strong>Nenhum exercício corresponde a esses filtros.</strong></p>" +
                '<p class="mb-0">Tenta uma pesquisa mais curta ou repõe os filtros.</p>' +
                "</div>";
            return;
        }

        var html = "";

        ORDEM.forEach(function (grupo) {
            var doGrupo = visiveis.filter(function (ex) {
                return ex.grupo === grupo;
            });
            if (!doGrupo.length) return;

            html +=
                '<section class="muscle-group">' +
                '<div class="muscle-group__head">' +
                '<img class="muscle-group__thumb" src="./assets/img/' +
                IMAGEM_GRUPO[grupo] +
                '" alt="" aria-hidden="true" loading="lazy">' +
                "<h3>" +
                NOMES_GRUPO[grupo] +
                "</h3>" +
                '<span class="muscle-group__count">' +
                doGrupo.length +
                (doGrupo.length === 1 ? " exercício" : " exercícios") +
                "</span>" +
                "</div>" +
                '<div class="exercise-grid">' +
                doGrupo.map(cartao).join("") +
                "</div>" +
                "</section>";
        });

        lista.innerHTML = html;
    }

    /* ------------------------------------------------------------------ Eventos */

    if (campoPesquisa) {
        campoPesquisa.addEventListener("input", function () {
            estado.texto = normalizar(campoPesquisa.value.trim());
            desenhar();
        });
    }

    chips.forEach(function (chip) {
        chip.addEventListener("click", function () {
            estado.grupo = chip.getAttribute("data-grupo");
            chips.forEach(function (c) {
                c.setAttribute("aria-pressed", String(c === chip));
            });
            desenhar();
        });
    });

    if (seletorMaterial) {
        seletorMaterial.addEventListener("change", function () {
            estado.material = seletorMaterial.value;
            desenhar();
        });
    }

    if (seletorNivel) {
        seletorNivel.addEventListener("change", function () {
            estado.nivel = seletorNivel.value;
            desenhar();
        });
    }

    var limpar = document.getElementById("limpar-filtros");
    if (limpar) {
        limpar.addEventListener("click", function () {
            estado = { texto: "", grupo: "todos", material: "todos", nivel: "todos" };
            if (campoPesquisa) campoPesquisa.value = "";
            if (seletorMaterial) seletorMaterial.value = "todos";
            if (seletorNivel) seletorNivel.value = "todos";
            chips.forEach(function (c) {
                c.setAttribute(
                    "aria-pressed",
                    String(c.getAttribute("data-grupo") === "todos")
                );
            });
            desenhar();
        });
    }

    desenhar();
})();
