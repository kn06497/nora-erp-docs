# Malla de turnos

La malla dice qué turno cumple cada persona cada día. Se arma por **área y mes** en **Mi equipo › Malla de turnos**.

![Malla publicada del mes con un turno por persona y día](/img/malla.webp)

## Borrador y publicada

- **Borrador** es lo que estás armando. Se guarda solo y todavía no rige.
- **Publicada** es la vigente: la única que permite marcar y la que usan los reportes.

## Armar la malla

1. Elige el **Área** y el **Mes**.
2. Haz clic en un día y elige el turno. Para varios días, **arrastra** sobre ellos.
3. Haz clic en el **nombre** para asignar toda la fila, o en el **número** del día para toda la columna.
4. Selecciona **Publicar malla** y confirma.

![Malla en borrador con la lista de turnos abierta sobre un día](/img/malla-borrador.webp)

![Confirmación antes de publicar la malla](/img/malla-publicar.webp)

Un punto celeste sobre un día indica vacaciones o permiso aprobado. Los feriados se marcan en violeta.

::: warning Feriados y salidas
- En un feriado que no se trabaja, asigna el turno **Libre**. Si dejas un turno normal y la persona no marca, cuenta como falta.
- Si alguien deja la empresa, quita sus turnos posteriores a la salida y vuelve a publicar.
:::

## Cargarla desde Excel

1. Selecciona **Subir Excel** y luego **Descargar plantilla**. Ya trae a las personas del área y una columna por día.
2. Escribe el código del turno en cada día. Una celda vacía significa sin turno.
3. Sube el archivo. Se carga como **borrador**: revísalo y publícalo.

![Ventana para cargar la malla desde Excel](/img/malla-importar.webp)

**Breaks (Excel)** funciona igual y sirve para fijar a qué hora toma el break cada persona. Si alguien sale fuera de ese horario, aparece como **Break fuera de horario**.

## Crear los turnos

Talento Humano define los horarios una vez y se usan en todas las áreas.

1. En la malla, selecciona **Administrar turnos**.

   ![Lista de turnos con su código y horario](/img/turnos.webp)

2. Selecciona **Crear turno** y elige una plantilla: matutino, vespertino, nocturno, partido o día libre.
3. Ajusta la entrada, la salida y los minutos de break.
4. En **Cambiar nombre u opciones** puedes modificar el código, el nombre y la tolerancia de atraso.
5. Selecciona **Guardar turno**.

![Editor de turno con plantillas, horas y vista del día](/img/turno-nuevo.webp)

- El **código** es la letra que se ve en la malla y la que se escribe en el Excel.
- Si la salida es menor que la entrada, el turno termina al día siguiente.
- Para un turno partido, usa **Agregar otro tramo**.
- Para dejar de usar un turno, quita la marca de **Turno activo**.
