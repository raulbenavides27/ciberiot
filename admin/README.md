# CiberIoT · Administración IA

Aplicación administrativa en Ionic + Angular, separada del sitio público.

## Acceso
- Desde el sitio público: enlace **Administración** en la navegación.
- Ruta prevista en hosting: `/admin/`.
- Acceso local de desarrollo: ejecutar la aplicación desde `admin/` y abrir la URL que informe Angular CLI.

## Desarrollo local
```bash
cd admin
npm install
npm start
```

## Estado actual
Esta entrega es una maqueta técnica navegable con datos ficticios y acciones simuladas. Incluye resumen, recepción/análisis de newsletters, publicaciones, producción audiovisual, programa semanal, fuentes, canales, usuarios/permisos y configuración IA.

El formulario de acceso es solo demostrativo y acepta cualquier correo con una contraseña de al menos cuatro caracteres. **No proporciona seguridad real**. No hay auto-registro público ni autenticación conectada. Antes de producción se debe implementar Firebase Authentication, proteger rutas y operaciones con reglas/roles del lado servidor o servicios confiables, y crear usuarios desde una función administrativa; ocultar el registro en la interfaz no es un control de seguridad.

## Firebase (siguiente etapa)
- Crear proyecto Firebase y configurar entornos.
- Integrar Firebase Authentication con alta de usuarios solo por administrador.
- Definir Firestore para fuentes, newsletters, análisis, publicaciones, proyectos audiovisuales, ediciones semanales, usuarios, roles y auditoría.
- Configurar Storage para recursos audiovisuales.
- No almacenar claves privadas ni secretos en el frontend.

## Publicación bajo /admin/
Compilar con base href `/admin/` y desplegar el contenido de `dist/admin/browser` en la carpeta pública `admin` del hosting. Configurar fallback/routing si se agregan rutas Angular adicionales.
