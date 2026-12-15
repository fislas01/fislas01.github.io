---
idioma: en
slug: course-request-workflow
orden: 3
titulo: "Better requests, better design: a workflow for e-learning course requests"
bajada: "I designed and built an app so teams request courses with the information Training needs to design them, and track each request until it is published."
categoria: automatizacion
etiquetas: ["Automation", "Instructional design", "Process design"]
estado: prototipo
ficha:
  - etiqueta: "Organization"
    valor: "Consumer electronics retail chain"
  - etiqueta: "Timeframe"
    valor: "November 2026 – present"
  - etiqueta: "Audience"
    valor: "Teams that request courses and the Training team"
  - etiqueta: "My role"
    valor: "Workflow design and end-to-end app development"
  - etiqueta: "Tools"
    valor: "Lovable (AI-built web app), role-based database, Articulate Rise 360"
  - etiqueta: "Status"
    valor: "Working prototype, being validated before rollout"
  - etiqueta: "Demo"
    valor: "Clickable replica with sample data (link in the case study)"
---

## The problem

Teams requested courses by email: they asked for a meeting and outlined their idea. Only in that meeting did we get into the details and agree on next steps. Every request depended on a conversation just to learn the basics: what the problem was, who the course was for and when it was needed.

## The solution

1. **For the requesting team:** a 6-step form: who is asking, why this course, who it is for, when it is needed, source material, review and submit. They get a code and a link to track the request.
2. **For Training:** a panel to complete the design (objectives, format, activities, measurement), log versions and feedback, and move each request through 8 statuses, from "Request received" to "Course published". It includes AI-suggested objectives.

<p class="demo-enlace"><a href="https://demo-solicitud-cursos.lovable.app/?ref=portfolio-case3" target="_blank" rel="noopener" data-goatcounter-click="demo-caso3-abrir">Open the app replica ↗</a><br><small>Unbranded demo with sample requests. You can fill in the form, review the Training panel and track a request. No real data is stored.</small></p>

## Design decisions

- **Diagnosis starts with the request.** Teams describe the situation "with facts, not opinions" and the behavior that must change "in observable terms". A request that is not a training problem shows up on the first screen.
- **A two-part brief.** The requesting team covers the what and the why; Training covers the design: 3 to 5 objectives, format, activities, and when to measure experience, learning and transfer. No course goes into production without both parts.
- **Expectations from day one.** When picking a date, the form shows the 30-day minimum lead time and explains why: analysis, design, development, reviews.
- **One owner and full traceability.** A single approver per request and a tracking link, so nobody has to email to ask about status.

## Results

No results yet: the workflow launches in 2027. Planned indicators: requests received, time to approval, share of requests complete on first submission, and requested courses published per month.

## What I learned

Designing the workflow forced me to break the procedure down step by step: how it was actually done, where the gap with the expected process was, and what each area's pain points were. It gave me a much broader understanding of the business, and left me with a clear takeaway: before automating a process, you need to understand it the way its users live it.

## Work in progress: a training portal for supplier brands

More than 15 supplier brands request around 75 trainings a month, online or as store visits. Until now they used a 13-question linear form: long, with endless scrolling to find one store among 114, and online sessions that overlapped.

| Previous problem | Portal solution |
| --- | --- |
| Non-existent stores or misspelled addresses | Only stores from the official list can be selected |
| 114 stores in an unfiltered list | Search, filters by province and store type, and a map |
| One date for many visits | Each visit gets its own date, slot and trainer |
| Two brands booking the same store and time | 30-minute slots that lock once booked |

**Status:** working prototype, tested on desktop and mobile. The shared calendar (SharePoint and Power Automate) still needs to be connected so cross-brand locking works in production.
