// ============================================================
// PLA DE NETEJA — dades editables
// ------------------------------------------------------------
// Aquest és l'ÚNIC fitxer que cal tocar per canviar el pla:
// textos, temps, tasques, l'idioma que sigui.
// No cal entendre programació: només cal respectar les cometes
// (" ") i les comes (,) que separen cada línia.
//
// No calen tocar mai els fitxers app.js ni index.html.
// ============================================================

// Dia en què comença la "Setmana 1" del cicle. Si mai cal
// moure l'inici del cicle, només s'ha de canviar aquesta data
// (format: "AAAA-MM-DD").
const ANCHOR_DATE = "2026-09-07";

const PLAN_DATA = {

  // ---------------------------------------------------------
  // CATALÀ
  // ---------------------------------------------------------
  ca: {
    locale: 'ca-ES',
    pageTitle: "Pla de neteja",
    subtitle: "Tria un dia i et diu la tasca rotativa d'aquella setmana",
    dayLabel: "Dia",
    langLabel: "Idioma",
    fixedHeader: "Tasques de la setmana",
    fullPlanToggle: "Veure el pla complet",
    fixedFullHeader: "Tasques fixes (cada setmana)",
    rotativaFullHeader: "Franja rotativa (cicle de 4 setmanes)",
    cicleFullHeader: "Cicle trimestral / semestral (6 mesos)",
    colSetmana: "Setmana", colTorn1: "Torn 1", colTorn2: "Torn 2",
    colMes: "Mes", colTrim: "Trimestral", colSem: "Semestral",
    // {week} i {date} es substitueixen automàticament
    weekTag: "Setmana {week} del cicle mensual · {date}",
    footer: "El cicle rotatiu és de 4 setmanes; el trimestral/semestral, de 6 cicles. La setmana 1 comença el 7/9/2026.",

    // Tasques que es fan CADA setmana, sempre.
    // Format de cada línia: [ "temps", "Títol", "explicació" ]
    fixed: [
      ["30 min", "Cuina", "fogons, taulell, aigüera, microones, armaris per fora"],
      ["45 min", "Banys", "els 2 banys: vàter, lavabo, dutxa/banyera, miralls"],
      ["30 min", "Pols", "menjador, estudi, habitació del piano, dormitori principal, habitació del bebè"],
      ["15 min", "Galeria", "cubells d'escombraries + barana"],
      ["45 min", "Terres", "tot el pis, aspirar i motxo"],
      ["30 min", "Balcó", "terra + barana + vidres exteriors per sobre (balcó i habitació principal)"],
      ["60 min", "Franja rotativa", "veure sota"],
      ["45 min", "Planxa", "si sobra temps, fa de marge per la resta de tasques"],
    ],

    // Franja rotativa: què toca cada setmana del cicle de 4.
    // Setmanes 1-3 tenen dos torns que s'alternen d'un cicle a l'altre.
    // Setmana 4 no té text propi: agafa el que toqui del "cicle" de sota.
    rot: {
      1: { title: "Cuina a fons",
           t1: "Aquest torn: <b>nevera per dins</b> (juntes de goma incloses) + <b>armaris de dalt</b>.",
           t2: "Aquest torn: <b>forn</b> + <b>calaixos</b> + <b>filtre de la campana extractora</b>." },
      2: { title: "Banys a fons",
           t1: "Aquest torn: <b>bany 1</b> — rajoles a fons (juntes) + armaris per dins.",
           t2: "Aquest torn: <b>bany 2</b> — rajoles a fons (juntes) + armaris per dins." },
      3: { title: "Balcó i galeria a fons",
           t1: "Comença pel <b>balcó</b>: terra, barana, mobles. Segueix per la galeria: rentadora (programa buit + filtre) + fils d'estendre + filtres de l'aspiradora + armari per dins. Inclou finestres de balcó i habitació principal.",
           t2: "Comença per la <b>galeria</b>: rentadora (programa buit + filtre) + fils d'estendre + filtres de l'aspiradora + armari per dins. Segueix pel balcó: terra, barana, mobles. Inclou finestres de balcó i habitació principal." },
      4: { title: "Franja trimestral / semestral" },
    },

    // Cicle de 6 "mesos" (6 aparicions de la setmana 4).
    // Cada mes té una tasca trimestral i una de semestral, amb
    // el temps aproximat que caldria dedicar-hi.
    cicle: [
      null, // (posició 0 sense fer servir)
      { trim: "Menjador a fons — moure el sofà i aspirar per sota i per darrere", trimTime: "35 min", sem: "Armari de la tele per dins", semTime: "20 min" },
      { trim: "Aixetes i dutxa a fons (descalcificació)", trimTime: "35 min", sem: "Pols reixetes aire condicionat", semTime: "15 min" },
      { trim: "Habitació bebè a fons (bressol/canviador) + armari per dins", trimTime: "35 min", sem: "Dormitori a fons (armaris per dins)", semTime: "25 min" },
      { trim: "Menjador a fons — moure el sofà i aspirar per sota i per darrere", trimTime: "35 min", sem: "Armari del bufet per dins", semTime: "20 min" },
      { trim: "Aixetes i dutxa a fons (descalcificació)", trimTime: "35 min", sem: "Persianes a fons", semTime: "25 min" },
      { trim: "Habitació bebè a fons (bressol/canviador) + calaixos per dins", trimTime: "35 min", sem: "Habitació del piano a fons (armaris per dins)", semTime: "20 min" },
    ],
  },

  // ---------------------------------------------------------
  // CASTELLÀ
  // ---------------------------------------------------------
  es: {
    locale: 'es-ES',
    pageTitle: "Plan de limpieza",
    subtitle: "Elige un día y te dice la tarea rotativa de esa semana",
    dayLabel: "Día",
    langLabel: "Idioma",
    fixedHeader: "Tareas de la semana",
    fullPlanToggle: "Ver el plan completo",
    fixedFullHeader: "Tareas fijas (cada semana)",
    rotativaFullHeader: "Franja rotativa (ciclo de 4 semanas)",
    cicleFullHeader: "Ciclo trimestral / semestral (6 meses)",
    colSetmana: "Semana", colTorn1: "Turno 1", colTorn2: "Turno 2",
    colMes: "Mes", colTrim: "Trimestral", colSem: "Semestral",
    weekTag: "Semana {week} del ciclo mensual · {date}",
    footer: "El ciclo rotativo es de 4 semanas; el trimestral/semestral, de 6 ciclos. La semana 1 empieza el 7/9/2026.",
    fixed: [
      ["30 min", "Cocina", "fogones, encimera, fregadero, microondas, armarios por fuera"],
      ["45 min", "Baños", "los 2 baños: váter, lavabo, ducha/bañera, espejos"],
      ["30 min", "Polvo", "comedor, estudio, habitación del piano, dormitorio principal, habitación del bebé"],
      ["15 min", "Galería", "cubos de basura + barandilla"],
      ["45 min", "Suelos", "todo el piso, aspirar y fregona"],
      ["30 min", "Balcón", "suelo + barandilla + cristales exteriores por encima (balcón y habitación principal)"],
      ["60 min", "Franja rotativa", "ver abajo"],
      ["45 min", "Plancha", "si sobra tiempo, sirve de margen para el resto de tareas"],
    ],
    rot: {
      1: { title: "Cocina a fondo",
           t1: "Este turno: <b>nevera por dentro</b> (juntas de goma incluidas) + <b>armarios de arriba</b>.",
           t2: "Este turno: <b>horno</b> + <b>cajones</b> + <b>filtro de la campana extractora</b>." },
      2: { title: "Baños a fondo",
           t1: "Este turno: <b>baño 1</b> — azulejos a fondo (juntas) + armarios por dentro.",
           t2: "Este turno: <b>baño 2</b> — azulejos a fondo (juntas) + armarios por dentro." },
      3: { title: "Balcón y galería a fondo",
           t1: "Empieza por el <b>balcón</b>: suelo, barandilla, muebles. Sigue por la galería: lavadora (programa vacío + filtro) + tendedero + filtros de la aspiradora + armario por dentro. Incluye ventanas del balcón y la habitación principal.",
           t2: "Empieza por la <b>galería</b>: lavadora (programa vacío + filtro) + tendedero + filtros de la aspiradora + armario por dentro. Sigue por el balcón: suelo, barandilla, muebles. Incluye ventanas del balcón y la habitación principal." },
      4: { title: "Franja trimestral / semestral" },
    },
    cicle: [
      null,
      { trim: "Comedor a fondo — mover el sofá y aspirar por debajo y por detrás", trimTime: "35 min", sem: "Armario de la tele por dentro", semTime: "20 min" },
      { trim: "Grifos y ducha a fondo (descalcificación)", trimTime: "35 min", sem: "Polvo de las rejillas del aire acondicionado", semTime: "15 min" },
      { trim: "Habitación del bebé a fondo (cuna/cambiador) + armario por dentro", trimTime: "35 min", sem: "Dormitorio a fondo (armarios por dentro)", semTime: "25 min" },
      { trim: "Comedor a fondo — mover el sofá y aspirar por debajo y por detrás", trimTime: "35 min", sem: "Armario del aparador por dentro", semTime: "20 min" },
      { trim: "Grifos y ducha a fondo (descalcificación)", trimTime: "35 min", sem: "Persianas a fondo", semTime: "25 min" },
      { trim: "Habitación del bebé a fondo (cuna/cambiador) + cajones por dentro", trimTime: "35 min", sem: "Habitación del piano a fondo (armarios por dentro)", semTime: "20 min" },
    ],
  },

  // ---------------------------------------------------------
  // PORTUGUÈS
  // ---------------------------------------------------------
  pt: {
    locale: 'pt-PT',
    pageTitle: "Plano de limpeza",
    subtitle: "Escolhe um dia e ele diz a tarefa rotativa dessa semana",
    dayLabel: "Dia",
    langLabel: "Idioma",
    fixedHeader: "Tarefas da semana",
    fullPlanToggle: "Ver o plano completo",
    fixedFullHeader: "Tarefas fixas (todas as semanas)",
    rotativaFullHeader: "Faixa rotativa (ciclo de 4 semanas)",
    cicleFullHeader: "Ciclo trimestral / semestral (6 meses)",
    colSetmana: "Semana", colTorn1: "Turno 1", colTorn2: "Turno 2",
    colMes: "Mês", colTrim: "Trimestral", colSem: "Semestral",
    weekTag: "Semana {week} do ciclo mensal · {date}",
    footer: "O ciclo rotativo é de 4 semanas; o trimestral/semestral, de 6 ciclos. A semana 1 começa a 7/9/2026.",
    fixed: [
      ["30 min", "Cozinha", "fogão, bancada, pia, micro-ondas, armários por fora"],
      ["45 min", "Casas de banho", "as 2 casas de banho: sanita, lavatório, duche/banheira, espelhos"],
      ["30 min", "Pó", "sala de jantar, escritório, quarto do piano, quarto principal, quarto do bebé"],
      ["15 min", "Área de serviço", "baldes do lixo + guarda-corpo"],
      ["45 min", "Pisos", "toda a casa, aspirar e esfregar"],
      ["30 min", "Varanda", "chão + guarda-corpo + vidros exteriores por cima (varanda e quarto principal)"],
      ["60 min", "Faixa rotativa", "ver abaixo"],
      ["45 min", "Passar a ferro", "se sobrar tempo, serve de margem para as outras tarefas"],
    ],
    rot: {
      1: { title: "Cozinha a fundo",
           t1: "Este turno: <b>frigorífico por dentro</b> (juntas de borracha incluídas) + <b>armários de cima</b>.",
           t2: "Este turno: <b>forno</b> + <b>gavetas</b> + <b>filtro do exaustor</b>." },
      2: { title: "Casas de banho a fundo",
           t1: "Este turno: <b>casa de banho 1</b> — azulejos a fundo (juntas) + armários por dentro.",
           t2: "Este turno: <b>casa de banho 2</b> — azulejos a fundo (juntas) + armários por dentro." },
      3: { title: "Varanda e área de serviço a fundo",
           t1: "Começa pela <b>varanda</b>: chão, guarda-corpo, móveis. Continua pela área de serviço: máquina de lavar (programa vazio + filtro) + fios do estendal + filtros do aspirador + armário por dentro. Inclui janelas da varanda e do quarto principal.",
           t2: "Começa pela <b>área de serviço</b>: máquina de lavar (programa vazio + filtro) + fios do estendal + filtros do aspirador + armário por dentro. Continua pela varanda: chão, guarda-corpo, móveis. Inclui janelas da varanda e do quarto principal." },
      4: { title: "Bloco trimestral / semestral" },
    },
    cicle: [
      null,
      { trim: "Sala de jantar a fundo — mover o sofá e aspirar por baixo e por trás", trimTime: "35 min", sem: "Armário da tevê por dentro", semTime: "20 min" },
      { trim: "Torneiras e duche a fundo (descalcificação)", trimTime: "35 min", sem: "Pó das grelhas do ar condicionado", semTime: "15 min" },
      { trim: "Quarto do bebé a fundo (berço/fraldário) + armário por dentro", trimTime: "35 min", sem: "Quarto a fundo (armários por dentro)", semTime: "25 min" },
      { trim: "Sala de jantar a fundo — mover o sofá e aspirar por baixo e por trás", trimTime: "35 min", sem: "Armário do aparador por dentro", semTime: "20 min" },
      { trim: "Torneiras e duche a fundo (descalcificação)", trimTime: "35 min", sem: "Persianas a fundo", semTime: "25 min" },
      { trim: "Quarto do bebé a fundo (berço/fraldário) + gavetas por dentro", trimTime: "35 min", sem: "Quarto do piano a fundo (armários por dentro)", semTime: "20 min" },
    ],
  },

};
