# Employees

**Talento Humano › Empleados** is the staff directory. Search by ID, name or email and filter by area, department, position or status.

![Employee list with search and filters](/img/empleados.webp)

## Adding a person

1. Select **Nuevo empleado** (new employee).
2. Fill in the tabs. Fields with an asterisk are required: ID document, first surname, first name and start date.
3. Select **Crear empleado** (create employee).

![New employee form](/img/empleado-nuevo.webp)

| Tab | What you record |
| --- | --- |
| **Datos personales** (personal details) | ID document, names, birth, sex, marital status and blood type. |
| **Contacto y salud** (contact and health) | Address, email, phones and disability. |
| **Laboral y pago** (job and pay) | Start date, position, area, department, salary, payment method and account. |
| **Salida** (leaving) | Date and reason when they leave the company. |

The system checks that an Ecuadorian ID number is valid. Creating the file also creates the person's **access**, with the Colaborador role and their ID number as user name and initial password.

::: tip The area matters
The area defines who leads them, which schedule they appear in and who approves their leave.
:::

## Importing from Excel

1. Select **Importar** (import) and then **Descargar plantilla** (download template).
2. Fill in one row per person. Do not change the column titles.
3. Drag the file in and select **Importar empleados** (import employees).

![Window to import employees with the template and upload area](/img/empleados-importar.webp)

Excel (.xlsx) or CSV files of up to 5 MB and 1,000 rows are accepted. Everything is validated first: if there are errors, they are listed by row and nothing is saved. Positions, areas and departments that do not exist are created automatically.
