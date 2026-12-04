# Modelo de datos inicial — CiberIoT IA

Documento de diseño preliminar. Los nombres son orientativos y se pueden adaptar a la tecnología elegida.

## Convenciones
- Identificadores UUID.
- Fechas almacenadas en UTC y presentadas en zona horaria configurada (Chile continental, inicialmente).
- Estados mediante enums controlados.
- Toda entidad operativa incorpora `created_at`, `updated_at` y, cuando aplique, `created_by`.
- Los secretos no forman parte de estas tablas; usar variables de entorno o un gestor de secretos.

## Usuarios, roles y permisos

### users
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Identificador |
| full_name | varchar(160) | Nombre visible |
| email | varchar(255) unique | Correo de acceso |
| password_hash | varchar | Solo si se implementa autenticación propia; preferir proveedor de identidad |
| status | enum | invited, active, suspended |
| last_login_at | datetime nullable | Último acceso |
| created_at / updated_at | datetime | Auditoría |

### roles
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Identificador |
| code | varchar(40) unique | admin, editor, approver, viewer |
| name | varchar(80) | Nombre visible |
| description | text | Alcance del rol |

### permissions
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Identificador |
| code | varchar(80) unique | Ej. content.approve |
| description | text | Acción autorizada |

### user_roles / role_permissions
Tablas puente con claves foráneas, para permitir más de un rol por usuario y permisos configurables por rol.

**Roles iniciales**
- Administrador: usuarios, conexiones, fuentes, configuración y todas las operaciones.
- Editor: revisar bandeja, procesar contenido, editar borradores y preparar videos.
- Aprobador: aprobar/rechazar contenido y autorizar programación/publicación.
- Consulta: lectura de paneles, historial y publicaciones, sin modificar.

## Fuentes y correo

### mailboxes
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Buzón de prueba o productivo |
| provider | enum | microsoft_graph, imap |
| display_name | varchar(120) | Nombre de la casilla |
| address | varchar(255) | Dirección de correo |
| external_account_id | varchar nullable | ID externo, no secreto |
| status | enum | pending, connected, error, disabled |
| last_sync_at | datetime nullable | Última sincronización |

### sources
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Fuente |
| name | varchar(180) | Guarding Gears, medio, RSS, etc. |
| source_type | enum | newsletter, rss, website, manual |
| sender_or_url | varchar(500) | Remitente o URL |
| topics | json | Temáticas |
| language | varchar(10) | Idioma esperado |
| frequency | varchar(40) nullable | Frecuencia declarada |
| enabled | boolean | Activa/inactiva |
| mailbox_id | UUID FK nullable | Casilla de recepción |

### inbound_messages
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Mensaje interno |
| mailbox_id | UUID FK | Casilla receptora |
| source_id | UUID FK nullable | Fuente identificada |
| external_message_id | varchar(255) | ID del mensaje en proveedor |
| subject | varchar(500) | Asunto |
| sender | varchar(255) | Remitente |
| received_at | datetime | Recepción |
| body_text | longtext | Texto limpio |
| body_html_ref | varchar nullable | Referencia segura al HTML original |
| language_detected | varchar(10) | Idioma detectado |
| processing_status | enum | received, queued, processing, processed, failed, ignored |
| deduplication_key | varchar(255) unique | Evita procesar dos veces |

### message_attachments
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Adjunto |
| message_id | UUID FK | Mensaje |
| file_name | varchar(255) | Nombre original |
| mime_type | varchar(120) | Tipo |
| storage_key | varchar(500) | Ruta en almacenamiento |
| checksum | varchar(128) | Integridad |
| rights_status | enum | unknown, permitted, restricted, rejected |

## Análisis y contenido

### ai_runs
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Ejecución |
| entity_type | varchar(40) | message, article, video_script |
| entity_id | UUID | Entidad analizada |
| provider | varchar(80) | Proveedor |
| model | varchar(120) | Modelo |
| task | varchar(80) | classify, summarize, translate, draft |
| prompt_version | varchar(40) | Versión de instrucción |
| input_tokens / output_tokens | integer nullable | Métricas si están disponibles |
| status | enum | success, failed |
| result_json | json | Resultado estructurado |
| created_at | datetime | Fecha |

