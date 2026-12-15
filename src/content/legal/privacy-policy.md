---
title: "Política de privacidad"
description: "Privacidad por encima de todo: solo analítica propia, anónima y sin cookies."
updatedAt: "12 de diciembre de 2026"
---
# **POLÍTICA DE PRIVACIDAD**

**Última actualización: 12 de Diciembre de 2026**

El presente documento describe detalladamente cómo **Jaime González Herráiz** (en adelante, "el Titular" o "nosotros") trata y protege los datos que en los términos de la legislación española se consideran "personales" de los usuarios que acceden, navegan o utilizan el sitio web **inled.es** y todos sus subdominios asociados y servicios (en adelante, de forma conjunta, el "Sitio Web" o las "Plataformas").

Esta Política de Privacidad ha sido redactada de conformidad con el **Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016 (RGPD)**, relativo a la protección de las personas físicas en lo que respecta al tratamiento de datos personales, y la **Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD)**.  

El presente texto ha sido redactado por IA y modificado por humanos.

## **0\. NUESTRO COMPROMISO CONTIGO, NUESTRO RESPETO A TÍ COMO PERSONA**

Nos comprometemos a minimizar el acceso a esos datos, es decir:
* No ser capaces de asociar estos datos a personas fisicas
* No ser capaces de leer aquellos datos que prometamos que son privados
* No almacenar aquellos datos que prometamos no almacenar  
Lee la política a continuación.

## **1\. RESPONSABLE DEL TRATAMIENTO DE LOS DATOS**

* **Identidad del Responsable:** Jaime González Herráiz  
* **Email de contacto:** contacto@inled.es

Para cualquier duda, consulta o ejercicio de derechos en materia de protección de datos, puedes dirigirte directamente a la dirección de correo electrónico arriba indicada. Asimismo, a continuación también te ofrecemos maneras de no tener que contactarnos. También ofrecemos soporte por Discord y Telegram.

## **2\. DATOS QUE RECOPILAMOS**

Nuestras herramientas, aplicaciones y SaaS son completamente gratuitas y están diseñadas bajo el principio de **minimización de datos**. Dependiendo de cómo interactúes con las Plataformas, recopilaremos únicamente la siguiente información:

### **A. Datos facilitados activamente por el usuario**

* **Registro en las aplicaciones SaaS (Firebase Auth/Cloudflare):**  
  * *Opción Correo/Contraseña:* Dirección de correo electrónico y contraseña (no relacionado con la persona, dependiendo del SaaS)  
  * *Opción Proveedor Externo (Google Sign-In / OAuth):* Si decides registrarte o iniciar sesión con tu cuenta de Google, recibimos únicamente la información básica de tu perfil público que este proveedor nos facilita (correo electrónico, nombre de pila y, en su caso, logo de perfil). Estamos eliminando recientemente nuestro uso de Firebase y el inicio de sesión con Google para evitar participar en el incentivo al uso de Google.  
* **Suscripción a la Newsletter (Brevo):** Correo electrónico. En caso de cambio de proveedor, notificaremos a los usuarios.  
* **Formularios de contacto y soporte (Mailform):** Correo electrónico o nombre de pila y cualquier información que decidas incluir voluntariamente en tu consulta. Usamos un servicio propio llamado Mailform, alojado en Cloudflare los cuales proveen almacenamiento y distribucion web y reenvio de tu consulta a nuestro correo así como verificación captcha.  


### **B. Datos de navegación e infraestructura técnica**

