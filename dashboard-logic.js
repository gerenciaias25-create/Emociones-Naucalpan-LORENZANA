/* ================================================================
   ▼▼▼  DATOS — Naucalpan de Juárez · Mayo–Junio 2026  ▼▼▼
   ================================================================ */
const D = {
  territory:   "Naucalpan de Juárez",
  subtitle:    "Isaac Montoya Márquez · Presidente Municipal · Morena · 2025–2027",
  date:        "Mayo–Junio 2026",
  riskLevel:   "ALTO",
  concept:     "Desconfianza Verificada",
  conceptDesc: "Naucalpan vive un momento de transición emocional crítica: las cifras oficiales de mejora en seguridad y servicios no logran cerrar la brecha con la experiencia cotidiana de una ciudadanía que aprendió a desconfiar de los datos del gobierno. La ira estructural persiste en colonias populares mientras el miedo sigue determinando conductas; la anticipación que genera el Mexicable Línea 3 y la reducción estadística del delito convive con el escepticismo ciudadano y las protestas recurrentes por agua y corrupción de funcionarios. El territorio no ha transitado del malestar acumulado a la confianza activa.",

  emotions: [
    { key:"ira", label:"Ira / Furia", active:true, intensity:3,
      deg:180, color:["#FEE2E2","#FCA5A5","#B91C1C"],
      sublabel:"Furia · Ira · Indignación",
      triggers:["Extorsión de funcionario municipal (subdirector Pedro Gálvez) documentada en protestas de junio 2026","Cobro de piso activo en negocios de San Rafael Chamapa y San Lorenzo Totolinga","Desabasto de agua recurrente: vecinos de Santa Cruz Acatlán sin servicio 7 días, febrero 2026","Violencia impune: padre e hijo asesinados en El Molinito, 28 de febrero 2026"],
      consequences:["Bloqueos en vialidades estratégicas (Periférico Norte, Gustavo Baz, Lomas Verdes)","Amenazas de suspender pago de recibos de agua (OAPAS)","Protestas ante subdirección de Desarrollo Económico","Clima de hostilidad hacia funcionarios de segundo nivel"] },
    { key:"miedo", label:"Miedo / Terror", active:true, intensity:2,
      deg:0, color:["#CFFAFE","#67E8F9","#0E7490"],
      sublabel:"Terror · Miedo · Aprensión",
      triggers:["79.7% de percepción de inseguridad persiste pese a reducción oficial (ENSU Q4 2025)","Violencia en zonas residenciales: homicidio en Bosques de Echegaray y Blvd. Ávila Camacho","Extorsión económica normalizada: 'cobran piso en las tortillerías'","Inundaciones por Río Hondo (mayo 2026) y socavones en colonias"],
      consequences:["78.9% de naucalpenses dejó de portar bienes de valor","65.7% evita caminar de noche","57.4% considera riesgoso que niños salgan solos","Subregistro delictivo: denuncias inhibidas por desconfianza institucional"] },
    { key:"anticipacion", label:"Anticipación", active:true, intensity:2,
      deg:225, color:["#FFEDD5","#FDba74","#C2410C"],
      sublabel:"Vigilancia · Esperanza condicionada · Interés",
      triggers:["Mexicable Línea 3 al 68% de avance — operación estimada Q1 2027","Reducción estadística de 77.7% en delitos de alto impacto (datos oficiales)","Programa Huellas de la Transformación en 100 colonias","Caravanas de empleo e impulso económico en mayo 2026"],
      consequences:["Expectativa condicionada: la ciudadanía espera ver resultados tangibles antes de creer","Disposición a apoyar al gobierno si los servicios se materializan","Riesgo de decepción profunda si la Línea 3 sufre retrasos adicionales","Ventana de oportunidad narrativa para el alcalde si consolida obras visibles"] },
    { key:"tristeza", label:"Tristeza / Abandono", active:true, intensity:2,
      deg:90, color:["#EDE9FE","#A78BFA","#4C1D95"],
      sublabel:"Aflicción · Melancolía · Desamparo",
      triggers:["Colonias periféricas con 25+ años sin agua regular por tandeo","Río Hondo convertido en foco de insalubridad y 'tiradero de cadáveres'","Falta de alumbrado en colonias populares como Las Huertas","Historia de promesas incumplidas: Par Vial de San Mateo prometido por 25 años"],
      consequences:["Narrativa de abandono estructural arraigada en colonias de bajos ingresos","Baja disposición a denunciar delitos ('¿para qué, si no pasa nada?')","Inhibición de participación política en sectores más afectados","Acumulación de resentimiento intergeneracional hacia el Estado"] },
    { key:"asco", label:"Asco / Aversión", active:true, intensity:2,
      deg:135, color:["#DCFCE7","#86EFAC","#15803D"],
      sublabel:"Aversión · Indignación moral · Descrédito",
      triggers:["Acusación de extorsión a subdirector Pedro Gálvez documentada en protesta junio 2026","Cifra negra persistente: muchos delitos no se denuncian por desconfianza","Contraste entre datos oficiales y experiencia ciudadana en colonias vulnerables","Ex aspirante a presidente municipal acusado de intentar estrangular a su exesposa (junio 2026)"],
      consequences:["Descrédito generalizado hacia funcionarios de segundo nivel","Percepción de que la corrupción sigue operando 'por debajo del radar'","Rechazo a narrativas de logro institucional por parte de sectores críticos","Voto de castigo potencial si la corrupción no se sanciona públicamente"] },
    { key:"alegria", label:"Alegría", active:false, intensity:0,
      deg:-90, color:["#FFF9C4","#FFF176","#F9A825"], sublabel:"Éxtasis · Alegría · Serenidad", triggers:[], consequences:[] },
    { key:"confianza", label:"Confianza", active:false, intensity:0,
      deg:-45, color:["#D1FAE5","#6EE7B7","#059669"], sublabel:"Admiración · Confianza · Aceptación", triggers:[], consequences:[] },
    { key:"sorpresa", label:"Sorpresa", active:true, intensity:1,
      deg:45, color:["#DBEAFE","#93C5FD","#2563EB"],
      sublabel:"Asombro · Sorpresa · Distracción",
      triggers:["Reducción de 80.2% en delitos de alto impacto en enero 2026 supera toda expectativa previa","Naucalpan sale del top 10 de percepción de inseguridad por primera vez en años"],
      consequences:["Sorpresa positiva que no se ha traducido en confianza consolidada","Escepticismo activo: ciudadanía busca validar datos con su experiencia"] },
  ],

  secondary: [
    { name:"Desconfianza Institucional Crónica", color:"#64748b", text:"No es una emoción primaria de Plutchik, pero opera como estado de base que colorea todas las demás. La ciudadanía filtra cualquier dato oficial a través de un historial de promesas incumplidas y corrupción documentada. Inclina la ira hacia la incredulidad antes que hacia la acción." },
    { name:"Resignación Activa", color:"#7c3aed", text:"Especialmente en colonias populares periféricas como San Lorenzo Totolinga y Las Huertas. No es apatía: es una tristeza que ya no espera solución del Estado pero sí busca mecanismos propios de protección (redes vecinales, autogestión). Riesgo de abstención electoral." },
    { name:"Esperanza Cautelosa", color:"#0891b2", text:"Segmento más joven y en zonas con mayor visibilidad de obras (Huellas de la Transformación, Mexicable) muestra anticipación positiva condicionada. Podría activarse como capital emocional del gobierno si los proyectos se concretan antes de 2027." },
  ],

  dyads: [
    { name:"Agresividad Moral", formula:"Ira + Anticipación", type:"Primaria",
      text:"La combinación de indignación por el presente (corrupción de funcionarios, desabasto de agua) con vigilancia activa sobre lo que vendrá produce una ciudadanía que no solo reacciona, sino que organiza protestas con agendas específicas. Los bloqueos de junio 2026 son el ejemplo más claro: no son explosiones de ira ciega, son acciones con demandas precisas (renuncia de Pedro Gálvez). Esta díada es el motor de movilización ciudadana a corto plazo.", risk:"ALTO", score:82 },
    { name:"Ansiedad Cívica", formula:"Miedo + Tristeza", type:"Primaria",
      text:"El miedo a la inseguridad física combinado con la tristeza del abandono histórico genera una parálisis cívica que inhibe la denuncia, la movilidad nocturna y la participación comunitaria. Esta díada opera de manera silenciosa pero es estructuralmente la más dañina: normaliza el sufrimiento y erosiona el tejido social. Afecta desproporcionadamente a mujeres y colonias periféricas.", risk:"CRÍTICO", score:88 },
    { name:"Desprecio Institucional", formula:"Asco + Tristeza", type:"Secundaria",
      text:"La aversión moral hacia la corrupción documentada (extorsión de funcionarios) combinada con la melancolía de décadas de promesas incumplidas produce un desprecio activo hacia las instituciones. No es solo enojo: es la conclusión emocional de que 'el sistema está diseñado para fallar'. Alimenta el voto de castigo y la desafección política a mediano plazo.", risk:"ALTO", score:74 },
  ],
  dyadInterp: "Las tres díadas activas en Naucalpan configuran un paisaje emocional de alta complejidad política. La Agresividad Moral es la más visible porque produce acción colectiva organizada, pero la Ansiedad Cívica es la más peligrosa en términos electorales y de gobernabilidad: opera de forma silenciosa, acumulándose en colonias donde el Estado no llega con servicios básicos. El Desprecio Institucional actúa como el 'techo' que impide que la Anticipación positiva (Mexicable, reducción de delitos) se convierta en Confianza real. La combinación de estas tres díadas describe un territorio donde el gobierno ha logrado mejoras técnicas mensurables pero no ha cerrado la brecha emocional con su ciudadanía. Ninguna emoción constructiva —Alegría, Confianza— está activa. El espacio del héroe narrativo sigue vacante o disputado. El riesgo político inmediato es que la Ira organizada encuentre un vehículo de oposición que la capitalice antes de que los proyectos de infraestructura se concreten.",

  problematics: [
    "Desabasto de agua recurrente: más de 230 colonias en tandeo; protestas con bloqueos documentadas en febrero y mayo 2026",
    "Inseguridad percibida alta (79.7% ENSU Q4 2025) pese a reducción estadística oficial; extorsión activa en corredores comerciales y colonias populares",
    "Corrupción de funcionarios de segundo nivel: protestas contra subdirector Pedro Gálvez por extorsiones a comerciantes y transportistas, junio 2026",
    "Inundaciones recurrentes: desbordamiento del Río Hondo (mayo 2026) inunda colonias Echegaray, La Pastora, 3 de Abril; obras del Mexicable generaron inundación adicional en Mártires de Río Blanco",
    "Movilidad crítica: Periférico Norte saturado, Mexibús interrumpido por lluvias; Mexicable Línea 3 en obra al 68% sin fecha de operación hasta Q1 2027",
    "Violencia de género sin respuesta institucional adecuada: denuncias desincentivadas por respuestas discriminatorias ('¿no tiene familiar hombre que la acompañe?')"
  ],
  fears: [
    "Ser víctima de violencia extrema (no solo robo): ejecuciones a plena luz del día en colonias populares erosionan la sensación de seguridad básica",
    "Que las cifras del gobierno no correspondan a la realidad vivida y que la reducción del delito sea estadística, no cotidiana",
    "Que el Mexicable Línea 3 sufra retrasos adicionales y los tiempos de traslado de 1+ hora persistan indefinidamente",
    "Que la corrupción de funcionarios de segundo nivel sea sistémica y no un caso aislado; que la 'Transformación' no llegue a los despachos internos",
    "Que las temporada de lluvias agrave las inundaciones y los socavones generados por obras en curso",
    "Que el desabasto de agua empeore con la reducción del 40% del Cutzamala y no haya infraestructura alternativa suficiente"
  ],
  prides: [
    "Ciudad Satélite como referente urbano y de calidad de vida relativa en el contexto metropolitano",
    "Identidad industrial histórica: Naucalpan como polo manufacturero que generó empleo y clase media en el siglo XX",
    "Movilización ciudadana organizada: vecinos que se organizan, bloquean y negocian con autoridades con demandas concretas",
    "Potencial del Mexicable Línea 3 como promesa de conectividad para colonias históricamente desvinculadas del metro"
  ],

  quotes: [
    { text:"La diferencia entre acá y Satélite es que allá les da miedo que les roben el reloj. Acá nos da miedo que nos quiten la vida por no mocharse con la maña.", topic:"Seguridad", emotion:"Miedo / Ira", territory:"Las Huertas" },
    { text:"Los números dicen que bajó la violencia, pero en la calle ya ni se reportan los crímenes. ¿A quién le creo: a la estadística o a mis ojos?", topic:"Desconfianza institucional", emotion:"Asco / Tristeza", territory:"San Lorenzo Totolinga" },
    { text:"Siete días sin agua y lo único que recibimos fueron evasivas. Pusimos el bloqueo porque no nos queda otra.", topic:"Agua", emotion:"Ira / Anticipación", territory:"Santa Cruz Acatlán" },
    { text:"Es la misma banda, los mismos que cobran piso en las tortillerías. Eso no sale en ningún periódico.", topic:"Extorsión / Cobro de piso", emotion:"Asco / Miedo", territory:"San Rafael Chamapa" },
    { text:"Fue el papá y el muchachito, gente muy trabajadora. Antes podía uno andar a la 1 de la mañana. Ahora le quitan a uno todo.", topic:"Homicidios / Seguridad", emotion:"Tristeza / Miedo", territory:"El Molinito" },
    { text:"Fui a levantar la denuncia y me dijeron: señora, ¿no tiene algún familiar hombre que la acompañe? Así están las autoridades.", topic:"Violencia de género / Impunidad", emotion:"Ira / Asco", territory:"San Lorenzo Totolinga" },
  ],

  semaforo: [
    { label:"Estado emocional general del territorio",      val:"ALTO RIESGO",     color:"#ef4444" },
    { label:"Riesgo de voto de castigo (próximos comicios)",val:"ALTO",            color:"#f97316" },
    { label:"Potencial de protesta organizada",             val:"ACTIVO",          color:"#ef4444" },
    { label:"Capital emocional positivo disponible",        val:"BAJO",            color:"#64748b" },
    { label:"Legitimidad institucional percibida",          val:"MEDIA-BAJA",      color:"#eab308" },
    { label:"Disposición al diálogo ciudadano",             val:"CONDICIONADA",    color:"#eab308" },
  ],

  preguntaPolitica: "¿Las mejoras que anuncia el gobierno son reales o son otra vez estadísticas que no llegan a mi colonia?",
  preguntaDesc: "Esta pregunta revela la fractura central entre la narrativa institucional and la experiencia cotidiana. Naucalpan tiene una ciudadanía que ha sido expuesta a múltiples administraciones que presentan datos de mejora sin que la cotidianidad de las colonias populares cambie. La pregunta no es de oposición ideológica: es de validación empírica. Quien logre cerrar esta brecha —con obras visibles, con sanciones a funcionarios corruptos, con agua real— tendrá la llave emocional del territorio.",

  govSemaforo: [
    { label:"Percepción de gestión en seguridad",           val:"MEDIA → MEJORA",  color:"#eab308" },
    { label:"Percepción de gestión del agua (OAPAS)",       val:"CRÍTICA",         color:"#ef4444" },
    { label:"Percepción de obras e infraestructura",        val:"POSITIVA PARCIAL",color:"#22c55e" },
    { label:"Percepción de honestidad del gobierno",        val:"EN DISPUTA",      color:"#f97316" },
    { label:"Confianza en la Guardia Municipal",            val:"MEDIA (48.7%)",   color:"#eab308" },
    { label:"Respuesta institucional a protesta ciudadana", val:"REACTIVA",        color:"#eab308" },
  ],

  partidos: [
    { nombre:"MORENA",  emocion:"Anticipación condicionada / Ira latente", capital:"Medio",  tendencia:"→ Capital en riesgo si corrupción no se sanciona", color:"#b91c1c" },
    { nombre:"PAN",     emocion:"Ira / Asco hacia Morena",                 capital:"Bajo",   tendencia:"↑ Capitalizando desconfianza, pero sin propuesta propia", color:"#2563eb" },
    { nombre:"PRI",     emocion:"Desprecio / Tristeza histórica",           capital:"Bajo",   tendencia:"↓ Asociado al ciclo de promesas incumplidas previas", color:"#15803d" },
    { nombre:"MC / Ciudadanos", emocion:"Interés difuso / Espacio disponible", capital:"Bajo-Potencial", tendencia:"↑ Espacio de oportunidad en segmento joven urbano", color:"#f97316" },
  ],
  partidosChart: [[55,40,25],[30,35,55],[20,50,10],[10,15,70]],

  actores: [
    { name:"Isaac Montoya Márquez", role:"Presidente Municipal · Morena · 2025–2027", partido:"MORENA", borderColor:"#b91c1c",
      rows:[
        ["Emoción dominante que activa","Anticipación / Ira diferida"],
        ["Rol narrativo (Westen)","Héroe en construcción — espacio disputado"],
        ["Capital emocional positivo","Obras visibles: 78 Huellas de la Transformación, 250+ patrullas"],
        ["Principal vulnerabilidad","Brecha entre cifras oficiales y experiencia ciudadana en colonias"],
        ["Riesgo de transferencia negativa","Extorsión de subdirector Gálvez contamina imagen de gestión"],
        ["Ventana estratégica","Mexicable Línea 3 + sanción visible de corrupción = cambio de frame"]
      ] },
    { name:"Pedro Gálvez (Subdirector Desarrollo Económico)", role:"Funcionario municipal señalado por extorsión — junio 2026", partido:"MORENA", borderColor:"#ef4444",
      rows:[
        ["Emoción dominante que activa","Ira + Asco moral"],
        ["Rol narrativo (Westen)","Villano interno — debilita al héroe"],
        ["Riesgo político para el alcalde","Muy alto: evidencia que la corrupción opera dentro del gobierno"],
        ["Demanda ciudadana documentada","Destitución inmediata (protesta 16 junio 2026)"],
        ["Resultado de negociación","Bloqueo cancelado tras diálogo — acuerdos no publicados"],
        ["Implicación estratégica","Falta de sanción visible perpetúa el frame de 'gobierno traidor'"]
      ] },
  ],
  actoresRadar: {
    labels:["Isaac Montoya","Pedro Gálvez (caso)"],
    data:[[42,65,35,58,45,38],[5,10,2,92,5,4]],
    colors:["#b91c1c","#ef4444"]
  },

  alertaEstrategica: "Brecha Narrativa Crítica: Los datos mejoran; la emoción no.",
  alertaDesc: "Naucalpan enfrenta una paradoja política de alto riesgo: el gobierno municipal presenta indicadores objetivos de mejora en seguridad (reducción del 77.7% en delitos de alto impacto) e infraestructura (Mexicable, Huellas de la Transformación), pero la ciudadanía no ha actualizado su paisaje emocional. La ira organizada contra funcionarios corruptos (caso Gálvez), la tristeza por el desabasto de agua y el miedo crónico en colonias vulnerables siguen activos. Si esta brecha no se cierra con acciones tangibles en los próximos 30–60 días, el capital político ganado en 2025 se erosionará antes de que los proyectos emblemáticos estén operativos.",

  recs: [
    { urgency:"urgente",    label:"Urgente 0–48h",      bg:"#FCEBEB", tx:"#A32D2D", text:"Comunicar resolución transparente del caso Pedro Gálvez con sanción visible: la ciudadanía exige acción, no diálogo sin acuerdos públicos. La falta de sanción confirma el frame 'gobierno traidor' (Lakoff)." },
    { urgency:"corto",      label:"Corto 7–21d",        bg:"#FEF3C7", tx:"#92400E", text:"Lanzar campaña de validación ciudadana de logros: llevar las cifras de reducción de delitos a la calle con formatos verificables por colonia. No basta con la conferencia de prensa; la ciudadanía necesita ver el dato en su cuadra." },
    { urgency:"corto",      label:"Corto 7–30d",        bg:"#FEF3C7", tx:"#92400E", text:"Reactivar comunicación permanente sobre el Plan Hídrico: fecha concreta de solución por colonia, no promesas generales. El agua es la emoción más fácil de explotar para la oposición y la más fácil de demostrar con resultados." },
    { urgency:"mediano",    label:"Mediano 30–60d",     bg:"#ECFDF5", tx:"#065F46", text:"Construir narrativa de 'Gobierno que Cumple': cada Huella de la Transformación entregada debe estar acompañada de testimonios ciudadanos verificables, no solo de comunicados institucionales. Activar el frame 'Naucalpan que Avanza' (Lakoff)." },
    { urgency:"permanente", label:"Permanente",          bg:"#EFF6FF", tx:"#1E40AF", text:"Instalar mecanismos permanentes de comunicación directa colonia–gobierno: la ciudadanía que bloquea calles lo hace porque no tiene otro canal. Cada bloqueo es una señal de falla en el sistema de atención temprana." },
  ],
  evitar: [
    "Presentar datos de reducción delictiva sin contrastarlos con la experiencia territorial: genera efecto boomerang de desconfianza",
    "Ignorar o minimizar públicamente las denuncias de extorsión de funcionarios: el silencio institucional confirma la complicidad",
    "Usar el frame 'Naucalpan en Transformación' sin evidencia territorial concreta: la ciudadanía ya aprendió a desconfiar de los grandes relatos",
    "Responder bloqueos y protestas con acuerdos privados sin comunicación pública de compromisos: alimenta percepción de acuerdos bajo la mesa",
    "Hacer visible el Mexicable solo cuando avanza, sin gestionar el impacto negativo de las obras en tránsito e inundaciones derivadas",
    "Omitir la perspectiva de género en seguridad: respuestas institucionales discriminatorias se viralizan y contaminan la narrativa de 'gobierno humanista'"
  ],
  gestionPrioridad: [
    ["Contener Ira (corrupción Gálvez)", 92, "#B91C1C"],
    ["Reducir Ansiedad Cívica (agua+seguridad)", 85, "#0E7490"],
    ["Transformar Tristeza en Anticipación", 72, "#4C1D95"],
    ["Capitalizar Anticipación (Mexicable)", 65, "#C2410C"],
    ["Activar Confianza (resultados visibles)", 55, "#059669"]
  ],
  temasChart: [
    ["Seguridad / Inseguridad",    32, "#B91C1C"],
    ["Agua y servicios básicos",   25, "#0E7490"],
    ["Corrupción / Extorsión",     18, "#4C1D95"],
    ["Movilidad / Mexicable",      14, "#C2410C"],
    ["Violencia de género",         7, "#15803D"],
    ["Infraestructura / Lluvias",   4, "#2563EB"]
  ],
};

