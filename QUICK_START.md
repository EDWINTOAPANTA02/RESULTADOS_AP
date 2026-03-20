# 🚀 INICIO RÁPIDO - SISTEMA UPEC

## ⚡ 3 Pasos para Iniciar

### 1️⃣ Instalar (si no lo has hecho)
```bash
npm install
```

### 2️⃣ Iniciar el servidor
```bash
npm run dev
```

### 3️⃣ Abrir en el navegador
```
http://localhost:3000
```

## 🔐 Credenciales Rápidas

```
Administrador:  admin / admin123
Elaborador:     elaborador1 / elab123
Validador:      validador1 / valid123
Generador:      generador1 / gen123
Estudiante:     estudiante1 / est123
Visualizador:   visualizador1 / vis123
```

## 🎯 Prueba Rápida (5 minutos)

### 1. Login como Administrador
- Usuario: `admin` / Contraseña: `admin123`
- Verás el dashboard con estadísticas
- Explora: Jerarquía, Usuarios, Asignaciones, Auditoría

### 2. Login como Elaborador
- Usuario: `elaborador1` / Contraseña: `elab123`
- Crea una nueva pregunta
- Selecciona: Carrera → Componente → Subcomponente → Tema
- Verás el límite de preguntas y deadline

### 3. Login como Validador
- Usuario: `validador1` / Contraseña: `valid123`
- Revisa preguntas pendientes
- Aprueba o rechaza con retroalimentación

### 4. Login como Generador
- Usuario: `generador1` / Contraseña: `gen123`
- Genera un nuevo examen
- Se crearán 3 versiones automáticamente

### 5. Login como Estudiante
- Usuario: `estudiante1` / Contraseña: `est123`
- Inicia un examen disponible
- Responde las preguntas
- Observa el temporizador
- Envía y ve tu calificación

### 6. Login como Visualizador
- Usuario: `visualizador1` / Contraseña: `vis123`
- Ve analíticas por competencias
- Identifica brechas
- Genera reportes

## 🎨 Características Visuales

- ✅ Color verde UPEC (#006B3F) dominante
- ✅ Sidebar colapsable (botón ←/→)
- ✅ Tema claro/oscuro (botón 🌙/☀️)
- ✅ Idioma ES/EN (selector en header)
- ✅ Logo UPEC en login y sidebar

## 📱 Prueba Responsive

Presiona `F12` → Click en el ícono de dispositivo móvil
Prueba en diferentes tamaños de pantalla

## 🔍 Explorar Datos

El sistema viene con datos precargados:
- 18 carreras reales de UPEC
- 20+ preguntas aprobadas
- 1 examen generado
- 3 estudiantes con exámenes completados
- Estructura completa de competencias

## ⚙️ Cambiar Configuración

### Cambiar Puerto
Edita `vite.config.js`:
```javascript
server: {
  port: 3001  // Cambia aquí
}
```

### Cambiar Tema por Defecto
El sistema recuerda tu preferencia en localStorage

### Cambiar Idioma por Defecto
Edita `src/contexts/LanguageContext.jsx`:
```javascript
const [language, setLanguage] = useState('en'); // Cambia 'es' a 'en'
```

## 🐛 Solución Rápida de Problemas

### Página en blanco
```bash
# Limpia caché
Ctrl + Shift + R (en el navegador)

# O reinstala
rm -rf node_modules package-lock.json
npm install
```

### Puerto ocupado
```bash
# Mata el proceso en puerto 3000
npx kill-port 3000

# O cambia el puerto en vite.config.js
```

### Error de módulos
```bash
npm install
```

## 📚 Documentación Completa

- `README.md` - Documentación completa del sistema
- `INSTALL.md` - Guía detallada de instalación
- `START.md` - Estado completo del sistema
- `CHECKLIST.md` - Verificación de funcionalidades

## 🎉 ¡Listo!

El sistema está **100% funcional** y listo para usar.

**Disfruta explorando el Sistema de Evaluación por Competencias de UPEC!**

---

💚 **Universidad Politécnica Estatal del Carchi**
