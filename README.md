# UpGrade

> Plataforma informativa de fitness, nutrição e saúde, em português europeu.
> Prova de Aptidão Profissional (PAP) do 12.º ano — Escola Básica e Secundária de Caminha.

Um site estático que reúne o que costuma andar espalhado por dezenas de vídeos e
artigos contraditórios: como treinar, como comer, o que os suplementos fazem
realmente, e as calculadoras que dizem por onde começar.

**Sem publicidade, sem recolha de dados, com as fontes identificadas.**

---

## Índice

- [Páginas](#páginas)
- [Funcionalidades](#funcionalidades)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como executar](#como-executar)
- [Decisões técnicas](#decisões-técnicas)
- [Compatibilidade](#compatibilidade)
- [Acessibilidade](#acessibilidade)
- [Privacidade](#privacidade)
- [Fontes dos conteúdos](#fontes-dos-conteúdos)
- [Por fazer](#por-fazer)

---

## Páginas

| Ficheiro | Conteúdo |
|---|---|
| `index.html` | Página principal — destaque, percursos e os cinco princípios essenciais |
| `treinos.html` | Biblioteca de 36 exercícios com filtros + 3 planos de treino completos |
| `nutricao.html` | Macronutrientes, proteína, bulking, cutting, dia alimentar e mitos |
| `suplementos.html` | 6 suplementos classificados por grau de evidência científica |
| `calculadoras.html` | IMC, calorias/TDEE, macronutrientes, 1RM e hidratação |
| `dicas.html` | Objetivos, sono, motivação, equipamento, roupa e competição |
| `estatisticas.html` | Resultados do inquérito realizado, com metodologia e limitações |
| `faqs.html` | Perguntas frequentes em acordeão, organizadas por tema |
| `sobre.html` | O projeto, ficha técnica, parte técnica e bibliografia |
| `contactos.html` | Contactos e localização, com mapa OpenStreetMap |
| `404.html` | Página de erro com sugestões de navegação |
| `about.html`, `place.html` | Redirecionamentos para `sobre.html` e `contactos.html` |

## Funcionalidades

- **Biblioteca de exercícios filtrável** — pesquisa por texto (insensível a acentos),
  filtro por grupo muscular, material disponível e nível de experiência, tudo
  combinável. Cada exercício tem uma nota técnica com o erro mais comum.
- **Quatro calculadoras** — IMC com classificação da OMS e escala visual;
  gasto calórico diário (Mifflin-St Jeor) com repartição de macronutrientes e
  gráfico de barras; força máxima estimada (Epley + Brzycki) com tabela de
  cargas por faixa de repetições; necessidades de hidratação.
- **Tema claro e escuro** — respeita a preferência do sistema operativo e guarda
  a escolha do utilizador; aplicado antes da primeira pintura para não piscar.
- **Menu deslizante em telemóvel** — com fundo escurecido, fecho por `Escape`,
  bloqueio de scroll e estados ARIA corretos.
- **Acordeão nas FAQ**, ampliação de gráficos em caixa de luz, revelação de
  blocos ao deslocar a página, índice lateral que acompanha a leitura e botão
  de voltar ao topo.

## Estrutura do projeto

```
UPGrade/
├── index.html              Páginas do site (11 + 2 redirecionamentos)
├── treinos.html
├── nutricao.html
├── ...
├── assets/
│   ├── css/
│   │   └── styles.css      Design system completo, organizado em 10 secções
│   ├── js/
│   │   ├── main.js             Comportamento partilhado por todas as páginas
│   │   ├── calculadoras.js     As quatro calculadoras
│   │   ├── dados-exercicios.js Base de dados dos 36 exercícios
│   │   └── treinos.js          Motor de pesquisa e filtragem
│   └── img/                Imagens, gráficos do inquérito e favicons
└── README.md
```

Cada ficheiro JavaScript tem uma responsabilidade única e está isolado numa
IIFE, sem variáveis globais além do ponto de dados `UPGRADE_EXERCICIOS`.

## Como executar

O site é **estático** — não precisa de servidor, base de dados nem compilação.

**Opção 1 — abrir diretamente**

Basta abrir `index.html` no navegador.

**Opção 2 — servidor local** (recomendado, evita restrições do protocolo `file://`)

```bash
python3 -m http.server 8000
# depois abrir http://localhost:8000
```

**Opção 3 — publicar**

Sendo estático, pode ser publicado gratuitamente em GitHub Pages:
*Settings → Pages → Source: branch `main`, pasta `/root`*.

## Decisões técnicas

| Decisão | Porquê |
|---|---|
| **Sem frameworks** | HTML, CSS e JavaScript puros. Para um trabalho avaliado, o valor está em demonstrar domínio da base, não em configurar ferramentas. |
| **Variáveis CSS** | Todas as cores, tamanhos e espaçamentos vivem em `custom properties`. Mudar o tema inteiro é trocar um punhado de valores. |
| **Tipografia fluida** | `clamp()` faz o texto escalar com o ecrã sem `media queries` para cada tamanho. |
| **Mobile-first** | O inquérito mostrou que a maioria acede pelo telemóvel; o menu, as tabelas e as grelhas foram desenhados primeiro para ecrãs pequenos. |
| **Dados separados da lógica** | `dados-exercicios.js` contém apenas dados; `treinos.js` só sabe filtrar e desenhar. Acrescentar exercícios não exige tocar em lógica. |
| **Sem dependências pesadas** | Apenas a folha de ícones Bootstrap Icons e a fonte Inter, ambas com alternativas de sistema caso falhem. |
| **Redirecionamentos em vez de apagar** | `about.html` e `place.html` mudaram de nome mas continuam a funcionar, para não partir ligações antigas. |

## Acessibilidade

- Navegação completa por teclado, com indicador de foco sempre visível
- Link "saltar para o conteúdo" no início de cada página
- Hierarquia de títulos correta e marcos semânticos (`header`, `nav`, `main`, `footer`)
- Texto alternativo descritivo em todas as imagens de conteúdo
- Estados ARIA no menu, nos filtros e nas áreas de resultado das calculadoras
- Contraste verificado nos temas claro e escuro
- Respeita `prefers-reduced-motion` para quem desativa animações
- Funciona sem JavaScript nas páginas de conteúdo; onde é indispensável, há aviso `<noscript>`

## Compatibilidade

Funciona nos navegadores actuais — Safari, Chrome, Firefox e Edge — em computador
e telemóvel. Abrir o `index.html` directamente com duplo clique funciona; um
servidor local dá o comportamento idêntico ao de um site publicado.

Duas funcionalidades CSS modernas têm alternativa declarada por baixo, para que
o site continue correcto em versões mais antigas:

| Funcionalidade | Versão mínima | Sem ela |
|---|---|---|
| `color-mix()` | Safari 16.2 · Chrome 111 | Usa os `rgba()` equivalentes declarados antes |
| `overflow-x: clip` | Safari 16 · Firefox 81 | Recorre a `overflow-x: hidden` |

Testado automaticamente em Chromium com 52 verificações (biblioteca de
exercícios, calculadoras, tema, menu móvel, responsividade e ausência de erros
de consola). Não foi possível testar em WebKit no ambiente de desenvolvimento —
a compatibilidade com Safari foi assegurada por revisão das funcionalidades
usadas, não por execução.

## Privacidade

O site **não recolhe dados pessoais**, não usa cookies de rastreio e não tem
serviços de análise de tráfego. As calculadoras correm inteiramente no navegador
— os valores introduzidos nunca saem do dispositivo. A única coisa guardada
localmente é a preferência de tema claro ou escuro.

## Fontes dos conteúdos

As recomendações apoiam-se em documentos de organizações de referência:

- **Atividade física** — [OMS, *Guidelines on Physical Activity and Sedentary Behaviour* (2020)](https://www.who.int/publications/i/item/9789240015128)
- **Creatina** — [ISSN, *Position stand: safety and efficacy of creatine supplementation*](https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0173-z)
- **Proteína** — [ISSN, *Position stand: protein and exercise*](https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0177-8)
- **Volume de treino** — [Schoenfeld, Ogborn & Krieger, *Dose-response relationship between weekly resistance training volume and increases in muscle mass*](https://pubmed.ncbi.nlm.nih.gov/27433992/)
- **Metabolismo basal** — Mifflin, St Jeor *et al.* (1990)
- **Estimativa de 1RM** — Epley (1985), Brzycki (1993)

> ⚠️ **Aviso** — Este é um trabalho escolar, elaborado por alunos do ensino
> secundário. Não constitui aconselhamento médico nem nutricional. Para decisões
> que afetem a saúde, procura um médico, nutricionista ou fisiologista do exercício.

## Por fazer

- [ ] Preencher os nomes e funções da equipa em `sobre.html` (está assinalado com um comentário no código)
- [ ] Substituir os gráficos-imagem do inquérito por gráficos gerados a partir dos dados em bruto
- [ ] Adicionar um `sitemap.xml` se o site for publicado num domínio próprio

---

Projeto escolar sem fins comerciais · Escola Básica e Secundária de Caminha
