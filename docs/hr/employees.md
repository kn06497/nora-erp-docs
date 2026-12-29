# Empleados

**Talento Humano › Empleados** es el directorio del personal. Busca por cédula, nombre o correo y filtra por área, departamento, cargo o estado.

![Lista de empleados con buscador y filtros](/img/empleados.webp)

## Registrar a una persona

1. Selecciona **Nuevo empleado**.
2. Completa las pestañas. Los campos con asterisco son obligatorios: documento, apellido paterno, primer nombre y fecha de ingreso.
3. Selecciona **Crear empleado**.

![Formulario de un empleado nuevo](/img/empleado-nuevo.webp)

| Pestaña | Qué registras |
| --- | --- |
| **Datos personales** | Documento, nombres, nacimiento, sexo, estado civil y tipo de sangre. |
| **Contacto y salud** | Dirección, correo, teléfonos y discapacidad. |
| **Laboral y pago** | Ingreso, cargo, área, departamento, sueldo, forma de pago y cuenta. |
| **Salida** | Fecha y motivo cuando deja la empresa. |

El sistema comprueba que la cédula ecuatoriana sea válida. Al crear la ficha también se crea el **acceso** de la persona, con el rol Colaborador y su documento como usuario y contraseña inicial.

::: tip El área importa
El área define quién es su jefe, en qué malla aparece y quién aprueba sus permisos.
:::

## Importar desde Excel

1. Selecciona **Importar** y luego **Descargar plantilla**.
2. Llena una fila por persona. No cambies los títulos de las columnas.
3. Arrastra el archivo y selecciona **Importar empleados**.

![Ventana para importar empleados con plantilla y zona de carga](/img/empleados-importar.webp)

Se acepta Excel (.xlsx) o CSV, de hasta 5 MB y 1.000 filas. Primero se valida todo: si hay errores, se muestran por fila y no se guarda nada. Los cargos, áreas y departamentos que no existan se crean solos.