/* ── CHART DEFAULTS ─────────────────────────────────────────────── */
const CD={responsive:true,maintainAspectRatio:false,
  plugins:{legend:{display:false},tooltip:{backgroundColor:"#1a2236",titleColor:"#e2e8f0",bodyColor:"#8899aa",borderColor:"#253350",borderWidth:1,padding:10}},
  scales:{x:{grid:{color:"rgba(255,255,255,.04)"},ticks:{color:"#4a5a72",font:{size:10}}},
          y:{grid:{color:"rgba(255,255,255,.04)"},ticks:{color:"#4a5a72",font:{size:10}}}}};

/* Controlador Navegación pestañas */
function ST(id,el){
  document.querySelectorAll(".pnl").forEach(p=>p.classList.remove("on"));
  document.querySelectorAll(".tab").forEach(t=>t.classList.remove("on"));
  document.getElementById("pnl-"+id).classList.add("on");
  el.classList.add("on");
}

/* Despliegue de detonantes */
function toggleEm(el){
  el.querySelector(".emd-box").classList.toggle("open");
}

/* ── SVG WHEEL ─────────────────────────────────────────────────── */
function buildWheel(emotions){
  const S=380,cx=S/2,cy=S/2,rings=[72,112,150];
  let svg=`<svg width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">`;

  emotions.forEach((em,i)=>{
    const a0=(em.deg-22.5)*Math.PI/180, a1=(em.deg+22.5)*Math.PI/180;
    [0,1,2].forEach(r=>{
      const r0=rings[r], r1=rings[r+1]||rings[r]+38;
      const x1=cx+r0*Math.cos(a0),y1=cy+r0*Math.sin(a0);
      const x2=cx+r1*Math.cos(a0),y2=cy+r1*Math.sin(a0);
      const x3=cx+r1*Math.cos(a1),y3=cy+r1*Math.sin(a1);
      const x4=cx+r0*Math.cos(a1),y4=cy+r0*Math.sin(a1);
      const fill=em.active && em.intensity>r ? em.color[r] : "#1e2d45";
      const pulse=em.active && em.intensity===3 && r===2 ? ' class="pulse"' : '';
      svg+=`<path${pulse} d="M${x1},${y1} L${x2},${y2} A${r1},${r1} 0 0,1 ${x3},${y3} L${x4},${y4} A${r0},${r0} 0 0,0 ${x1},${y1}" fill="${fill}" stroke="#0a0e1a" stroke-width="1.5" style="cursor:${em.active?'pointer':'default'}" onclick="toggleEm(document.querySelectorAll('.emr')[${i}])"/>`;
    });
    const lx=cx+(rings[2]+22)*Math.cos(em.deg*Math.PI/180);
    const ly=cy+(rings[2]+22)*Math.sin(em.deg*Math.PI/180);
    const anchor=Math.abs(em.deg)>90?"end":"start";
    svg+=`<text x="${lx}" y="${ly}" text-anchor="${anchor}" dominant-baseline="middle" fill="${em.active?em.color[2]:'#4a5a72'}" font-size="9" font-weight="${em.active?700:400}" font-family="-apple-system,sans-serif">${em.label.split("/")[0].trim()}</text>`;
  });
  svg+=`<circle cx="${cx}" cy="${cy}" r="50" fill="#0d1526" stroke="#1e2d45" stroke-width="1"/>
  <text x="${cx}" y="${cy-8}" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="700" font-family="-apple-system,sans-serif">PLUTCHIK</text>
  <text x="${cx}" y="${cy+6}" text-anchor="middle" fill="#8899aa" font-size="8" font-family="-apple-system,sans-serif">Naucalpan</text>
  <text x="${cx}" y="${cy+18}" text-anchor="middle" fill="#4a5a72" font-size="7" font-family="-apple-system,sans-serif">Mayo–Jun 2026</text>
  </svg>`;
  return svg;
}

