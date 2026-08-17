/**
 * UpGrade — comportamento partilhado por todas as páginas.
 *
 * Módulos: tema claro/escuro, menu móvel, link activo, revelação ao scroll,
 * botão de voltar ao topo, caixa de luz para gráficos, índice lateral e ano
 * automático no rodapé.
 *
 * Nota: o script é carregado com `defer`, pelo que o DOM já existe quando corre.
 */
(function () {
    "use strict";

    var STORAGE_THEME = "upgrade:tema";

    /* ----------------------------------------------------------------------
       Tema claro / escuro
       ---------------------------------------------------------------------- */

    /**
     * Aplica um tema. `null` remove a escolha e devolve o controlo à
     * preferência do sistema operativo (`prefers-color-scheme`).
     */
    function applyTheme(theme) {
        if (theme === "light" || theme === "dark") {
            document.documentElement.setAttribute("data-theme", theme);
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
    }

    function currentTheme() {
        var saved = document.documentElement.getAttribute("data-theme");
        if (saved) return saved;
        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    }

    function initTheme() {
        var buttons = document.querySelectorAll(".theme-toggle");
        if (!buttons.length) return;

        buttons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                var next = currentTheme() === "dark" ? "light" : "dark";
                applyTheme(next);
                try {
                    localStorage.setItem(STORAGE_THEME, next);
                } catch (e) {
                    /* modo privado do navegador — ignora-se */
                }
                btn.setAttribute(
                    "aria-label",
                    next === "dark"
                        ? "Mudar para tema claro"
                        : "Mudar para tema escuro"
                );
            });
        });
    }

    /* ----------------------------------------------------------------------
       Menu de navegação em ecrãs pequenos
       ---------------------------------------------------------------------- */

    function initNav() {
        var toggle = document.querySelector(".nav-toggle");
        var nav = document.querySelector(".site-nav");
        if (!toggle || !nav) return;

        var backdrop = document.createElement("div");
        backdrop.className = "nav-backdrop";
        document.body.appendChild(backdrop);

        function setOpen(open) {
            nav.classList.toggle("is-open", open);
            backdrop.classList.toggle("is-open", open);
            document.body.classList.toggle("is-locked", open);
            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute(
                "aria-label",
                open ? "Fechar menu de navegação" : "Abrir menu de navegação"
            );
        }

        toggle.addEventListener("click", function () {
            setOpen(!nav.classList.contains("is-open"));
        });

        backdrop.addEventListener("click", function () {
            setOpen(false);
        });

        // Fechar ao escolher um destino ou ao carregar em Escape.
        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) setOpen(false);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && nav.classList.contains("is-open")) {
                setOpen(false);
                toggle.focus();
            }
        });

        // Se o ecrã crescer com o menu aberto, repõe o estado normal.
        window.matchMedia("(min-width: 921px)").addEventListener("change", function (e) {
            if (e.matches) setOpen(false);
        });
    }

    /* ----------------------------------------------------------------------
       Marcar a página actual na navegação
       ---------------------------------------------------------------------- */

    function initActiveLink() {
        var path = window.location.pathname.split("/").pop() || "index.html";

        document.querySelectorAll(".nav-list a").forEach(function (link) {
            var href = (link.getAttribute("href") || "").split("/").pop();
            if (href === path) {
                link.setAttribute("aria-current", "page");
            }
        });
    }

    /* ----------------------------------------------------------------------
       Revelar blocos à medida que entram no ecrã
       ---------------------------------------------------------------------- */

    function initReveal() {
        var items = document.querySelectorAll(".reveal");
        if (!items.length) return;

        // Sem IntersectionObserver (navegadores antigos) mostra-se tudo.
        if (!("IntersectionObserver" in window)) {
            items.forEach(function (el) {
                el.classList.add("is-visible");
            });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        items.forEach(function (el, index) {
            // Pequeno desfasamento entre elementos irmãos, para um efeito em cascata.
            el.style.transitionDelay = Math.min(index % 6, 5) * 60 + "ms";
            observer.observe(el);
        });
    }

    /* ----------------------------------------------------------------------
       Botão "voltar ao topo"
       ---------------------------------------------------------------------- */

    function initToTop() {
        var btn = document.querySelector(".to-top");
        if (!btn) return;

        var ticking = false;

        function update() {
            btn.classList.toggle("is-visible", window.scrollY > 600);
            ticking = false;
        }

        window.addEventListener(
            "scroll",
            function () {
                if (ticking) return;
                ticking = true;
                window.requestAnimationFrame(update);
            },
            { passive: true }
        );

        btn.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        update();
    }

    /* ----------------------------------------------------------------------
       Caixa de luz — ampliar os gráficos das estatísticas
       ---------------------------------------------------------------------- */

    function initLightbox() {
        var targets = document.querySelectorAll("[data-lightbox]");
        if (!targets.length) return;

        var box = document.createElement("div");
        box.className = "lightbox";
        box.setAttribute("role", "dialog");
        box.setAttribute("aria-modal", "true");
        box.setAttribute("aria-label", "Gráfico ampliado");
        box.innerHTML =
            '<button class="lightbox__close" type="button" aria-label="Fechar">' +
            '<i class="bi bi-x-lg" aria-hidden="true"></i></button><img alt="">';
        document.body.appendChild(box);

        var image = box.querySelector("img");
        var closeBtn = box.querySelector(".lightbox__close");
        var lastFocused = null;

        function open(src, alt) {
            lastFocused = document.activeElement;
            image.src = src;
            image.alt = alt || "";
            box.classList.add("is-open");
            document.body.classList.add("is-locked");
            closeBtn.focus();
        }

        function close() {
            box.classList.remove("is-open");
            document.body.classList.remove("is-locked");
            image.removeAttribute("src");
            if (lastFocused) lastFocused.focus();
        }

        targets.forEach(function (img) {
            img.addEventListener("click", function () {
                open(img.currentSrc || img.src, img.alt);
            });
        });

        closeBtn.addEventListener("click", close);

        box.addEventListener("click", function (event) {
            if (event.target === box) close();
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && box.classList.contains("is-open")) close();
        });
    }

    /* ----------------------------------------------------------------------
       Índice lateral: destacar a secção visível
       ---------------------------------------------------------------------- */

    function initToc() {
        var links = document.querySelectorAll(".toc a[href^='#']");
        if (!links.length || !("IntersectionObserver" in window)) return;

        var map = {};
        var sections = [];

        links.forEach(function (link) {
            var id = link.getAttribute("href").slice(1);
            var section = document.getElementById(id);
            if (!section) return;
            map[id] = link;
            sections.push(section);
        });

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    links.forEach(function (l) {
                        l.classList.remove("is-active");
                    });
                    var active = map[entry.target.id];
                    if (active) active.classList.add("is-active");
                });
            },
            { rootMargin: "-20% 0px -70% 0px" }
        );

        sections.forEach(function (s) {
            observer.observe(s);
        });
    }

    /* ----------------------------------------------------------------------
       Ano automático no rodapé
       ---------------------------------------------------------------------- */

    function initYear() {
        document.querySelectorAll("[data-year]").forEach(function (el) {
            el.textContent = String(new Date().getFullYear());
        });
    }

    /* ---------------------------------------------------------------------- */

    initTheme();
    initNav();
    initActiveLink();
    initReveal();
    initToTop();
    initLightbox();
    initToc();
    initYear();
})();
