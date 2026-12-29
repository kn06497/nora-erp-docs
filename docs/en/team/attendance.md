# Attendance control

**Mi equipo › Control de asistencia** shows who has a shift today, when they arrived and what is left to resolve. It refreshes every minute.

![Today's view with one late arrival in red and the rest of the team working](/img/asistencia.webp)

- Team leads see the areas they are in charge of. Human Resources sees all of them.
- Change the **Día** (day) with the arrows, or filter by **Área** and **Colaborador** (employee).
- Select a card, such as **Atrasos** (late) or **Sin marcar** (not clocked in), to see only those people.
- **Novedades primero** (incidents first) brings unresolved cases to the top.

## Statuses

| Status | Meaning |
| --- | --- |
| **Pendiente** | Their shift has not started. |
| **En curso** | They have clocked in. |
| **Sin marcar** | The grace period has passed and they have not arrived. |
| **Atraso** | They arrived after the grace period. The minutes are shown. |
| **Falta** | The shift ended with no clock-in. |
| **Se pasó del break** | They used more break minutes than allowed. |
| **Salió antes** | They clocked out before the end. |
| **No marcó salida** | 12 hours have passed since the end of the shift with no clock-out. |
| **Ausencia autorizada** | They have approved leave or vacation. |

The arrow on each row opens the detail with every clocking and justification for the day.

![Detail of an employee with their clockings and justifications](/img/asistencia-detalle.webp)

## Justifying an incident

1. On the person's row, select **Justificar** (justify).
2. Choose **Justificar atraso** (late arrival), **Justificar falta** (absence) or **Justificar salida anticipada** (early departure).
3. Write the reason and select **Registrar** (record).

![Window to justify a late arrival](/img/asistencia-justificar.webp)

The clocking time does not change: it just stops counting as unresolved. You can undo the justification from the detail, and everything stays in the audit log.

## Authorizing overtime

In the same window choose **Autorizar sobretiempo / marcaje extra**, then set the hours and the reason. The person will be able to clock again within that range.

## Correcting a time

Human Resources can correct the clock-in, break start or break end with the pencil in the detail. A reason of at least 10 characters is required, and the new time must respect the order of the other clockings. The corrected time is marked and audited.
