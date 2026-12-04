# Guía de operación y pruebas — CiberIoT IA

## 1. Objetivo de esta guía
Describir cómo se espera operar el portal y cómo probar cada etapa con datos ficticios antes de conectar servicios reales.

## 2. Recorrido por el portal
1. **Resumen:** revisar el estado general y las tareas pendientes.
2. **Bandeja de entrada:** seleccionar un mensaje de prueba, comprobar remitente, asunto, fecha y cuerpo.
3. **Análisis IA:** extraer temas, noticias, idioma, enlaces y puntos relevantes. El análisis no debe inventar datos.
4. **Contenido y publicaciones:** revisar el borrador, corregirlo, comprobar atribución y seleccionar canal.
5. **Estudio de videos:** seleccionar formato de 60 s o 30 s, construir guion, aprobar narración y validar recursos visuales.
6. **Programa semanal:** seleccionar noticias de la semana, ordenar segmentos y preparar guion final.
7. **Calendario:** revisar fechas y canales antes de programar.
8. **Usuarios y permisos:** probar cada rol y verificar que las acciones no autorizadas se bloqueen también en backend.

## 3. Pruebas iniciales sugeridas
| Prueba | Entrada | Resultado esperado |
|---|---|---|
| Correo en inglés | Newsletter de ejemplo | Detecta idioma y propone traducción/resumen |
| Correo mixto | Newsletter con noticias, eventos y sponsor | Clasifica secciones y permite descartar las no editoriales |
| Duplicado | Mismo correo recibido dos veces | No crea duplicados |
| Fuente sin enlace | Texto sin URL clara | Marca origen incompleto para revisión |
| Borrador | Texto de IA | Queda en revisión, no publicado |
| Rechazo | Aprobador rechaza borrador | No aparece como programable |
| Video 30 s | Una noticia aprobada | Guion breve con duración estimada y fuente |
| Video 60 s | Newsletter seleccionada | Guion narrativo basado en una selección del correo |
| Resumen semanal | Varias noticias aprobadas | Ordena y compone una edición con fuentes |
| Error de canal | Token expirado o sin permiso | Marca error y no informa publicación exitosa |

## 4. Flujo de aprobación recomendado
- IA genera borrador.
- Editor revisa exactitud, redacción, tono y fuente.
- Aprobador autoriza.
- Sistema programa o publica según política.
- Se almacena el ID externo, fecha, URL y resultado.
- Si falla, se registra error y se permite reintentar con control.

## 5. Criterios editoriales a definir
- Temas prioritarios: ciberseguridad OT/ICS, minería, energía eléctrica, industria, automatización y tecnología.
- Fuentes permitidas y fuentes excluidas.
- Tratamiento de cursos, eventos, publicidad y contenido patrocinado de newsletters.
- Cuándo traducir literalmente y cuándo resumir/adaptar.
- Tono de CiberIoT, extensión por red y uso de hashtags.
- Criterios de verificación de afirmaciones y cifras.
- Política de imágenes: material propio, licencia, atribución y autorización.
- Frecuencia máxima de publicaciones para evitar saturación.

## 6. Reglas de seguridad
- Utilizar buzón de práctica y credenciales de prueba.
- Activar MFA en cuentas y limitar permisos OAuth al mínimo necesario.
- No enviar contraseñas, tokens o secretos por correo ni incluirlos en Git.
- Separar desarrollo, pruebas y producción.
- Evitar enviar información confidencial a proveedores IA sin autorización.
- Mantener un registro de quién revisó y aprobó cada contenido.
- Nunca usar imágenes de newsletters sin verificar derechos de uso.

## 7. Secuencia de implementación por etapas
**Etapa A — Maquetado:** navegación, pantallas y datos ficticios.  
**Etapa B — Modelo y backend:** usuarios, roles, fuentes, mensajes, contenido y auditoría.  
**Etapa C — Casilla de prueba:** conexión de solo lectura y sincronización controlada.  
**Etapa D — IA de texto:** extracción, clasificación, traducción y borradores con revisión.  
**Etapa E — Publicación asistida:** conectar un canal de prueba, aprobar y publicar una pieza controlada.  
**Etapa F — Video:** guion, voz, recursos, composición y render.  
**Etapa G — Programa semanal:** recopilación, edición, aprobación y carga a YouTube.  
**Etapa H — Seguridad, costos y operación:** límites, monitoreo, respaldo, auditoría y documentación.

## 8. Pendientes para reunión o validación
- Confirmar casilla y autorización de prueba.
- Confirmar responsables de edición y aprobación.
- Seleccionar primeras fuentes y temáticas.
- Definir si se publica siempre con aprobación.
- Validar formato visual de los videos.
- Verificar permisos y requisitos de las APIs.
- Acordar alojamiento y presupuesto máximo.
