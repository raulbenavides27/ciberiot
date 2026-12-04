# CiberIoT IA — Maquetado y definición inicial

**Versión:** 0.1  
**Rama:** `proyecto-ciberiot-ia`  
**Estado:** prototipo visual y definición preliminar; no hay integraciones reales ni publicaciones activas.

## Objetivo
Proponer un centro de operaciones para recibir newsletters y fuentes de información, convertirlas en borradores editoriales, generar videos y preparar publicaciones para LinkedIn, Instagram, Facebook y YouTube.

## Módulos del portal
1. **Resumen:** métricas, estado del flujo editorial y tareas pendientes.
2. **Bandeja de entrada:** vista de mensajes recibidos desde una casilla de prueba; lectura, búsqueda y análisis.
3. **Contenido y publicaciones:** borradores generados con IA, edición, revisión, aprobación y programación.
4. **Estudio de videos:** dos formatos iniciales: video de alrededor de 60 segundos desde newsletter y clip de alrededor de 30 segundos desde noticias.
5. **Programa semanal:** selección de noticias y preparación de un video recopilatorio para YouTube.
6. **Calendario editorial:** planificación por canal y fecha.
7. **Fuentes y suscripciones:** registro de newsletters, medios y feeds.
8. **Canales conectados:** estado de autorización de LinkedIn, Meta y YouTube.
9. **Usuarios y permisos:** gestión de roles.
10. **Configuración IA:** selección de proveedores, modelos, plantillas y parámetros.

## Flujo editorial propuesto
```text
Casilla de prueba / RSS
        |
        v
Recepción y almacenamiento del mensaje
        |
        v
Extracción de texto, enlaces y adjuntos
        |
        v
IA: idioma, tema, relevancia, resumen y hechos
        |
        v
Revisión editorial y creación de borradores
        |------------------------|
        v                        v
Publicación LinkedIn       Guion audiovisual
                                 |
                                 v
                         Voz + imágenes + subtítulos
                                 |
                    |------------|-------------|
                    v            v             v
                 Meta         Video 60s    Programa semanal
                              30s           YouTube
```

**Regla recomendada para la primera versión:** no publicar automáticamente contenido generado por IA sin aprobación humana. Mantener trazabilidad de la fuente y guardar quién aprobó cada pieza.

## Casilla de correo: alternativa de diseño
- Crear una casilla de prueba exclusiva para newsletters, no usar inicialmente la casilla personal de un colaborador.
- Outlook/Microsoft 365: preferir Microsoft Graph con autorización OAuth de la cuenta o buzón de prueba, sujeto a permisos del tenant.
- IMAP: alternativa solo si el proveedor lo habilita y la autenticación es segura.
- La bandeja del portal sería una vista de trabajo que consulta y presenta mensajes de Outlook; no pretende reemplazar Outlook.
- No guardar contraseñas de correo en el frontend. Los tokens y secretos deben mantenerse en backend/gestor de secretos.
- Para pruebas, limitarse a correos de fuentes autorizadas y evitar datos personales o información confidencial.

## Herramientas candidatas por función
| Función | Opción a evaluar | Alternativa / observación |
|---|---|---|
| Orquestación | n8n autoalojado | Flujos propios; requiere servidor, respaldos y mantenimiento |
| Lectura de Outlook | Microsoft Graph | IMAP si el proveedor y las políticas lo permiten |
| Análisis, traducción y redacción | OpenAI API | Ollama/modelo local; comparar calidad y capacidad de hardware |
| Voz sintética | ElevenLabs | TTS local o del sistema; validar español y licencia |
| Composición de video | Creatomate | FFmpeg + plantillas propias; requiere más desarrollo |
| Publicación social | APIs oficiales LinkedIn y Meta | Herramienta de programación externa si la API/permisos no resultan viables |
| YouTube | YouTube Data API | Carga manual asistida como primera etapa |

Estas son opciones para investigar, no integraciones aprobadas. Los planes gratuitos, límites, precios, políticas y permisos de API deben verificarse antes de comprometer una solución. La prioridad es software gratuito/autoalojado; cualquier API comercial se evaluará por costo real y necesidad.

## Decisiones que quedan abiertas
- Casilla de prueba y titular/autorización de la cuenta.
- Fuentes iniciales, frecuencia y criterios de selección.
- Qué secciones de una newsletter se procesan y cuáles se descartan.
- Quién revisa y aprueba cada tipo de publicación.
- Duración definitiva del programa semanal.
- Voz, idioma, proporciones de video y plantillas visuales.
- Permisos disponibles para APIs de LinkedIn, Meta y YouTube.
- Infraestructura para alojar n8n, backend, base de datos y archivos multimedia.

## Alcance de este maquetado
La interfaz funciona como demostración local/estática: navegación, filtros, botones de ejemplo y datos ficticios. No recibe correo real, no llama a modelos IA, no crea archivos de video, no autentica usuarios y no publica en redes. Esas capacidades requieren backend, credenciales, pruebas y autorización.
