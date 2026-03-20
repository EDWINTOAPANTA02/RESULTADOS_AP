# UPEC - Sistema de Evaluación por Competencias

Sistema SaaS completo de evaluación académica basada en competencias para la Universidad Politécnica Estatal del Carchi.

## 🎯 Características Principales

- **Arquitectura Multi-tenant**: Institución → Campus → Facultad → Carrera → Estructura de Competencias
- **6 Roles Funcionales**: Administrador, Elaborador, Validador, Generador, Estudiante, Visualizador
- **Evaluación por Competencias**: Componente → Subcomponente → Tema → Definición Operacional → Pregunta
- **Sistema de Validación**: Flujo completo de creación, revisión y aprobación de preguntas
- **Generación de Exámenes**: 3 versiones aleatorias (A, B, C) con orden randomizado
- **Analíticas Avanzadas**: Medición de preparación profesional y brechas de competencias
- **Auditoría Completa**: Registro de todas las acciones del sistema
- **Temas Claro/Oscuro**: Soporte completo para modo oscuro
- **Multiidioma**: Español e Inglés

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

El sistema estará disponible en `http://localhost:3000`

### Producción

```bash
npm run build
npm run preview
```

## 👥 Credenciales de Prueba

### Administrador
- Usuario: `admin`
- Contraseña: `admin123`

### Elaborador
- Usuario: `elaborador1`
- Contraseña: `elab123`

### Validador
- Usuario: `validador1`
- Contraseña: `valid123`

### Generador de Exámenes
- Usuario: `generador1`
- Contraseña: `gen123`

### Estudiante
- Usuario: `estudiante1`
- Contraseña: `est123`

### Visualizador
- Usuario: `visualizador1`
- Contraseña: `vis123`

## 📚 Estructura del Proyecto

```
upec-platform/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Layout.jsx       # Layout principal con sidebar
│   │   └── ProtectedRoute.jsx
│   ├── contexts/            # Contextos de React
│   │   ├── AuthContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── LanguageContext.jsx
│   ├── data/                # Datos mock y estructuras
│   │   ├── mockDatabase.js
│   │   ├── competencyStructures.js
│   │   └── initialData.js
│   ├── pages/               # Páginas por rol
│   │   ├── admin/
│   │   ├── elaborator/
│   │   ├── validator/
│   │   ├── generator/
│   │   ├── student/
│   │   └── visualizer/
│   ├── styles/              # Estilos globales
│   ├── App.jsx              # Configuración de rutas
│   └── main.jsx             # Punto de entrada
├── public/
│   └── upec-logo.svg
└── package.json
```

## 🎨 Diseño

### Colores Institucionales
- **Primario**: #006B3F (Verde UPEC)
- **Secundario**: #FFD200 (Amarillo)
- **Neutros**: #FFFFFF, #F4F6F9, #002855

### Características de UI
- Sidebar fijo colapsable
- Header con información de usuario
- Cards institucionales limpias
- Tablas administrativas estructuradas
- Tooltips de ayuda
- Navegación breadcrumb
- Diseño responsive completo

## 📊 Módulos Funcionales

### 1. Administrador
- Gestión de jerarquía institucional
- Creación de usuarios
- Asignación de elaboradores, validadores y generadores
- Visualización de auditoría
- Analíticas globales

### 2. Elaborador
- Creación de preguntas por competencias
- Respeto de límites y fechas
- Visualización de retroalimentación
- Seguimiento de estado de preguntas

### 3. Validador
- Revisión de preguntas pendientes
- Aprobación/rechazo con retroalimentación obligatoria
- Filtrado por carrera y elaborador

### 4. Generador de Exámenes
- Selección de preguntas aprobadas
- Generación de 3 versiones aleatorias
- Configuración de duración y zona horaria

### 5. Estudiante
- Visualización de exámenes disponibles
- Aplicación de exámenes con temporizador
- Auto-guardado de respuestas
- Visualización de calificaciones

### 6. Visualizador
- Analíticas por competencias
- Identificación de brechas
- Indicador de preparación profesional
- Generación de reportes

## 🏗️ Arquitectura de Datos

### Jerarquía Institucional
```
Institución (UPEC)
└── Campus (Carchi, Cayambe)
    └── Facultad
        └── Carrera
            └── Estructura de Competencias
                ├── Componente
                │   └── Subcomponente
                │       └── Tema
                │           └── Definición Operacional
                │               └── Pregunta
```

### Carreras Incluidas

**Ciencias de la Salud y Ciencias de la Educación**
- Ciencias de la Actividad Física y Deporte
- Educación Básica
- Educación Inicial
- Enfermería
- Laboratorio Clínico
- Multimedia y Producción Audiovisual

**Comercio Internacional, Integración, Administración y Economía Empresarial**
- Administración de Empresas
- Administración Pública
- Comercio Exterior
- Contabilidad y Auditoría
- Logística y Transporte

**Industrias Agropecuarias y Ciencias Ambientales**
- Agropecuaria
- Alimentos
- Computación
- Medicina Veterinaria
- Turismo

## 🔒 Seguridad

- Autenticación basada en roles
- Rutas protegidas
- Aislamiento estricto de roles
- Validación de permisos
- Registro de auditoría completo

## 📱 Responsive Design

El sistema es completamente responsive y funciona en:
- Desktop (1920px+)
- Laptop (1366px+)
- Tablet (768px+)
- Mobile (320px+)

## 🌐 Internacionalización

Soporte para:
- Español (por defecto)
- Inglés

## 🎯 Flujos Principales

### Flujo de Preguntas
1. Administrador asigna elaborador a carrera
2. Elaborador crea preguntas por competencias
3. Validador revisa y aprueba/rechaza
4. Preguntas aprobadas disponibles para exámenes

### Flujo de Exámenes
1. Administrador asigna generador a carrera
2. Generador crea examen con preguntas aprobadas
3. Sistema genera 3 versiones aleatorias
4. Estudiantes aplican examen
5. Calificación automática
6. Analíticas disponibles para visualizador

## 📈 Analíticas

- Mejor estudiante por carrera
- Nota más baja y promedio general
- Rendimiento por componente
- Rendimiento por subcomponente
- Competencia más fuerte/débil
- Indicador de preparación profesional
- Mapa de brechas de competencias

## 🛠️ Tecnologías

- React 18
- React Router DOM 6
- Vite 5
- CSS Variables
- Context API
- LocalStorage para persistencia

## 📝 Notas Importantes

- Sistema 100% funcional con datos mock
- Simula comportamiento enterprise real
- Sin placeholders ni módulos incompletos
- Listo para demostración
- Preparado para integración con backend

## 🤝 Soporte

Para soporte o consultas sobre el sistema, contactar al equipo de desarrollo.

---

**Universidad Politécnica Estatal del Carchi**
*Sistema de Evaluación por Competencias - Versión 1.0.0*
