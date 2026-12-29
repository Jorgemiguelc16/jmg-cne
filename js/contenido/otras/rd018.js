/* RD 018-2002-EM/DGE. Formato en js/base/indice.js */
SECCION("rd018", {
  lecciones: [
    ["l1", "Quién hace qué", "Los actores de un proyecto en media tensión y las palabras clave.", [
      { s: "Para qué sirve" },
      "Fija requisitos, procedimientos, responsabilidades y plazos para proyectos y obras en media tensión, dentro de una zona de concesión ([[RD018-1]]).",
      { s: "Los actores" },
      { t: [["Actor", "Su trabajo"], [["Interesado", "Gestiona ante el concesionario y paga [[RD018-6.14]]"], ["Ingeniero proyectista", "Elabora y firma el proyecto [[RD018-6.10]]"], ["Contratista especialista", "Construye [[RD018-6.8]]"], ["Ingeniero residente", "Dirige la obra a diario [[RD018-6.11]]"], ["Ingeniero supervisor", "Controla por el concesionario [[RD018-6.13]]"]]] },
      { s: "Dos puntos que se confunden" },
      { l: ["**Punto de diseño**: donde empieza tu proyecto ([[RD018-6.16]]).", "**Punto de entrega**: empalme entre lo del usuario y lo del concesionario ([[RD018-6.17]])."] },
      { s: "Sistema de utilización" },
      "Desde el punto de entrega hasta los bornes de **baja tensión** del transformador. La subestación va siempre en la propiedad del interesado ([[RD018-6.19]])."
    ]],
    ["l2", "El trámite, paso a paso", "Del punto de diseño a la puesta en servicio, con los plazos de cada paso.", [
      { s: "Sistema de utilización en media tensión" },
      { t: [["Paso", "Plazo del concesionario"], [["Factibilidad de suministro", "5 días útiles [[RD018-9.2]]"], ["Punto de diseño", "10 días útiles [[RD018-10.2.3]]"], ["Primera revisión del proyecto", "10 días útiles [[RD018-11.3.2]]"], ["Aprobación", "10 días útiles [[RD018-11.4.2]]"], ["Pruebas", "10 días útiles [[RD018-12.3.2]]"], ["Conformidad y puesta en servicio", "5 días útiles [[RD018-12.4.2]]"]]] },
      { k: [["2 años", "Validez del punto de diseño", "RD018-10.2.4"], ["2 años", "Validez del proyecto aprobado", "RD018-13.5"], ["7 días útiles", "Anticipación del aviso de inicio de obra", "RD018-12.1.1"]] },
      { c: "La norma tiene más de veinte años y el concesionario puede tener su propio formato. Confirma los requisitos actuales antes de presentar." }
    ]],
    ["l3", "El expediente y la obra", "Qué contiene el proyecto y qué pruebas lo cierran.", [
      { s: "Contenido del proyecto" },
      { l: ["Memoria descriptiva.", "Especificaciones técnicas.", "Planos de recorrido y de detalle.", "Cálculos justificativos.", "Cronograma.", "Metrado."] },
      "Numeral [[RD018-11.2.1]]. En sistemas de distribución se agrega el presupuesto.",
      { s: "Quién firma" },
      "El proyectista sella y firma la documentación y los planos ([[RD018-8.3.3]]).",
      { s: "Materiales" },
      "En utilización pueden ser nuevos o usados. Los usados llevan protocolo de pruebas de no más de **un año** ([[RD018-12.2.7]]).",
      { s: "Pruebas mínimas en utilización" },
      "Continuidad y aislamiento de la red, y puesta a tierra. Al final se firma un **acta** ([[RD018-12.3.2]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "rel", "Une cada actor con su función.", [["Proyectista", "Elabora y firma el proyecto"], ["Residente", "Dirige la obra a diario"], ["Supervisor", "Controla por el concesionario"], ["Interesado", "Gestiona el suministro"]], "Definiciones del título 6.", "RD018-6.10"],
    ["q2", "l1", "op", "¿Dónde termina un sistema de utilización en media tensión?", ["En los bornes de baja tensión del transformador", "En el medidor", "En el tablero general", "En el punto de diseño"], "Va del punto de entrega hasta los bornes de baja tensión del transformador.", "RD018-6.19"],
    ["q3", "l1", "op", "¿Dónde se instala la subestación de un sistema de utilización?", ["En la propiedad del interesado", "En la vía pública", "En un parque", "Donde haya sitio"], "Siempre deberá instalarse en la propiedad del interesado.", "RD018-6.19"],
    ["q4", "l2", "ord", "Ordena el trámite.", ["Fijación del punto de diseño", "Elaboración del proyecto", "Aprobación del proyecto", "Ejecución de la obra", "Pruebas", "Puesta en servicio"], "Es el orden de los títulos 10, 11 y 12.", "RD018-11.4.2"],
    ["q5", "l2", "op", "¿Cuánto tiempo vale el punto de diseño?", ["Dos años", "Seis meses", "Un año", "Cinco años"], "El plazo de validez será de dos (2) años.", "RD018-10.2.4"],
    ["q6", "l2", "op", "Sistema de utilización: ¿plazo para fijar el punto de diseño?", ["10 días útiles", "5 días útiles", "15 días útiles", "30 días útiles"], "Diez días útiles; quince para sistemas de distribución.", "RD018-10.2.3"],
    ["q7", "l3", "vf", "En un sistema de utilización no se permiten equipos usados.", false, "Podrán ser nuevos o usados; los usados con protocolo de pruebas satisfactorio de no más de un año.", "RD018-12.2.7"],
    ["q8", "l3", "cla", "¿Forma parte del expediente de un sistema de utilización?", { "Sí": ["Memoria descriptiva", "Cálculos justificativos", "Cronograma de obra", "Metrado"], "No": ["Presupuesto valorizado"] }, "Para sistemas de utilización se pide solamente metrado.", "RD018-11.2.1"]
  ],
  mapa: ["RD 018-2002", "Proyectos y obras en media tensión.", ["RD018-1"], [
    ["Actores", "define los", "Y sus responsabilidades.", ["RD018-6.14"], [["Proyectista", "como el", "Firma el proyecto.", ["RD018-6.10"]], ["Residente", "y el", "Dirige la obra.", ["RD018-6.11"]]]],
    ["Punto de diseño", "parte del", "Lo fija el concesionario.", ["RD018-6.16"], [["Vale 2 años", "que", "Desde que se fija.", ["RD018-10.2.4"]]]],
    ["Proyecto", "sigue con el", "Revisión y aprobación.", ["RD018-11.2.1"], [["Conformidad técnica", "obtiene la", "En sistemas de utilización.", ["RD018-11.4.2"]]]],
    ["Obra", "y termina en la", "Con cuaderno y supervisor.", ["RD018-12.2.4"], [["Acta de pruebas", "cierra con el", "Continuidad, aislamiento y tierra.", ["RD018-12.3.2"]]]]
  ]]
});
