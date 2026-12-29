/* CNE, Sección 430. Formato en js/base/indice.js */
SECCION("430", {
  lecciones: [
    ["l1", "Generar en paralelo con la red", "Requisitos del autoproductor: sincronizar, desconectar y avisar.", [
      { s: "Primero, la distribuidora" },
      "La interconexión se hace según los requerimientos del concesionario ([[430-002]]).",
      { s: "Si la red falla" },
      { l: ["El generador se desconecta **automáticamente** de la red.", "No se reconecta hasta que vuelva la tensión normal, salvo procedimiento aprobado."] },
      "Regla [[430-008]].",
      { c: "Si el generador siguiera conectado, la línea que el técnico cree apagada tendría tensión." },
      { s: "El medio de desconexión" },
      { l: ["Se ve si está abierto o cerrado.", "Se puede bloquear en abierto.", "Corta todos los conductores no puestos a tierra a la vez.", "Lleva aviso: puede tener tensión por ambos lados."] },
      "Regla [[430-026(1)]].",
      { s: "En el punto de acometida" },
      "Aviso de sistema paralelo y diagrama unifilar permanente ([[430-030]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "La red pierde tensión. ¿Qué hace el generador en paralelo?", ["Se desconecta automáticamente de la red", "Alimenta a los vecinos", "Aumenta su tensión", "Sigue igual"], "Debe desconectarse automáticamente de los conductores no puestos a tierra de la red.", "430-008"],
    ["q2", "l1", "cla", "Medio de desconexión de la interconexión: ¿qué se exige?", { "Se exige": ["Indicar abierto o cerrado", "Bloquearse en abierto", "Abrir con la carga nominal"], "No se exige": ["Ser de color verde"] }, "Requisitos de la Subregla (1).", "430-026(1)"],
    ["q3", "l1", "vf", "El generador puede reconectarse apenas vuelva algo de tensión.", false, "Debe restablecerse la tensión normal, salvo procedimiento alternativo aprobado.", "430-008"],
    ["q4", "l1", "op", "¿Con quién se coordina la interconexión?", ["Con el concesionario o suministrador", "Con la municipalidad", "Con INACAL", "Con nadie"], "Se efectúa según los requerimientos de los concesionarios.", "430-002"],
    ["q5", "l1", "op", "¿Qué equipo necesitan los generadores en paralelo?", ["De sincronización", "De calefacción", "De radio", "De bombeo"], "El necesario para establecer y mantener una condición sincronizada.", "430-006"]
  ],
  mapa: ["Interconexión", "Sección 430: autoproductores.", ["430-000"], [
    ["Distribuidora", "se coordina con la", "Según sus requisitos.", ["430-002"], []],
    ["Falla de red", "ante una", "Desconexión automática.", ["430-008"], [["Tensión normal", "vuelve con", "Restablecida.", ["430-008"]]]],
    ["Desconexión", "exige", "Visible y bloqueable.", ["430-026"], [["Aviso de doble tensión", "con", "Energía por ambos lados.", ["430-026(1)"]]]],
    ["Sincronismo", "y", "Sin efecto adverso.", ["430-006"], []]
  ]]
});
