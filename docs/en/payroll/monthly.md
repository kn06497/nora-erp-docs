# Monthly payroll

**Nómina › Roles de pago** has one card per month with its status and the net amount to pay.

![Payrolls for the year with closed months and one calculated](/img/nomina.webp)

Select **Nueva nómina** (new payroll) and choose the month. Everyone active that month is included. Earlier months of the same year that you have created must be closed first.

## The five steps

The bar at the top shows which step you are on.

| Step | What you do | Status |
| --- | --- | --- |
| 1. **Novedades** (monthly items) | Record what varies this month. | Borrador (draft) |
| 2. **Calcular y revisar** (calculate and review) | Check each person's payslip. | Calculado (calculated) |
| 3. **Aprobar** (approve) | Give the go-ahead. | Aprobado (approved) |
| 4. **Cerrar** (close) | PDFs are created and the month is locked. | Cerrado (closed) |
| 5. **Pagar y enviar** (pay and send) | Download the bank file and send payslips. | Cerrado (closed) |

## 1. Monthly items

These are the amounts that change every month: overtime, bonuses, commissions, fines or deductions.

![Monthly items with hours brought from attendance](/img/nomina-novedades.webp)

- **Traer horas de asistencia** (bring attendance hours) loads overtime, holiday and night hours. You can repeat it: it replaces what it brought before and leaves manual entries alone.
- **Importar desde Excel** (import from Excel) is for many amounts at once. The template includes the item codes.
- **Registrar novedad** (add item) adds a single one. Hourly items ask for the hours and the system works out the amount.

![Form to add a monthly item](/img/nomina-novedad.webp)

Fixed items and loan installments are included automatically.

## 2. Calculate and review

Select **Calcular** (calculate). You can repeat it as often as you need. Below each net amount you see the difference from the previous month.

![Calculated payslips with income, deductions and net pay](/img/nomina-roles.webp)

Select a person to see their payslip line by line. Tick **Solo con alertas** (only with alerts) to check unusual cases first.

![Payslip detail with income, deductions and net pay](/img/nomina-rol.webp)

If you change an item or a loan after calculating, a notice appears and you have to **Recalcular** (recalculate) before approving.

## 3. Approve

**Aprobar** shows the total and asks for confirmation. From then on no more items can be added. If something is missing, use **Devolver** (send back) and write the reason.

## 4. Close

**Cerrar** creates the PDF payslips, deducts loan installments and locks the month. Employees can now see their payslips.

::: warning Reopening a month
**Reabrir** (reopen) deletes the PDFs and returns the installments deducted. It asks for a reason, is recorded in the audit log and, if you had already sent the payslips, you will have to send them again. If later months are closed, reopen those first.
:::

## 5. Pay and send

![Bank payment and sending payslips by email](/img/nomina-pago.webp)

- **Archivo del banco** (bank file) downloads the net amount and account of each person. You upload it to your bank's portal: the system does not make the transfer.
- **Resumen Excel** (Excel summary) downloads the full payroll.
- **Enviar a todos** (send to all) sends each person their PDF payslip. **Enviar a los que faltan** (send to the rest) skips those already sent.
- If there are **fallidos** (failed), open the [outbox](/en/admin/email#outbox) to see why.
