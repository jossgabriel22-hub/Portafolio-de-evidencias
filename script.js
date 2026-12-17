
(function () {
  "use strict";

  var datos = {
    unidades: [
      {
        id: "introduccion",
        titulo: "Introducción",
        carpeta: "Introducción",
        intro: [
          "Este portafolio reúne las actividades, presentaciones, exámenes y evidencias que realicé en la materia de Taller de Administración durante el semestre. A lo largo de seis unidades se revisan los principios de la administración, el entorno de las organizaciones, la toma de decisiones, la planeación, la dirección, el control y la administración de proyectos.",
          "Cada unidad incluye los documentos que la integran y una conclusión personal sobre lo aprendido. Al final se presenta una conclusión general y las fuentes consultadas."
        ],
        competencia: "Comprender y aplicar los principios generales de la administración y su proceso en las estructuras y funciones fundamentales de las organizaciones, acorde a las necesidades de la misma, para contribuir sustantivamente con los procesos de planeación y toma de decisiones, con una visión crítica del contexto empresarial.",
        reglamento: [
          "Puntualidad y asistencia.",
          "Respeto hacia los compañeros y docentes, y respeto a la participación de los demás.",
          "Participación en clase.",
          "Entrega oportuna de actividades y tareas.",
          "Realizar los exámenes en la fecha indicada.",
          "Acreditar las 6 unidades para acreditar la materia.",
          "Celular en vibrador y sin usarlo dentro del aula.",
          "No comer dentro del aula y mantenerla limpia.",
          "Apagar las luces y los aires acondicionados al salir.",
          "Hacer uso correcto de las instalaciones del ITLAC: sanitarios, papel, jardines, laboratorios, butacas, pintarrón y cañón proyector.",
          "No introducir a la institución plástico de un solo uso."
        ],
        criterios: [
          { rubro: "Examen", valor: 50 },
          { rubro: "Tareas", valor: 10 },
          { rubro: "Asistencia", valor: 5 },
          { rubro: "Investigación", valor: 15 },
          { rubro: "Prácticas, exposiciones y/o trabajos en equipo", valor: 20 }
        ],
        documentos: [
          { archivo: "Temario Taller de Administración.pdf", titulo: "Temario", tipo: "temario"},
          { archivo: "Examen Diagnostico.pdf", titulo: "Examen Diagnostico", tipo: "examen"},
        ]
      },
      {
        id: "unidad-1",
        titulo: "Unidad 1",
        carpeta: "Unidad 1",
        conclusion: "En esta unidad comprendí qué es la administración, cómo ha evolucionado y por qué es necesaria en cualquier organización. Distinguir entre ser eficaz y ser eficiente, clasificar empresas y analizar el desempeño gerencial me ayudó a ver que no basta con cumplir un objetivo: también importa cómo se usan los recursos. El organigrama de Pemex me permitió ver cómo se refleja la estructura en una empresa real.",
        documentos: [
          { archivo: "Presentacion U1.pdf", titulo: "Presentacion Unidad 1", tipo: "presentacion"},
          { archivo: "Examen U1.pdf", titulo: "Examen Unidad 1", tipo: "examen"},
          { archivo: "Tarea.pdf", titulo: "Tarea 1 y 2", tipo: "actividad" },
          { archivo: "Clasificacion de empresas.pdf", titulo: "Clasificacion de empresas", tipo: "actividad" },
          { archivo: "Desempeño Gerencial y Organizacional.pdf", titulo: "Desempeño Gerencial y Organizacional", tipo: "actividad" },
          { archivo: "Ejercicio empresa eficaz o eficiente.pdf", titulo: "Ejercicio empresa eficaz o eficiente", tipo: "actividad" },
          { archivo: "Mapa Conceptual sobre la historia de la administración.pdf", titulo: "Mapa Conceptual sobre la historia de la administración", tipo: "actividad" },
          { archivo: "OrganigramaPemex.pdf", titulo: "Organigrama Pemex", tipo: "actividad" },
        ]
      },
      {
        id: "unidad-2",
        titulo: "Unidad 2",
        carpeta: "Unidad 2",
        conclusion: "Esta unidad me mostró que toda organización opera dentro de un entorno que influye en sus decisiones. Comparar entornos, analizar la cultura corporativa y estudiar la globalización me permitió entender que los valores internos y los factores externos determinan la forma de competir y de trabajar. Aprendí que una empresa debe adaptarse y, al mismo tiempo, mantener una identidad clara.",
        documentos: [
          { archivo: "Presentacion U2.pdf", titulo: "Presentacion Unidad 2", tipo: "presentacion"},
          { archivo: "Examen U2.pdf", titulo: "Examen Unidad 2", tipo: "examen"},
          { archivo: "Investigación comparativa de entornos.pdf", titulo: "Investigación comparativa de entornos", tipo: "actividad" },
          { archivo: "Ensayo cultura corporativa.pdf", titulo: "Ensayo cultura corporativa", tipo: "actividad" },
          { archivo: "Globalización.pdf", titulo: "Globalización", tipo: "actividad" },
        ]
      },
      {
        id: "unidad-3",
        titulo: "Unidad 3",
        carpeta: "Unidad 3",
        conclusion: "En la unidad 3 aprendí que decidir es un proceso con pasos, criterios y posibles sesgos, y no sólo elegir una opción. Analizar decisiones, trabajar el diagnóstico de necesidades de capacitación (DNC) y conocer los estilos de toma de decisiones me ayudó a identificar cómo decido yo y cómo pueden hacerlo los demás, algo muy útil para el trabajo en equipo.",
        documentos: [
          { archivo: "Presentacion U3.pdf", titulo: "Presentacion Unidad 3", tipo: "presentacion"},
          { archivo: "Examen U3.pdf", titulo: "Examen Unidad 3", tipo: "examen"},
          { archivo: "Actividad 1 - Unidad 3.pdf", titulo: "Análisi de la toma de decisiones", tipo: "actividad" },
          { archivo: "Actividad 2 - Unidad 3.pdf", titulo: "DNC", tipo: "actividad" },
          { archivo: "Actividad 3 - Unidad 3.pdf", titulo: "Estilos de toma de decisiones", tipo: "actividad" },
        ]
      },
      {
        id: "unidad-4",
        titulo: "Unidad 4",
        carpeta: "Unidad 4",
        conclusion: "Esta unidad me permitió entender la planeación como la base del proceso administrativo. Con las técnicas cuantitativas y cualitativas, las matrices FODA de casos reales y mi propio análisis FODA vi que planear implica conocer fortalezas, debilidades, oportunidades y amenazas antes de actuar. Me llevo la idea de que un buen plan reduce la improvisación y ayuda a tomar mejores decisiones.",
        documentos: [
          { archivo: "Presentacion U4.pdf", titulo: "Presentacion Unidad 4", tipo: "presentacion"},
          { archivo: "Examen U4.pdf", titulo: "Examen Unidad 4", tipo: "examen"},
          { archivo: "Actividad_1_Unidad_4.pdf", titulo: "El ciclo aplicado en la práctica", tipo: "actividad" },
          { archivo: "Actividad_2_Unidad_4.pdf", titulo: "Técnicas cuantitativas vs cualitativas de planeación", tipo: "actividad" },
          { archivo: "Actividad_3_Unidad_4.pdf", titulo: "Matrices FODA de casos reales", tipo: "actividad" },
          { archivo: "Analisis FODA.pdf", titulo: "Analisis FODA de mi", tipo: "actividad" },
        ]
      },
      {
        id: "unidad-5",
        titulo: "Unidad 5",
        carpeta: "Unidad 5",
        conclusion: "En la unidad 5 estudié la dirección y el control como las etapas que llevan el plan a la práctica y verifican sus resultados. El caso de estudio, el diseño de un sistema de control, la auditoría, el cronograma y la administración del tiempo me mostraron que liderar, motivar y medir son tareas conectadas. También aprendí a usar el análisis de costos y el punto de equilibrio para evaluar la viabilidad.",
        documentos: [
          { archivo: "Presentacion U5.pdf", titulo: "Presentacion Unidad 5", tipo: "presentacion"},
          { archivo: "Examen U5.pdf", titulo: "Examen Unidad 5", tipo: "examen"},
          {
            archivo: "Actividad 1 Unidad 5.pdf",
            titulo: "Caso de estudio",
            tipo: "actividad",
            url: "https://drive.google.com/file/d/1YpeF-W3cMyUwTiS2fLduKfUPgSLbjdsC/preview"
          },
          { archivo: "Actividad 2 Unidad 5.pdf", titulo: "Diseño de sistema", tipo: "actividad" },
          { archivo: "Actividad 3 Unidad 5.pdf", titulo: "Auditoría", tipo: "actividad" },
          {
            archivo: "Cronograma.pdf",
            titulo: "Administracion del tiempo",
            tipo: "actividad",
            url: "https://drive.google.com/file/d/1CjITwo_jbiqZnI4MS6yshnkH1TFviRh6/preview"
          },
          { archivo: "Administracion del tiempo.pdf", titulo: "Cronograma", tipo: "actividad" },
        ]
      },
      {
        id: "unidad-6",
        titulo: "Unidad 6",
        carpeta: "Unidad 6",
        conclusion: "Esta unidad me enseñó que un proyecto es un esfuerzo temporal con un resultado único, que se define, se coordina y se evalúa por el valor que entrega. Conocer sus etapas, las metodologías y el software de gestión me dio una visión práctica para organizar el trabajo. El proyecto integrador fue la oportunidad de aplicar en conjunto lo visto durante el semestre.",
        documentos: [
          { archivo: "Presentacion U6.pdf", titulo: "Presentacion Unidad 6", tipo: "presentacion"},
          { archivo: "Actividades Unidad 6.pdf", titulo: "Actividades", tipo: "actividad" },
          { archivo: "Proyecto integrador.pdf", titulo: "Proyecto integrador", tipo: "actividad" },
          {
            archivo: "Proyecto integrador.mp4",
            titulo: "Video proyecto integrador",
            tipo: "actividad",
            url: "https://drive.google.com/file/d/1blV4gA5015QffgPMTNjMs0RwdqNeaBeS/preview"
          },
        ]
      }
    ]
  };

  var menu = document.getElementById("menu");
  var contenedorUnidades = document.getElementById("unidades");

  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }

  function ruta(carpeta, archivo) {
    return encodeURI(carpeta + "/" + archivo);
  }

  function crearTarjeta(carpeta, doc) {
    var url = doc.url || ruta(carpeta, doc.archivo);
    var tarjeta = crear("article", "tarjeta");
    var cabecera = crear("div", "tarjeta__cabecera");
    cabecera.appendChild(crear("h4", "tarjeta__titulo", doc.titulo));

    var acciones = crear("div", "acciones");
    var ver = crear("button", "boton", "Ver documento");
    ver.type = "button";
    ver.setAttribute("aria-expanded", "false");

    var descargar = crear(
      "a",
      "boton boton--claro",
      doc.url ? "Abrir archivo" : "Descargar"
    );

    descargar.href = url;

    if (doc.url) {
      descargar.target = "_blank";
      descargar.rel = "noopener";
    } else {
      descargar.setAttribute("download", doc.archivo);
    }

    acciones.appendChild(ver);
    acciones.appendChild(descargar);
    cabecera.appendChild(acciones);
    tarjeta.appendChild(cabecera);

    var visor = crear("div", "visor");
    visor.hidden = true;
    tarjeta.appendChild(visor);

    ver.addEventListener("click", function () {
      if (!visor.hidden) {
        visor.hidden = true;
        ver.textContent = "Ver documento";
        ver.setAttribute("aria-expanded", "false");
        return;
      }

      if (!visor.firstChild) {
        var marco = document.createElement("iframe");
        marco.src = url;
        marco.title = doc.titulo;
        visor.appendChild(marco);

        var nota = crear("p", "visor__nota");
        nota.appendChild(document.createTextNode("¿No se visualiza? "));

        var enlace = crear("a", "", "Abrir en una pestaña nueva");
        enlace.href = url;
        enlace.target = "_blank";
        enlace.rel = "noopener";

        nota.appendChild(enlace);
        nota.appendChild(document.createTextNode("."));
        visor.appendChild(nota);
      }

      visor.hidden = false;
      ver.textContent = "Ocultar documento";
      ver.setAttribute("aria-expanded", "true");
    });

    return tarjeta;
  }

  function crearBloque(titulo, carpeta, docs) {
    var bloque = crear("div", "bloque");
    bloque.appendChild(crear("h3", "bloque__titulo", titulo));
    docs.forEach(function (d) {
      bloque.appendChild(crearTarjeta(carpeta, d));
    });
    return bloque;
  }

  function bloqueTexto(titulo, parrafos) {
    var b = crear("div", "bloque");
    b.appendChild(crear("h3", "bloque__titulo", titulo));
    var tarjeta = crear("article", "tarjeta tarjeta__texto");

    [].concat(parrafos).forEach(function (p) {
      tarjeta.appendChild(crear("p", "", p));
    });

    b.appendChild(tarjeta);
    return b;
  }

  function bloqueLista(titulo, items) {
    var b = crear("div", "bloque");
    b.appendChild(crear("h3", "bloque__titulo", titulo));
    var tarjeta = crear("article", "tarjeta");
    var ul = crear("ul", "tarjeta__lista");

    items.forEach(function (i) {
      ul.appendChild(crear("li", "", i));
    });

    tarjeta.appendChild(ul);
    b.appendChild(tarjeta);
    return b;
  }

  function filaCriterio(rubro, valor) {
    var tarjeta = crear("article", "tarjeta");
    var cab = crear("div", "tarjeta__cabecera");
    cab.appendChild(crear("h4", "tarjeta__titulo", rubro));
    cab.appendChild(crear("strong", "", valor));
    tarjeta.appendChild(cab);
    return tarjeta;
  }

  function bloqueCriterios(titulo, filas) {
    var b = crear("div", "bloque");
    b.appendChild(crear("h3", "bloque__titulo", titulo));
    var total = 0;

    filas.forEach(function (f) {
      total += f.valor;
      b.appendChild(filaCriterio(f.rubro, f.valor + "%"));
    });

    b.appendChild(filaCriterio("Total", total + "%"));
    return b;
  }

  function crearUnidad(u) {
    var seccion = crear("section", "apartado");
    seccion.id = u.id;
    seccion.setAttribute("aria-labelledby", "titulo-" + u.id);

    var cont = crear("div", "contenedor");
    var h2 = crear("h2", "apartado__titulo", u.titulo);
    h2.id = "titulo-" + u.id;
    cont.appendChild(h2);

    if (u.intro) cont.appendChild(bloqueTexto("Introducción", u.intro));
    if (u.competencia) cont.appendChild(bloqueTexto("Competencia de la materia", u.competencia));
    if (u.reglamento) cont.appendChild(bloqueLista("Reglamento", u.reglamento));
    if (u.criterios) cont.appendChild(bloqueCriterios("Criterios de evaluación", u.criterios));

    var docs = u.documentos || [];
    var temario = docs.filter(function (d) {
      return d.tipo === "temario";
    });
    var presentacion = docs.filter(function (d) {
      return d.tipo === "presentacion";
    });
    var examen = docs.filter(function (d) {
      return d.tipo === "examen";
    });
    var actividades = docs.filter(function (d) {
      return d.tipo === "actividad";
    });

    if (temario.length) cont.appendChild(crearBloque("Temario", u.carpeta, temario));
    if (presentacion.length) cont.appendChild(crearBloque("Presentacion", u.carpeta, presentacion));
    if (examen.length) cont.appendChild(crearBloque("Examen", u.carpeta, examen));
    if (actividades.length) cont.appendChild(crearBloque("Actividades y evidencias", u.carpeta, actividades));

    if (u.conclusion) cont.appendChild(bloqueTexto("Conclusión de la unidad", u.conclusion));

    seccion.appendChild(cont);
    return seccion;
  }

  datos.unidades.forEach(function (u) {
    var li = crear("li");
    var a = crear("a", "", u.titulo);
    a.href = "#" + u.id;
    a.setAttribute("data-seccion", u.id);
    li.appendChild(a);
    menu.appendChild(li);
    contenedorUnidades.appendChild(crearUnidad(u));
  });

  [
    { id: "conclusion-general", titulo: "Conclusión" },
    { id: "fuentes", titulo: "Fuentes" }
  ].forEach(function (e) {
    var li = crear("li");
    var a = crear("a", "", e.titulo);
    a.href = "#" + e.id;
    a.setAttribute("data-seccion", e.id);
    li.appendChild(a);
    menu.appendChild(li);
  });

  function mostrar() {
    var id = decodeURIComponent(location.hash.replace("#", "")) || "portada";
    var destino = document.getElementById(id);

    if (!destino || !destino.classList.contains("apartado")) {
      id = "portada";
    }

    document.querySelectorAll(".apartado").forEach(function (s) {
      s.classList.toggle("visible", s.id === id);
    });

    document.querySelectorAll("#menu a").forEach(function (a) {
      var activo = a.getAttribute("data-seccion") === id;
      a.classList.toggle("activo", activo);

      if (activo) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });

    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", mostrar);
  mostrar();
})();
