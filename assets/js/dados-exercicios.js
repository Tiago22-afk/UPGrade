/**
 * UpGrade — base de dados de exercícios.
 *
 * Cada exercício tem:
 *   nome         designação em português europeu
 *   grupo        grupo muscular principal
 *   tipo         "composto" (várias articulações) ou "isolado" (uma articulação)
 *   nivel        iniciante | intermedio | avancado
 *   material     barra | halteres | maquina | cabo | corpo
 *   nota         indicação técnica curta — o erro mais comum ou a chave do exercício
 *   video        demonstração em vídeo
 *
 * Os vídeos marcados como pesquisa abrem os resultados do YouTube para o
 * exercício, em vez de apontarem para um vídeo específico que possa ser
 * removido pelo autor.
 */
window.UPGRADE_EXERCICIOS = (function () {
    "use strict";

    /** Constrói um link de pesquisa no YouTube para um exercício. */
    function pesquisa(termo) {
        return (
            "https://www.youtube.com/results?search_query=" +
            encodeURIComponent(termo + " técnica execução")
        );
    }

    /** Atalho para um vídeo concreto já validado. */
    function video(id) {
        return "https://www.youtube.com/watch?v=" + id;
    }

    return [
        /* ---------------------------------------------------------------- Peito */
        {
            nome: "Supino reto com barra",
            grupo: "peito",
            tipo: "composto",
            nivel: "intermedio",
            material: "barra",
            nota: "Omoplatas juntas e apoiadas no banco. A barra desce ao meio do peito, não ao pescoço.",
            video: video("Kr2erpSyu3M")
        },
        {
            nome: "Supino inclinado com halteres",
            grupo: "peito",
            tipo: "composto",
            nivel: "intermedio",
            material: "halteres",
            nota: "Banco entre 30° e 45°. Acima disso o esforço passa para os ombros.",
            video: video("F4Q1g2z8MWM")
        },
        {
            nome: "Aberturas (crucifixo)",
            grupo: "peito",
            tipo: "isolado",
            nivel: "intermedio",
            material: "halteres",
            nota: "Cotovelos ligeiramente fletidos e fixos. É um arco, não um empurrão.",
            video: video("J1YnmuweOkM")
        },
        {
            nome: "Flexões de braços",
            grupo: "peito",
            tipo: "composto",
            nivel: "iniciante",
            material: "corpo",
            nota: "Corpo em linha reta da cabeça aos calcanhares. Anca não desce nem sobe.",
            video: pesquisa("flexões de braços")
        },
        {
            nome: "Peck deck (voador)",
            grupo: "peito",
            tipo: "isolado",
            nivel: "iniciante",
            material: "maquina",
            nota: "Ajusta o banco para que as pegas fiquem à altura do peito.",
            video: pesquisa("peck deck voador peito máquina")
        },

        /* --------------------------------------------------------------- Costas */
        {
            nome: "Puxada aberta na polia",
            grupo: "costas",
            tipo: "composto",
            nivel: "iniciante",
            material: "cabo",
            nota: "Puxa com os cotovelos para baixo e para trás, não com as mãos.",
            video: video("9FFLBDWXSZA")
        },
        {
            nome: "Voador dorsal (crucifixo inverso)",
            grupo: "costas",
            tipo: "isolado",
            nivel: "iniciante",
            material: "maquina",
            nota: "Trabalha a parte de trás dos ombros e o meio das costas. Carga leve, execução limpa.",
            video: video("qXHlY6Yp7h4")
        },
        {
            nome: "Remada curvada com barra",
            grupo: "costas",
            tipo: "composto",
            nivel: "avancado",
            material: "barra",
            nota: "Tronco a cerca de 45°, costas direitas. Se a lombar arredonda, baixa a carga.",
            video: video("TfxJMertfsw")
        },
        {
            nome: "Peso morto convencional",
            grupo: "costas",
            tipo: "composto",
            nivel: "avancado",
            material: "barra",
            nota: "O exercício que mais massa total constrói — e o que mais castiga a má técnica.",
            video: pesquisa("peso morto convencional")
        },
        {
            nome: "Remada unilateral com halter",
            grupo: "costas",
            tipo: "composto",
            nivel: "iniciante",
            material: "halteres",
            nota: "Apoia joelho e mão no banco. Não rodes o tronco para levantar mais peso.",
            video: pesquisa("remada unilateral halter serrote")
        },
        {
            nome: "Elevações na barra fixa",
            grupo: "costas",
            tipo: "composto",
            nivel: "avancado",
            material: "corpo",
            nota: "Se ainda não consegues, usa elástico de assistência ou a máquina graviton.",
            video: pesquisa("elevações barra fixa pull up")
        },

        /* --------------------------------------------------------------- Ombros */
        {
            nome: "Desenvolvimento com halteres",
            grupo: "ombros",
            tipo: "composto",
            nivel: "intermedio",
            material: "halteres",
            nota: "Não arqueies a lombar para empurrar. Costelas para baixo, abdominal ativo.",
            video: video("L-iQfHVeuVg")
        },
        {
            nome: "Elevação lateral",
            grupo: "ombros",
            tipo: "isolado",
            nivel: "iniciante",
            material: "halteres",
            nota: "O exercício mais mal executado do ginásio. Peso leve, subir até à altura do ombro.",
            video: video("ORparUDksUk")
        },
        {
            nome: "Arnold press",
            grupo: "ombros",
            tipo: "composto",
            nivel: "intermedio",
            material: "maquina",
            nota: "A rotação durante o movimento recruta as três porções do deltoide.",
            video: video("YghvTx_GI2c")
        },
        {
            nome: "Elevação frontal",
            grupo: "ombros",
            tipo: "isolado",
            nivel: "iniciante",
            material: "halteres",
            nota: "Já é bastante trabalhado no supino — não precisa de muito volume extra.",
            video: pesquisa("elevação frontal ombros")
        },
        {
            nome: "Face pull na polia",
            grupo: "ombros",
            tipo: "isolado",
            nivel: "iniciante",
            material: "cabo",
            nota: "Excelente para a postura e para a saúde do ombro. Puxa em direção à testa.",
            video: pesquisa("face pull polia")
        },

        /* --------------------------------------------------------------- Bíceps */
        {
            nome: "Rosca alternada com halteres",
            grupo: "biceps",
            tipo: "isolado",
            nivel: "iniciante",
            material: "halteres",
            nota: "Cotovelos junto ao tronco. Se o corpo balança, o peso é excessivo.",
            video: video("ja45paikjpU")
        },
        {
            nome: "Rosca martelo",
            grupo: "biceps",
            tipo: "isolado",
            nivel: "iniciante",
            material: "halteres",
            nota: "Pega neutra. Trabalha o braquial e dá espessura ao braço.",
            video: video("0qkQy8V2FC0")
        },
        {
            nome: "Rosca concentrada",
            grupo: "biceps",
            tipo: "isolado",
            nivel: "iniciante",
            material: "halteres",
            nota: "Cotovelo apoiado na coxa. Sem balanço possível — ideal para sentir o músculo.",
            video: video("fDMYTTo7W_o")
        },
        {
            nome: "Rosca com barra",
            grupo: "biceps",
            tipo: "isolado",
            nivel: "iniciante",
            material: "barra",
            nota: "A barra W protege os pulsos de quem tem desconforto com a barra reta.",
            video: pesquisa("rosca direta com barra bíceps")
        },

        /* -------------------------------------------------------------- Tríceps */
        {
            nome: "Tríceps na corda",
            grupo: "triceps",
            tipo: "isolado",
            nivel: "iniciante",
            material: "cabo",
            nota: "Cotovelos fixos ao lado do corpo. Abre a corda no fim do movimento.",
            video: video("gbnLZto6b0s")
        },
        {
            nome: "Mergulho de tríceps",
            grupo: "triceps",
            tipo: "composto",
            nivel: "intermedio",
            material: "corpo",
            nota: "Tronco vertical foca o tríceps; inclinado passa a carga para o peito.",
            video: video("LdfpvZPnUSI")
        },
        {
            nome: "Flexão diamante",
            grupo: "triceps",
            tipo: "composto",
            nivel: "intermedio",
            material: "corpo",
            nota: "Mãos juntas a formar um losango sob o peito. Cotovelos rentes ao corpo.",
            video: video("PAauHMIhWKg")
        },
        {
            nome: "Extensão de tríceps acima da cabeça",
            grupo: "triceps",
            tipo: "isolado",
            nivel: "iniciante",
            material: "halteres",
            nota: "Alonga a porção longa do tríceps — a maior das três.",
            video: pesquisa("extensão tríceps acima da cabeça halter")
        },

        /* --------------------------------------------------------------- Pernas */
        {
            nome: "Agachamento",
            grupo: "pernas",
            tipo: "composto",
            nivel: "intermedio",
            material: "barra",
            nota: "Joelhos acompanham a direção dos pés. Desce até onde a lombar se mantém neutra.",
            video: video("4L5nBs8Eq7g")
        },
        {
            nome: "Prensa de pernas",
            grupo: "pernas",
            tipo: "composto",
            nivel: "iniciante",
            material: "maquina",
            nota: "Não bloqueies os joelhos no topo nem deixes a bacia descolar do apoio.",
            video: video("pzNyhPoSOxU")
        },
        {
            nome: "Extensora",
            grupo: "pernas",
            tipo: "isolado",
            nivel: "iniciante",
            material: "maquina",
            nota: "Isola o quadricípite. Boa opção para aquecer o joelho antes de agachar.",
            video: video("y6juG3XuRe4")
        },
        {
            nome: "Flexora deitado",
            grupo: "pernas",
            tipo: "isolado",
            nivel: "iniciante",
            material: "maquina",
            nota: "Trabalha os isquiotibiais, quase sempre esquecidos por quem começa.",
            video: pesquisa("flexora deitado isquiotibiais")
        },
        {
            nome: "Afundo (lunge)",
            grupo: "pernas",
            tipo: "composto",
            nivel: "iniciante",
            material: "halteres",
            nota: "Trabalha cada perna isoladamente e expõe desequilíbrios entre lados.",
            video: pesquisa("afundo lunge halteres")
        },
        {
            nome: "Agachamento búlgaro",
            grupo: "pernas",
            tipo: "composto",
            nivel: "avancado",
            material: "halteres",
            nota: "Duro mas muito eficaz. Pé de trás elevado num banco.",
            video: pesquisa("agachamento búlgaro")
        },
        {
            nome: "Elevação de gémeos",
            grupo: "pernas",
            tipo: "isolado",
            nivel: "iniciante",
            material: "maquina",
            nota: "Amplitude completa: desce bem o calcanhar e sobe até ao máximo.",
            video: pesquisa("elevação de gémeos panturrilha")
        },

        /* ----------------------------------------------------------- Abdominais */
        {
            nome: "Prancha",
            grupo: "core",
            tipo: "isolado",
            nivel: "iniciante",
            material: "corpo",
            nota: "Qualidade acima do tempo. 30 segundos bem feitos valem mais que 2 minutos a ceder.",
            video: video("qNRqGqESAWU")
        },
        {
            nome: "Abdominal canivete",
            grupo: "core",
            tipo: "isolado",
            nivel: "intermedio",
            material: "corpo",
            nota: "Movimento controlado. Não puxes o pescoço com as mãos.",
            video: video("yFKPFCnpFJs")
        },
        {
            nome: "Alpinista (mountain climber)",
            grupo: "core",
            tipo: "composto",
            nivel: "iniciante",
            material: "corpo",
            nota: "Junta trabalho de core e ritmo cardíaco no mesmo exercício.",
            video: video("Gi5QxKITke4")
        },
        {
            nome: "Prancha lateral",
            grupo: "core",
            tipo: "isolado",
            nivel: "iniciante",
            material: "corpo",
            nota: "Trabalha os oblíquos e a estabilidade lateral da coluna.",
            video: pesquisa("prancha lateral")
        },
        {
            nome: "Elevação de pernas suspenso",
            grupo: "core",
            tipo: "isolado",
            nivel: "avancado",
            material: "corpo",
            nota: "Evita balançar. Se for difícil, começa com joelhos fletidos.",
            video: pesquisa("elevação de pernas na barra abdominal")
        }
    ];
})();
