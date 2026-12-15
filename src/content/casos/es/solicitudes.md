---
idioma: es
slug: circuito-de-solicitudes
orden: 3
titulo: "Pedir bien para diseñar bien: un circuito de solicitud de cursos e-learning"
bajada: "Diseñé y desarrollé una aplicación para que las áreas pidan cursos con la información que Capacitación necesita para diseñar, y sigan su pedido hasta la publicación."
categoria: automatizacion
etiquetas: ["Automatización", "Diseño instruccional", "Gestión de procesos"]
estado: prototipo
ficha:
  - etiqueta: "Organización"
    valor: "Cadena de retail de tecnología y electrodomésticos"
  - etiqueta: "Período"
    valor: "Noviembre de 2026 – hoy"
  - etiqueta: "Público"
    valor: "Áreas de la empresa que solicitan cursos y equipo de Capacitación"
  - etiqueta: "Mi rol"
    valor: "Diseño del circuito y desarrollo de la aplicación, de punta a punta"
  - etiqueta: "Herramientas"
    valor: "Lovable (aplicación web desarrollada con IA), base de datos con acceso por roles, Articulate Rise 360"
  - etiqueta: "Estado"
    valor: "Prototipo funcional, en validación antes de implementarse"
  - etiqueta: "Demo"
    valor: "Réplica navegable con datos ficticios (enlace en el cuerpo del caso)"
---

## El problema

Las áreas pedían cursos por mail: solicitaban una reunión y adelantaban la propuesta. Recién en esa reunión se entraba en detalle y se definían los próximos pasos. Cada pedido dependía de una conversación para conocer lo básico: qué problema había, para quién era el curso y para cuándo se necesitaba.

## La solución

1. **Para el área que pide:** un formulario de 6 pasos: quién solicita, por qué este curso, a quién está dirigido, cuándo se necesita, material de base, revisar y enviar. Al terminar recibe un código y un enlace para seguir su pedido.
2. **Para Capacitación:** un panel para completar el diseño (objetivos, formato, actividades, medición), registrar versiones y devoluciones, y avanzar el pedido por 8 estados, desde "Solicitud recibida" hasta "Curso publicado". Incluye sugerencia de objetivos con IA.

<p class="demo-enlace"><a href="https://demo-solicitud-cursos.lovable.app/?ref=portfolio-caso3" target="_blank" rel="noopener" data-goatcounter-click="demo-caso3-abrir">Abrir la réplica de la aplicación ↗</a><br><small>Versión de demostración, sin marca y con pedidos ficticios. Podés completar el formulario, revisar el panel de Capacitación y seguir un pedido. No guarda datos reales.</small></p>

## Decisiones de diseño

- **El diagnóstico arranca en el pedido.** El área describe la situación "con hechos, no con opiniones" y el comportamiento que debe cambiar "de forma observable". Un pedido que no es un problema de capacitación se ve desde la primera pantalla.
- **Una ficha en dos partes.** El área completa el qué y el porqué; Capacitación completa el diseño: 3 a 5 objetivos, formato, actividades y cuándo se mide experiencia, aprendizaje y transferencia. Ningún curso entra en producción sin ambas partes.
- **Expectativas desde el inicio.** Al elegir la fecha, el formulario muestra el plazo mínimo de 30 días y explica por qué: análisis, diseño, desarrollo, revisiones.
- **Un responsable y trazabilidad.** Un único aprobador por pedido y un enlace de seguimiento, para que nadie tenga que preguntar por mail en qué estado está.

## Resultados

Todavía sin resultados: el circuito se lanza en 2027. Indicadores previstos: pedidos recibidos, tiempo hasta la aprobación, porcentaje de pedidos completos al primer envío y cursos solicitados que se publican cada mes.

## Qué aprendí

Diseñar el circuito me obligó a desarmar el procedimiento paso por paso: cómo se hacía en la práctica, dónde estaba la brecha con lo esperado y cuáles eran los puntos de dolor de cada área. Eso me dio una comprensión mucho más global del negocio, y me dejó una idea clara: antes de automatizar un proceso hay que entenderlo como lo vive quien lo usa.

## Proyecto en curso: portal de capacitaciones para marcas proveedoras

Más de 15 marcas proveedoras piden unas 75 capacitaciones por mes, virtuales o en visitas a sucursales. Antes lo hacían con un formulario lineal de 13 preguntas: largo, con mucho scroll para encontrar la sucursal entre 114, y con capacitaciones virtuales que se superponían.

| Problema anterior | Solución en el portal |
| --- | --- |
| Sucursales inexistentes o direcciones mal escritas | Solo se eligen sucursales de la base oficial |
| 114 sucursales en una lista sin filtros | Buscador, filtros por provincia y tipo de local, y mapa |
| Una sola fecha para muchas visitas | Cada visita con su fecha, turno y capacitador |
| Dos marcas en la misma sucursal y horario | Turnos de 30 minutos que se bloquean al reservarse |

**Estado:** prototipo funcional y probado en escritorio y celular. Falta conectar la agenda compartida (SharePoint y Power Automate) para que el bloqueo entre marcas funcione en producción.