/* ── INIT ───────────────────────────────────────────────────────── */
function init(){
  /* Header */
  document.getElementById("hdr-date").textContent=D.date;
  const titleEl=document.getElementById("hdr-title");
  const parts=D.territory.split(" ");
  titleEl.innerHTML=parts.slice(0,-2).join(" ")+" <span>"+parts.slice(-2).join(" ")+"</span>";
  document.getElementById("hdr-sub").textContent=D.subtitle;
  document.getElementById("hdr-meta").innerHTML=`EMOCIONES v3.0 // Construimos Poder<br>${D.date} · IVE Estimado: ALTO · ${D.riskLevel}`;
  document.getElementById("whl-territory").textContent=D.territory;

  const rBadge={BAJO:"b-grn",MEDIO:"b-blu",ALTO:"b-org",CRÍTICO:"b-red"}[D.riskLevel]||"b-org";
  document.getElementById("hdr-badges").innerHTML=`
    <span class="badge ${rBadge} pulse">⬡ RIESGO ${D.riskLevel}</span>
    <span class="badge b-blu">Plutchik + Haidt + Westen + Lakoff</span>
    <span class="badge b-pur">IVE ESTIMADO: ALTO · 68/100</span>
    <span class="badge b-org">Mayo–Junio 2026</span>
    <span class="badge b-grn">Emociones activas: ${D.emotions.filter(e=>e.active).length}/8</span>`;

  /* KPIs */
  const activeCount=D.emotions.filter(e=>e.active).length;
  const maxIntensity=Math.max(...D.emotions.map(e=>e.intensity));
  document.getElementById("kpis").innerHTML=`
    <div class="card2"><div class="cv">Nivel de Riesgo</div><div class="cval" style="color:#f97316">${D.riskLevel}</div><div class="csub">Clasificación general</div></div>
    <div class="card2"><div class="cv">Emociones Activas</div><div class="cval" style="color:#3b82f6">${activeCount}<span style="font-size:1rem;color:var(--tx3)">/8</span></div><div class="csub">Rueda de Plutchik</div></div>
    <div class="card2"><div class="cv">Intensidad Máxima</div><div class="cval" style="color:#ef4444">${["○","●","●●","●●●"][maxIntensity]}</div><div class="csub">Ira / Furia — Alta</div></div>
    <div class="card2"><div class="cv">IVE Estimado</div><div class="cval" style="color:#a855f7">68<span style="font-size:1rem">/100</span></div><div class="csub">Volatilidad Alta</div></div>`;

  /* Wheel */
  document.getElementById("wheel-wrap").innerHTML=buildWheel(D.emotions);
  const firstActive=D.emotions.find(e=>e.active&&e.intensity>0);
  if(firstActive){ document.getElementById("leg-hi").style.background=firstActive.color[2]; document.getElementById("leg-md").style.background=firstActive.color[1]; }

  /* Emotion list */
  document.getElementById("em-list").innerHTML=D.emotions.map((em,i)=>`
    <div class="emr" onclick="toggleEm(this)">
      <div class="emh">
        <div style="width:8px;height:8px;border-radius:50%;background:${em.active?em.color[2]:'#1e2d45'};flex-shrink:0"></div>
        <div style="font-size:12.5px;font-weight:${em.active?700:400};color:${em.active?'var(--tx1)':'var(--tx3)'};flex:1">${em.label}</div>
        <div style="font-size:10px;color:${em.active?em.color[2]:'var(--tx3)'}">
          ${em.active?["●○○","●●○","●●●"][em.intensity-1]||"":"○○○"}
        </div>
      </div>
      <div class="emd-box">
        ${em.active && em.triggers.length?`<div class="edk">Detonantes</div><div class="edv">${em.triggers.map(t=>`• ${t}`).join("<br>")}</div>`:""}
        ${em.active && em.consequences.length?`<div class="edk" style="margin-top:6px">Consecuencias</div><div class="edv">${em.consequences.map(c=>`• ${c}`).join("<br>")}</div>`:""}
        ${!em.active?`<div class="edv">Sin activación relevante detectada en el período Mayo–Junio 2026.</div>`:""}
      </div>
    </div>`).join("");

  /* Secondary */
  document.getElementById("em-sec").innerHTML=D.secondary.map(s=>`
    <div style="display:flex;gap:8px;padding:7px 0;border-bottom:1px solid var(--brd)">
      <div style="width:7px;height:7px;border-radius:50%;background:${s.color};flex-shrink:0;margin-top:4px"></div>
      <div><div style="font-size:12px;font-weight:700;color:var(--tx1)">${s.name}</div>
      <div style="font-size:11px;color:var(--tx3);margin-top:2px;line-height:1.55">${s.text}</div></div>
    </div>`).join("");

  /* Concepto */
  document.getElementById("concepto-box").innerHTML=`<div class="cbox-label">Concepto Central del Territorio</div><div class="cbox-name">"${D.concept}"</div><div class="cbox-text">${D.conceptDesc}</div>`;

  /* Mapa */
  const makeMP=(arr,dc)=>arr.map(t=>`<div class="mpi"><div class="mpd" style="background:${dc}"></div>${t}</div>`).join("");
  document.getElementById("mapa-cols").innerHTML=`
    <div class="mpc"><div class="mptt" style="color:#eab308">⚠ Problemáticas</div>${makeMP(D.problematics,"#eab308")}</div>
    <div class="mpc"><div class="mptt" style="color:#ef4444">⬡ Miedos</div>${makeMP(D.fears,"#ef4444")}</div>
    <div class="mpc"><div class="mptt" style="color:#22c55e">★ Orgullos</div>${makeMP(D.prides,"#22c55e")}</div>`;

  /* Quotes */
  document.getElementById("quotes").innerHTML=D.quotes.map(q=>`<div class="qi"><div class="qt">${q.text}</div><div class="qm">${q.topic} · ${q.emotion} · ${q.territory}</div></div>`).join("");

  /* Semaforo */
  const makeSem=(arr,id)=>{ document.getElementById(id).innerHTML=arr.map(s=>`<div class="sem"><div class="semd" style="background:${s.color}"></div><div class="seml">${s.label}</div><div class="semv" style="color:${s.color}">${s.val}</div></div>`).join(""); };
  makeSem(D.semaforo,"semaforo");

  /* Dyads */
  const riskHex={CRÍTICO:"#ef4444",ALTO:"#f97316",MEDIO:"#eab308"};
  const riskBg={CRÍTICO:"#fee2e2",ALTO:"#ffedd5",MEDIO:"#fef9c3"};
  document.getElementById("dyad-cards").innerHTML=D.dyads.map(d=>`<div class="dyc" style="border-top-color:${riskHex[d.risk]||"#64748b"}">
    <span class="dybadge" style="background:${riskBg[d.risk]};color:${riskHex[d.risk]}">${d.risk}</span>
    <div class="dyn" style="color:${riskHex[d.risk]||"#fff"}">${d.name}</div>
    <div class="dyf">Díada ${d.type} · ${d.formula}</div>
    <div class="dyt">${d.text}</div>
  </div>`).join("");
  document.getElementById("dyad-interp").innerHTML=D.dyadInterp;

  /* Identidad */
  document.getElementById("id-pregunta").innerHTML=`<div class="cbox-label">Pregunta Política del Territorio</div><div class="cbox-name" style="font-size:18px">"${D.preguntaPolitica}"</div><div class="cbox-text">${D.preguntaDesc}</div>`;
  makeSem(D.govSemaforo,"gov-sem");
  document.getElementById("partidos-tbl").innerHTML=D.partidos.map(p=>`<div style="display:grid;grid-template-columns:1.2fr 2fr 1fr 1fr;gap:.5rem;padding:8px 0;border-bottom:1px solid var(--brd);font-size:12px">
    <div style="font-weight:700;color:var(--tx1)">${p.nombre}</div>
    <div style="color:var(--tx2)">${p.emocion}</div>
    <div style="color:var(--tx3)">${p.capital}</div>
    <div style="color:${p.tendencia.includes("↓")?"#ef4444":p.tendencia.includes("↑")?"#22c55e":"#94a3b8"};font-weight:600">${p.tendencia}</div>
  </div>`).join("");

  /* Actores */
  document.getElementById("actores-grid").innerHTML=D.actores.map(a=>`<div class="ac">
    <div class="ach" style="border-left:4px solid ${a.borderColor||"#3b82f6"}">
      <div class="acn">${a.name}</div><div class="acr">${a.role}</div>
    </div>
    <div class="acb">${a.rows.map(([k,v])=>`<div class="acrow"><span class="ack">${k}</span><span class="acv">${v}</span></div>`).join("")}</div>
  </div>`).join("");

  /* Recs */
  document.getElementById("alerta-box").innerHTML=`<div class="cbox-label" style="color:var(--red-s)">Alerta Estratégica</div><div class="cbox-name" style="font-size:16px;color:var(--red-s)">${D.alertaEstrategica}</div><div class="cbox-text">${D.alertaDesc}</div>`;
  document.getElementById("recs-list").innerHTML=D.recs.map(r=>`<div class="ri"><span class="rb" style="background:${r.bg};color:${r.tx}">${r.label}</span><span class="rt">${r.text}</span></div>`).join("");
  document.getElementById("evitar-list").innerHTML=D.evitar.map(e=>`<div style="display:flex;gap:8px;padding:7px 0;border-bottom:1px solid var(--brd);font-size:12px;color:var(--tx2)"><span style="color:#ef4444;flex-shrink:0">✕</span>${e}</div>`).join("");

  /* ── CHARTS ─────────────────────────────────────────────────────── */
  const acEm=D.emotions.filter(e=>e.active);
  new Chart(document.getElementById("ch-intens"),{type:"bar",
    data:{labels:acEm.map(e=>e.label),datasets:[{data:acEm.map(e=>e.intensity),backgroundColor:acEm.map(e=>e.color[2]+"cc"),borderColor:acEm.map(e=>e.color[2]),borderWidth:1,borderRadius:5,borderSkipped:false}]},
    options:{...CD,indexAxis:"y",plugins:{...CD.plugins,tooltip:{...CD.plugins.tooltip,callbacks:{label:c=>" "+["Inactiva","Baja","Media","Alta"][c.raw]}}},
      scales:{x:{...CD.scales.x,min:0,max:3,ticks:{...CD.scales.x.ticks,stepSize:1,callback:v=>["○○○","●○○","●●○","●●●"][v]}},y:{...CD.scales.y}}}
  });

  new Chart(document.getElementById("ch-temas"),{type:"doughnut",
    data:{labels:D.temasChart.map(t=>t[0]),datasets:[{data:D.temasChart.map(t=>t[1]),backgroundColor:D.temasChart.map(t=>t[2]),borderColor:"#111827",borderWidth:2}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,position:"right",labels:{color:"#8899aa",font:{size:11},boxWidth:12,padding:10}},tooltip:{...CD.plugins.tooltip,callbacks:{label:c=>" "+c.label+": "+c.raw+"%"}}}}
  });

  new Chart(document.getElementById("ch-diadas"),{type:"bar",
    data:{labels:D.dyads.map(d=>d.name),datasets:[{label:"Score de riesgo",data:D.dyads.map(d=>d.score),backgroundColor:D.dyads.map(d=>riskHex[d.risk]+"cc"),borderColor:D.dyads.map(d=>riskHex[d.risk]),borderWidth:1,borderRadius:6,borderSkipped:false}]},
    options:{...CD,plugins:{...CD.plugins,legend:{display:false}},scales:{x:{...CD.scales.x},y:{...CD.scales.y,min:0,max:100,ticks:{...CD.scales.y.ticks,callback:v=>v+"/100"}}}}
  });

  const pLabels=D.partidos.map(p=>p.nombre);
  new Chart(document.getElementById("ch-partidos"),{type:"bar",
    data:{labels:pLabels,datasets:[
      {label:"Ira/Asco",data:D.partidosChart.map(x=>x[0]),backgroundColor:"#B91C1Caa",borderRadius:4,borderSkipped:false},
      {label:"Decepción/Tristeza",data:D.partidosChart.map(x=>x[1]),backgroundColor:"#4C1D95aa",borderRadius:4,borderSkipped:false},
      {label:"Interés disponible",data:D.partidosChart.map(x=>x[2]),backgroundColor:"#059669aa",borderRadius:4,borderSkipped:false},
    ]},
    options:{...CD,plugins:{...CD.plugins,legend:{display:true,labels:{color:"#8899aa",font:{size:10},boxWidth:10}}},
      scales:{x:{...CD.scales.x},y:{...CD.scales.y,min:0,max:100,ticks:{...CD.scales.y.ticks,callback:v=>v+"%"}}}}
  });

  const radarLabels=["Legitimidad ciudadana","Presencia territorial","Capital positivo","Riesgo castigo","Cap. gestión","Credibilidad"];
  new Chart(document.getElementById("ch-actores"),{type:"radar",
    data:{labels:radarLabels,datasets:D.actoresRadar.labels.map((lbl,i)=>({label:lbl,data:D.actoresRadar.data[i],borderColor:D.actoresRadar.colors[i],backgroundColor:D.actoresRadar.colors[i]+"22",pointBackgroundColor:D.actoresRadar.colors[i],pointRadius:4}))},
    options:{responsive:true,maintainAspectRatio:false,
      scales:{r:{ticks:{color:"#4a5a72",font:{size:9},stepSize:20},grid:{color:"rgba(255,255,255,.06)"},pointLabels:{color:"#8899aa",font:{size:10}},angleLines:{color:"rgba(255,255,255,.06)"},min:0,max:100}},
      plugins:{legend:{display:true,labels:{color:"#8899aa",font:{size:11},boxWidth:10}},tooltip:{...CD.plugins.tooltip}}}
  });

  new Chart(document.getElementById("ch-prior"),{type:"bar",
    data:{labels:D.gestionPrioridad.map(x=>x[0]),datasets:[{data:D.gestionPrioridad.map(x=>x[1]),backgroundColor:D.gestionPrioridad.map(x=>x[2]+"cc"),borderColor:D.gestionPrioridad.map(x=>x[2]),borderWidth:1,borderRadius:5,borderSkipped:false}]},
    options:{...CD,indexAxis:"y",scales:{x:{...CD.scales.x,min:0,max:100,ticks:{...CD.scales.x.ticks,callback:v=>v+"/100"}},y:{...CD.scales.y}}}
  });
}

init();