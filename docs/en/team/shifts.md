# Shift schedule

The schedule says which shift each person works each day. It is built by **area and month** in **Mi equipo › Malla de turnos**.

![Published schedule for the month with one shift per person and day](/img/malla.webp)

## Draft and published

- **Borrador** (draft) is what you are building. It saves itself and is not in force yet.
- **Publicada** (published) is the one in force: the only one that allows clocking and the one reports use.

## Building the schedule

1. Choose the **Área** and the **Mes** (month).
2. Click a day and choose the shift. For several days, **drag** across them.
3. Click the **name** to assign the whole row, or the day **number** for the whole column.
4. Select **Publicar malla** (publish schedule) and confirm.

![Draft schedule with the list of shifts open over a day](/img/malla-borrador.webp)

![Confirmation before publishing the schedule](/img/malla-publicar.webp)

A light blue dot on a day means approved vacation or leave. Holidays are shown in purple.

::: warning Holidays and people leaving
- On a holiday nobody works, assign the **Libre** (day off) shift. If you leave a normal shift and the person does not clock in, it counts as an absence.
- If someone leaves the company, remove their shifts after the leaving date and publish again.
:::

## Loading it from Excel

1. Select **Subir Excel** (upload Excel) and then **Descargar plantilla** (download template). It already includes the people in the area and one column per day.
2. Type the shift code in each day. An empty cell means no shift.
3. Upload the file. It loads as a **draft**: review it and publish it.

![Window to load the schedule from Excel](/img/malla-importar.webp)

**Breaks (Excel)** works the same way and sets the time each person takes their break. If someone goes outside that time, it shows as **Break fuera de horario** (break outside hours).

## Creating the shifts

Human Resources defines the working hours once and every area uses them.

1. In the schedule, select **Administrar turnos** (manage shifts).

   ![List of shifts with their code and hours](/img/turnos.webp)

2. Select **Crear turno** (create shift) and pick a template: morning, afternoon, night, split or day off.
3. Adjust the start, the end and the break minutes.
4. Under **Cambiar nombre u opciones** you can change the code, the name and the grace period for late arrivals.
5. Select **Guardar turno** (save shift).

![Shift editor with templates, hours and a view of the day](/img/turno-nuevo.webp)

- The **code** is the letter shown in the schedule and typed in Excel.
- If the end time is earlier than the start, the shift ends the next day.
- For a split shift, use **Agregar otro tramo** (add another part).
- To stop using a shift, clear **Turno activo** (active shift).