### content_items
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Contenido |
| source_message_id | UUID FK nullable | Mensaje origen |
| title | varchar(300) | Título editorial |
| summary | text | Resumen |
| body | longtext | Texto final |
| category | enum/string | OT, minería, energía, tecnología, etc. |
| language | varchar(10) | Idioma |
| source_url | varchar(1000) nullable | Enlace de origen |
| factual_check_status | enum | pending, checked, needs_review |
| editorial_status | enum | draft, review, approved, rejected, scheduled, published |
| created_by | UUID FK | Usuario |
| approved_by | UUID FK nullable | Aprobador |
| approved_at | datetime nullable | Fecha aprobación |

### content_versions
Versionado de título/cuerpo antes y después de edición humana, con `content_id`, `version_number`, `title`, `body`, `change_note`, `edited_by`, `created_at`.

## Publicación

### social_accounts
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Cuenta |
| platform | enum | linkedin, instagram, facebook, youtube |
| account_name | varchar(180) | Cuenta o página |
| external_account_id | varchar(255) | ID plataforma |
| connection_status | enum | pending, connected, expired, error |
| scopes | json | Permisos autorizados |
| token_secret_ref | varchar(255) | Referencia a secreto seguro, nunca token plano |

### publication_jobs
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Trabajo |
| content_id | UUID FK nullable | Contenido relacionado |
| video_id | UUID FK nullable | Video relacionado |
| social_account_id | UUID FK | Destino |
| caption | longtext | Texto adaptado al canal |
| scheduled_at | datetime nullable | Fecha programada |
| status | enum | draft, pending_approval, approved, scheduled, publishing, published, failed, cancelled |
| external_post_id | varchar(255) nullable | ID devuelto por plataforma |
| published_at | datetime nullable | Publicación real |
| error_message | text nullable | Error de publicación |

## Producción audiovisual

### video_projects
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Proyecto |
| title | varchar(250) | Nombre |
| format | enum | newsletter_60s, news_30s, weekly_show |
| target_duration_seconds | integer | Duración objetivo |
| aspect_ratio | enum | 16:9, 9:16, 1:1 |
| status | enum | script, review, voice, assembly, render, approved, published, failed |
| voice_provider | varchar(80) nullable | Motor de voz |
| template_id | UUID FK nullable | Plantilla |

### video_segments
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Segmento |
| video_project_id | UUID FK | Proyecto |
| order_index | integer | Orden |
| narration_text | text | Texto de locución |
| visual_asset_id | UUID FK nullable | Recurso visual |
| duration_seconds | integer | Duración estimada |
| subtitle_text | text | Subtítulo |

### media_assets
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Archivo |
| asset_type | enum | image, video, audio, subtitle, render |
| storage_key | varchar(500) | Ruta |
| origin | enum | supplied, licensed_stock, generated, owned |
| rights_status | enum | unknown, permitted, restricted, rejected |
| attribution | varchar(500) nullable | Atribución |
| checksum | varchar(128) | Integridad |

### weekly_editions
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID PK | Edición |
| week_start / week_end | date | Rango |
| title | varchar(250) | Título |
| video_project_id | UUID FK nullable | Video final |
| status | enum | collecting, editing, review, approved, scheduled, published |
| approved_by | UUID FK nullable | Aprobador |

### weekly_edition_items
Relación entre edición y noticias: `edition_id`, `content_id`, `order_index`, `intro_text`.

## Auditoría

### audit_logs
Registrar actor, acción, entidad, entidad_id, fecha, resultado y metadatos no sensibles. Auditar cambios de permisos, aprobación, publicación, cambios de configuración y conexiones.

## Relaciones principales
- Un buzón recibe muchos mensajes.
- Una fuente puede originar muchos mensajes.
- Un mensaje puede originar varios contenidos.
- Un contenido puede tener muchas versiones y trabajos de publicación.
- Un proyecto de video contiene segmentos y recursos multimedia.
- Una edición semanal reúne varios contenidos y puede generar un proyecto de video.
- Los usuarios se relacionan con roles y acciones de auditoría.

## Reglas de integridad y seguridad
1. No publicar sin estado aprobado, salvo que una política explícita futura lo permita.
2. Guardar fuente y URL original siempre que existan.
3. Deduplicar correos mediante ID externo y clave de contenido.
4. Verificar derechos de uso de imágenes, clips, audio y logotipos.
5. No almacenar tokens OAuth en tablas legibles ni en código frontend.
6. Aplicar permisos en backend, no solo ocultar botones en la interfaz.
7. Mantener historial de prompts/modelos y cambios humanos para trazabilidad.
8. Definir retención y borrado de correos y adjuntos antes de usar una casilla productiva.