* **Datos técnicos de red y servidores:** El Titular **no registra, almacena ni visualiza las direcciones IP** de los usuarios de forma activa ni las asocia a sus identidades. Cualquier procesamiento transitorio de la dirección IP se realiza de manera automatizada y a nivel estrictamente técnico por los proveedores de infraestructura (Cloudflare, Vercel, Firebase, Brevo) con la única finalidad de enrutar el tráfico de Internet de forma segura, mitigar ataques de denegación de servicio (DDoS) y prevenir accesos fraudulentos a los servidores.  
* **Medición anónima de visitas (stats.inled.es):** Usamos una analítica propia, sin cookies y sin rastreadores de terceros. La medición básica no guarda nada en tu dispositivo: en el servidor se calcula un hash SHA-256 de la IP y del User-Agent con una sal secreta distinta cada día. No se almacena la IP ni el User-Agent completo y no se te puede seguir de un día para otro; solo sirve para contar visitantes y sesiones de forma agregada.
* **Medición unificada sin asociacion a personas fisicas (solo si aceptas):** Si aceptas el aviso de privacidad, guardamos un identificador aleatorio en `localStorage` (`_k`) y otro de sesión en `sessionStorage` (`_s`) para distinguir visitas y dar cifras más exactas. Basicamente, para calcular la cifra de "visitantes únicos" y diferenciarlo de "número d evisitas", esta última conteada con la medición previa al consentimiento. Básicamente es unificar visitas bajo un unico visitante, por que un unico visitante puede recargar una web varias veces. De todas maneras, no contienen datos personales y puedes borrarlos en cualquier momento desde [stats.inled.es/mis-datos](https://stats.inled.es/mis-datos).

Puedes consultar el detalle técnico y tus derechos en la [política de privacidad de stats.inled.es](https://stats.inled.es/privacidad).

### **C. Almacenamiento de datos no personales**

En determinados subdominios o herramientas de software, almacenamos datos técnicos, configuraciones o variables que son las mínimas necesarias para el funcionamiento del producto. No recopilamos información para fines publicitarios ni cualquier otro fin que no sea el funcionamiento objeto del producto. Básicamente, si proveemos un servicio ficticio de listas de la compra, almacenaremos cifrados con tu contraseña los productos que añades y esos datos se descrifrarán en tu navegador. Este casos e aplica a aquellos servicios que lo ofrezcan, como Forms. Puedes consultar el informe técnico de cada servicio o dirigirte a nuestro correo o formulario de contacto.

## **3\. FINALIDAD Y BASE LEGAL DEL TRATAMIENTO**

Tratamos lo que la ley dice que son "tus datos personales" (aún que no sepamos quien eres) basándonos en las siguientes legitimaciones legales y con las finalidades descritas a continuación:

| Finalidad del Tratamiento | Datos Utilizados | Base Legal (Legitimación) |
| :---- | :---- | :---- |
| **Prestación de servicios (SaaS) que almacenen datos para funcionamiento:** Realizar la actividad del software que el usuario utiliza. Se procura cifrar estos datos en los casos en los que el servicio se identifica como tal | Email, derivado de contraseña (no contraseña) | **Ejecución de un contrato** (Aceptación de las Condiciones de Uso de la plataforma gratuita). |
| **Soporte técnico y atención al usuario:** Responder a tus consultas de ayuda o resolver incidencias de acceso a las aplicaciones. | Email, nombre de pila y el contenido de tu mensaje de soporte. | **Interés legítimo** del Titular para ofrecer respuesta al mensaje del Usuario |
| **Envío de boletines (Newsletter):** Remisión de novedades de las herramientas, actualizaciones de software o lanzamientos del ecosistema **Inled Group** o **TEA Friendly**. | Correo electrónico (enviado a través de **Brevo**). | **Consentimiento expreso** del usuario (otorgado mediante marcación activa del checkbox de suscripción). |
| **Medición anónima de visitas:** Contar visitas, sesiones, páginas y eventos de forma agregada para entender qué contenido funciona y mejorar el sitio. | Hash diario de IP y User-Agent calculado en el servidor; no se guarda la IP. | **Interés legítimo** del Titular (art. 6.1.f RGPD) en conocer el uso agregado de sus webs. |
| **Medición completa:** Reconocer visitas repetidas para diferenciar entre "visitas" y "visitantes unicos" | Identificador aleatorio en `localStorage` y de sesión en `sessionStorage`, solo tras aceptar el aviso. | **Consentimiento expreso** del usuario (art. 6.1.a RGPD), revocable en cualquier momento. |
| **Seguridad de la infraestructura:** Garantizar la integridad de los servidores y evitar accesos automatizados maliciosos. | Lea la política de los proveedores de servicio utilizados por Inled Group. | **Interés legítimo de los prestadores de infraestructura** |

## **4\. CONSERVACIÓN DE LOS DATOS**

Los datos personales se conservarán únicamente durante el tiempo estrictamente necesario para cumplir con las finalidades para las que fueron recabados, o mientras no retires tu consentimiento:

* **Datos de la cuenta gratuita (SaaS):** Se conservan mientras decidas mantener activa tu cuenta de usuario. Puedes solicitar la eliminación de tu cuenta y todos sus datos asociados en cualquier momento desde tu panel o escribiendo un correo electrónico. Igualmente, podemos eliminar tu cuenta o desactivar el servicio.  
* **Datos de suscripción a Newsletters (Brevo):** Se conservan de manera indefinida hasta que utilices el enlace de "Darse de baja" incluido al pie de cada correo o nos solicites la eliminación directa de tu suscripción. Gestionado por Brevo.  
* **Datos analíticos (stats.inled.es):** Se conservan mientras la web siga dada de alta en el panel, hasta que se acabe el usage de Cloudflare o tiremos abajo el servicio. Puedes borrar en el acto tus páginas vistas, sesiones y eventos desde [stats.inled.es/mis-datos](https://stats.inled.es/mis-datos) usando tu código anónimo. Los datos agregados que ya no permiten identificar a una persona pueden conservarse para estadísticas históricas o podemos eliminarlo si tiramos el sistema.

## **5\. DESTINATARIOS Y TRANSFERENCIAS DE DATOS (PROVEEDORES)**

Para dar soporte técnico a nuestras herramientas gratuitas, confiamos la infraestructura de datos a proveedores líderes del sector tecnológico que garantizan los estándares del RGPD:

1. **Google Cloud / Firebase:** Utilizado para gestionar la autenticación de usuarios (tanto correo/contraseña como Google Sign-In) y las bases de datos de tus herramientas. Google almacena los datos en servidores de la Unión Europea y, para transferencias internacionales secundarias, aplica Cláusulas Contractuales Tipo (SCC) aprobadas por la Comisión Europea.  
2. **Cloudflare, Inc.:** Proveedor de CDN, alojamiento web estatico, procesamiento de solicitudes (workers) e informacion, seguridad contra bots y almacenamiento distribuido (**Cloudflare KV** y **Cloudflare D1**). También aloja la analítica propia de stats.inled.es. Trata de forma segura el tráfico técnico web de acuerdo con el marco del *Data Privacy Framework* y las SCC.  
3. **Brevo (Sendinblue SAS):** Plataforma europea con sede en Francia para la gestión de envíos de boletines y correos transaccionales automáticos. Todo el almacenamiento se procesa íntegramente dentro de la Unión Europea.

La analítica es propia, no utilizamos Google Analytics y Microsoft Clarity fue dado de baja recientemente tras meses de dejacion de uso.

## **6\. CLÁUSULA ESPECIAL DE EXCLUSIÓN PARA SITIOS Y PRODUCTOS PRIVADOS**

El Titular comercializa y distribuye de forma activa herramientas y aplicaciones del ecosistema **Inled Group** cuyo pilar fundamental y propuesta de valor es el **respeto absoluto a la privacidad del usuario**.

Por ello, se establece de manera explícita que:

* **En todas aquellas secciones de la web, subdominios, herramientas o aplicaciones SaaS que se anuncien de forma clara y explícita bajo la etiqueta "Sin rastreo", "Privado" o "Privacy-Focused", los datos que fueren almacenados en caso de que el servicio cuente con almacenamiento por nuestra parte serán anónimos, cifrados y en base a zero-knowledge**  
* En dichos entornos privados, el almacenamiento en bases de datos se limitará estrictamente a aquella funcionalidad técnica que ofrece el servicio.
* En caso de que el sitio ofrezca servicios sin subida de datos a la nube, se respeta dicha clausula y únicamente se ejecutarán las analíticas anónimas de tráfico sin capacidad de ver tu input de datos y aquellas analiticas solo se ejecutarán en la landing del sitio a excepción de aquellos sitios antiguos que no hayamos cambiado o que la IA que lso programe no haya corregido

## **7\. DERECHOS DEL USUARIO (DERECHOS ARCO+)**

Como usuario del Sitio Web, el RGPD te otorga los siguientes derechos, que puedes ejercitar de forma gratuita enviando un correo electrónico a **contacto@inled.es** o usando nuestros cómodos formularios de desistimiento automatizados:

* **Derecho de Acceso, Rectificación o Supresión ("al olvido")** de tu cuenta y tus datos. Para los datos de analítica puedes borrarlos al instante y cómodamente en [stats.inled.es/mis-datos](https://stats.inled.es/mis-datos), la página ya explica como.  
* **Derecho de Oposición y Limitación** del tratamiento en casos específicos. En ese caso deberás escribirnos antes de utilizar el servicio ya que una vez utilizado no podremos encontrar y asociar datos a ti.  
* **Derecho a la Portabilidad** de tus datos en un formato estándar, lo cual ejecutas eliminándolos, ya que NO podemos aportarte datos sobre ti por que no sabemos quien eres.  
* **Derecho a revocar tu consentimiento** para envíos de newsletter en cualquier momento o para cualquier servicio dandote de baja borrando la cuenta.

Si consideras que tus datos (supuestamente se considera que recopilamos cosas personales) no se están tratando correctamente, puedes presentar una reclamación ante la **Agencia Española de Protección de Datos (AEPD)** en su sede electrónica: [https://www.aepd.es](https://www.aepd.es) para que nos denuncien, nos manden a la quiebra y me endeude de por vida para pagar las multas millonarias de la aepd :)


## **9\. MODIFICACIONES DE LA POLÍTICA DE PRIVACIDAD**

El Titular se reserva el derecho a modificar este documento para adaptarlo a cambios en la infraestructura de las herramientas de software o a actualizaciones normativas. Se avisará de cambios sustanciales a través de las webs oficiales o por correo en caso de cambios en la newsletter.
