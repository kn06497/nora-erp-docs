# Email

The system sends payslips and leave notifications from one of your company's accounts. It is set up in **Configuración › Correo**.

## Setting up the account

1. **Proveedor** (provider): choose Microsoft 365, Gmail or your own server.

   ![Choosing the email provider](/img/correo.webp)

2. **Cuenta** (account): enter the address that will send the messages, its password and the name recipients will see. The password is stored encrypted and never shown again.

   ![Account details and advanced settings](/img/correo-cuenta.webp)

3. **Probar y activar** (test and activate): use **Probar conexión** (test connection), send yourself a test email and turn sending on.

   ![Connection test, test email and activation](/img/correo-probar.webp)

| Provider | Keep in mind |
| --- | --- |
| Microsoft 365 | The mailbox must have **authenticated SMTP** enabled. |
| Gmail / Google Workspace | You need an **app password**, not your usual one. |
| Your own server | Ask your provider for the server, port and encryption. |

If the test says the server did not respond, ask IT to allow outbound internet access on port 587 or 465.

## Sender and branding

In **Remitente y marca**, upload the logo and choose the color, sender name and footer. The preview changes as you edit.

![Logo, color and email preview](/img/correo-marca.webp)

## Templates

In **Plantillas**, change the subject and content of each message. Text in braces, such as `{{ nombre }}`, is replaced with the real data. **Restaurar original** (restore original) brings back the initial text.

![Template editor with the available data](/img/correo-plantillas.webp)

## Outbox

**Bandeja de salida** shows every email and its status. If a message fails, the system retries by itself up to five times.

![Outbox with sent emails and one failed](/img/correo-bandeja.webp)

- Select an email to see its content and the cause of the error.
- Fix the problem, for example the address in the file, and use **Reintentar** (retry).
