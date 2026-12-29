# Correo

El sistema envía los roles de pago y los avisos de permisos desde una cuenta de tu empresa. Se configura en **Configuración › Correo**.

## Configurar la cuenta

1. **Proveedor:** elige Microsoft 365, Gmail o un servidor propio.

   ![Elección del proveedor de correo](/img/correo.webp)

2. **Cuenta:** escribe el correo que enviará los mensajes, su contraseña y el nombre que verán los destinatarios. La contraseña se guarda cifrada y no se vuelve a mostrar.

   ![Datos de la cuenta y configuración avanzada](/img/correo-cuenta.webp)

3. **Probar y activar:** usa **Probar conexión**, envíate un correo de prueba y activa el envío.

   ![Prueba de conexión, correo de prueba y activación](/img/correo-probar.webp)

| Proveedor | Ten en cuenta |
| --- | --- |
| Microsoft 365 | El buzón debe tener activado el **SMTP autenticado**. |
| Gmail / Google Workspace | Necesitas una **contraseña de aplicación**, no la habitual. |
| Servidor propio | Pide a tu proveedor el servidor, el puerto y el cifrado. |

Si la prueba dice que el servidor no respondió, pide a Sistemas que permita la salida a internet por el puerto 587 o 465.

## Remitente y marca

Sube el logo y elige el color, el nombre del remitente y el pie de página. La vista previa cambia mientras editas.

![Logo, color y vista previa del correo](/img/correo-marca.webp)

## Plantillas

Cambia el asunto y el contenido de cada mensaje. Los textos entre llaves, como `{{ nombre }}`, se reemplazan por los datos reales. **Restaurar original** recupera el texto inicial.

![Editor de plantillas con los datos disponibles](/img/correo-plantillas.webp)

## Bandeja de salida

Muestra cada correo y su estado. Si un envío falla, el sistema lo reintenta solo hasta cinco veces.

![Bandeja de salida con correos enviados y uno fallido](/img/correo-bandeja.webp)

- Selecciona un correo para ver su contenido y la causa del error.
- Corrige el problema, por ejemplo la dirección en la ficha, y usa **Reintentar**.
