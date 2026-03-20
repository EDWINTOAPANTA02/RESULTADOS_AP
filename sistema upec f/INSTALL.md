# 🚀 Guía de Instalación - UPEC Sistema de Evaluación por Competencias

## Requisitos Previos

- Node.js 16+ instalado
- npm o yarn
- Navegador web moderno (Chrome, Firefox, Edge, Safari)

## Pasos de Instalación

### 1. Instalar Dependencias

```bash
npm install
```

Este comando instalará todas las dependencias necesarias:
- React 18.2.0
- React DOM 18.2.0
- React Router DOM 6.20.0
- Vite 5.0.8
- @vitejs/plugin-react 4.2.1

### 2. Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

El sistema se iniciará en `http://localhost:3000`

### 3. Acceder al Sistema

Abre tu navegador y ve a `http://localhost:3000`

Serás redirigido automáticamente a la página de login.

## 🔐 Credenciales de Acceso

### Para probar cada rol, usa estas credenciales:

| Rol | Usuario | Contraseña | Descripción |
|-----|---------|------------|-------------|
| Administrador | `admin` | `admin123` | Gestión completa del sistema |
| Elaborador | `elaborador1` | `elab123` | Creación de preguntas |
| Validador | `validador1` | `valid123` | Validación de preguntas |
| Generador | `generador1` | `gen123` | Generación de exámenes |
| Estudiante | `estudiante1` | `est123` | Aplicación de exámenes |
| Visualizador | `visualizador1` | `vis123` | Analíticas y reportes |

## 📋 Verificación de Instalación

### 1. Verificar que el servidor está corriendo

Deberías ver en la consola:
```
VITE v5.0.8  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### 2. Verificar la página de login

- Logo de UPEC visible
- Formulario de login funcional
- Credenciales de prueba mostradas

### 3. Probar un login

1. Ingresa: `admin` / `admin123`
2. Deberías ser redirigido al Dashboard del Administrador
3. Verifica que el sidebar muestra las opciones correctas

## 🎨 Características Visuales

Al iniciar correctamente, deberías ver:

✅ Color verde UPEC (#006B3F) dominante
✅ Sidebar colapsable a la izquierda
✅ Header con nombre de usuario
✅ Botón de cambio de tema (claro/oscuro)
✅ Selector de idioma (ES/EN)
✅ Cards institucionales limpias
✅ Diseño responsive

## 🔧 Solución de Problemas

### Error: "Cannot find module"

```bash
rm -rf node_modules package-lock.json
npm install
```

### Puerto 3000 ocupado

Edita `vite.config.js` y cambia el puerto:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001  // Cambia a otro puerto
  }
})
```

### Página en blanco

1. Abre la consola del navegador (F12)
2. Verifica si hay errores
3. Asegúrate de que el servidor está corriendo
4. Limpia el caché del navegador (Ctrl+Shift+R)

## 📦 Construcción para Producción

### Generar build de producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

### Previsualizar build de producción

```bash
npm run preview
```

## 🧪 Pruebas Funcionales

### Flujo Completo de Prueba

1. **Login como Administrador**
   - Crear un nuevo usuario
   - Asignar un elaborador a Computación
   - Verificar en Auditoría

2. **Login como Elaborador**
   - Crear una nueva pregunta
   - Verificar límites y deadline
   - Ver estado pendiente

3. **Login como Validador**
   - Revisar pregunta pendiente
   - Aprobar con retroalimentación
   - Verificar cambio de estado

4. **Login como Generador**
   - Crear nuevo examen
   - Verificar 3 versiones generadas
   - Ver en lista de exámenes

5. **Login como Estudiante**
   - Ver examen disponible
   - Iniciar examen
   - Completar y enviar
   - Ver calificación

6. **Login como Visualizador**
   - Ver analíticas por competencias
   - Identificar brechas
   - Generar reportes

## 📱 Pruebas Responsive

Prueba el sistema en diferentes tamaños:

- Desktop: 1920x1080
- Laptop: 1366x768
- Tablet: 768x1024
- Mobile: 375x667

Usa las herramientas de desarrollador del navegador (F12 → Toggle Device Toolbar)

## 🌐 Cambio de Idioma

1. Click en el selector de idioma en el header
2. Selecciona ES (Español) o EN (English)
3. La interfaz cambiará automáticamente

## 🎨 Cambio de Tema

1. Click en el botón de tema (🌙/☀️) en el header
2. El tema cambiará entre claro y oscuro
3. La preferencia se guarda en localStorage

## ✅ Checklist de Funcionalidad

Verifica que todo funcione:

- [ ] Login con todos los roles
- [ ] Navegación entre páginas
- [ ] Creación de datos (usuarios, preguntas, exámenes)
- [ ] Validación de preguntas
- [ ] Generación de exámenes
- [ ] Aplicación de exámenes con temporizador
- [ ] Visualización de analíticas
- [ ] Cambio de tema
- [ ] Cambio de idioma
- [ ] Sidebar colapsable
- [ ] Logout funcional
- [ ] Rutas protegidas
- [ ] Auditoría registrando acciones

## 🎯 Datos Precargados

El sistema viene con datos de ejemplo:

- 1 Institución (UPEC)
- 2 Campus (Carchi, Cayambe)
- 4 Facultades
- 18 Carreras
- 9 Usuarios (1 por rol + extras)
- 20+ Preguntas aprobadas para Computación
- 1 Examen generado
- 3 Aplicaciones de examen completadas
- Estructura de competencias para Computación

## 📞 Soporte

Si encuentras algún problema:

1. Verifica que Node.js esté actualizado
2. Limpia node_modules y reinstala
3. Verifica la consola del navegador
4. Revisa que el puerto 3000 esté disponible

## 🎉 ¡Listo!

El sistema está completamente funcional y listo para usar.

Disfruta explorando todas las funcionalidades del Sistema de Evaluación por Competencias de UPEC.

---

**Universidad Politécnica Estatal del Carchi**
*Sistema de Evaluación por Competencias*
