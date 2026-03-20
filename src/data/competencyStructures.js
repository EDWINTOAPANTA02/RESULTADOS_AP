// Competency Structures for UPEC Careers
export const competencyStructures = {
  'car-14': { // Computación
    components: [
      {
        id: 'comp-1', name: 'Desarrollo de Software', code: 'DS',
        subcomponents: [
          { id: 'sub-1', name: 'Lógica de Programación', code: 'LP', topics: [
            { id: 'topic-1', name: 'Estructuras de Control', operationalDefinition: 'Capacidad para implementar estructuras condicionales e iterativas de manera eficiente' },
            { id: 'topic-2', name: 'Algoritmos Básicos', operationalDefinition: 'Habilidad para diseñar y codificar algoritmos de búsqueda y ordenamiento' }
          ]},
          { id: 'sub-2', name: 'Estructuras de Datos', code: 'ED', topics: [
            { id: 'topic-3', name: 'Listas y Arreglos', operationalDefinition: 'Dominio en el manejo de estructuras de datos lineales' },
            { id: 'topic-4', name: 'Árboles y Grafos', operationalDefinition: 'Capacidad para implementar y manipular estructuras jerárquicas' }
          ]},
          { id: 'sub-3', name: 'Arquitectura de Software', code: 'AS', topics: [
            { id: 'topic-5', name: 'Patrones de Diseño', operationalDefinition: 'Aplicación de patrones arquitectónicos en soluciones de software' },
            { id: 'topic-6', name: 'Principios SOLID', operationalDefinition: 'Implementación de principios de diseño orientado a objetos' }
          ]}
        ]
      },
      {
        id: 'comp-2', name: 'Infraestructura Tecnológica', code: 'IT',
        subcomponents: [
          { id: 'sub-4', name: 'Redes de Computadoras', code: 'RC', topics: [
            { id: 'topic-7', name: 'Modelo OSI', operationalDefinition: 'Comprensión de las capas del modelo de interconexión' },
            { id: 'topic-8', name: 'Protocolos TCP/IP', operationalDefinition: 'Configuración y análisis de protocolos de red' }
          ]},
          { id: 'sub-5', name: 'Gestión de Bases de Datos', code: 'GBD', topics: [
            { id: 'topic-9', name: 'Modelado Relacional', operationalDefinition: 'Diseño de esquemas de bases de datos normalizadas' },
            { id: 'topic-10', name: 'SQL Avanzado', operationalDefinition: 'Optimización de consultas y procedimientos almacenados' }
          ]},
          { id: 'sub-6', name: 'Fundamentos de Cloud', code: 'FC', topics: [
            { id: 'topic-11', name: 'Servicios en la Nube', operationalDefinition: 'Comprensión de modelos IaaS, PaaS y SaaS' },
            { id: 'topic-12', name: 'Virtualización', operationalDefinition: 'Implementación de entornos virtualizados' }
          ]}
        ]
      },
      {
        id: 'comp-3', name: 'Análisis de Sistemas', code: 'ANS',
        subcomponents: [
          { id: 'sub-7', name: 'Análisis de Requerimientos', code: 'AR', topics: [
            { id: 'topic-13', name: 'Levantamiento de Información', operationalDefinition: 'Técnicas para identificar necesidades del usuario' },
            { id: 'topic-14', name: 'Especificación de Requisitos', operationalDefinition: 'Documentación formal de requerimientos funcionales' }
          ]},
          { id: 'sub-8', name: 'Modelado de Sistemas', code: 'MS', topics: [
            { id: 'topic-15', name: 'UML', operationalDefinition: 'Creación de diagramas de casos de uso y clases' },
            { id: 'topic-16', name: 'Modelado de Procesos', operationalDefinition: 'Representación de flujos de trabajo con BPMN' }
          ]},
          { id: 'sub-9', name: 'Estrategias de Pruebas', code: 'EP', topics: [
            { id: 'topic-17', name: 'Pruebas Unitarias', operationalDefinition: 'Diseño de casos de prueba a nivel de componente' },
            { id: 'topic-18', name: 'Pruebas de Integración', operationalDefinition: 'Validación de interacciones entre módulos' }
          ]}
        ]
      }
    ]
  },

  // Enfermería (car-4)
  'car-4': {
    components: [
      {
        id: 'comp-enf-1',
        name: 'Cuidado Clínico',
        code: 'CC',
        subcomponents: [
          {
            id: 'sub-enf-1',
            name: 'Valoración de Enfermería',
            code: 'VE',
            topics: [
              { id: 'topic-enf-1', name: 'Signos Vitales', operationalDefinition: 'Medición e interpretación de signos vitales' },
              { id: 'topic-enf-2', name: 'Examen Físico', operationalDefinition: 'Técnicas de valoración física del paciente' }
            ]
          },
          {
            id: 'sub-enf-2',
            name: 'Administración de Medicamentos',
            code: 'AM',
            topics: [
              { id: 'topic-enf-3', name: 'Vías de Administración', operationalDefinition: 'Técnicas de administración de fármacos' },
              { id: 'topic-enf-4', name: 'Cálculo de Dosis', operationalDefinition: 'Cálculo preciso de dosis medicamentosas' }
            ]
          },
          {
            id: 'sub-enf-3',
            name: 'Procedimientos Básicos',
            code: 'PB',
            topics: [
              { id: 'topic-enf-5', name: 'Curaciones', operationalDefinition: 'Técnicas de curación de heridas' },
              { id: 'topic-enf-6', name: 'Control de Infecciones', operationalDefinition: 'Medidas de bioseguridad y asepsia' }
            ]
          }
        ]
      },
      {
        id: 'comp-enf-2',
        name: 'Gestión del Cuidado',
        code: 'GC',
        subcomponents: [
          {
            id: 'sub-enf-4',
            name: 'Proceso de Enfermería',
            code: 'PE',
            topics: [
              { id: 'topic-enf-7', name: 'Diagnósticos NANDA', operationalDefinition: 'Formulación de diagnósticos de enfermería' },
              { id: 'topic-enf-8', name: 'Planificación del Cuidado', operationalDefinition: 'Diseño de planes de cuidado individualizados' }
            ]
          },
          {
            id: 'sub-enf-5',
            name: 'Seguridad del Paciente',
            code: 'SP',
            topics: [
              { id: 'topic-enf-9', name: 'Prevención de Caídas', operationalDefinition: 'Medidas de seguridad hospitalaria' },
              { id: 'topic-enf-10', name: 'Identificación de Riesgos', operationalDefinition: 'Detección de factores de riesgo' }
            ]
          },
          {
            id: 'sub-enf-6',
            name: 'Documentación Clínica',
            code: 'DC',
            topics: [
              { id: 'topic-enf-11', name: 'Registros de Enfermería', operationalDefinition: 'Documentación precisa de intervenciones' },
              { id: 'topic-enf-12', name: 'Informes de Turno', operationalDefinition: 'Comunicación efectiva entre turnos' }
            ]
          }
        ]
      },
      {
        id: 'comp-enf-3',
        name: 'Educación para la Salud',
        code: 'ES',
        subcomponents: [
          {
            id: 'sub-enf-7',
            name: 'Promoción de la Salud',
            code: 'PS',
            topics: [
              { id: 'topic-enf-13', name: 'Prevención de Enfermedades', operationalDefinition: 'Estrategias de prevención primaria' },
              { id: 'topic-enf-14', name: 'Inmunizaciones', operationalDefinition: 'Esquemas de vacunación' }
            ]
          },
          {
            id: 'sub-enf-8',
            name: 'Educación al Paciente',
            code: 'EP',
            topics: [
              { id: 'topic-enf-15', name: 'Autocuidado', operationalDefinition: 'Enseñanza de prácticas de autocuidado' },
              { id: 'topic-enf-16', name: 'Manejo de Enfermedades Crónicas', operationalDefinition: 'Educación sobre control de patologías crónicas' }
            ]
          },
          {
            id: 'sub-enf-9',
            name: 'Salud Comunitaria',
            code: 'SC',
            topics: [
              { id: 'topic-enf-17', name: 'Diagnóstico Comunitario', operationalDefinition: 'Identificación de necesidades de salud poblacional' },
              { id: 'topic-enf-18', name: 'Atención Primaria', operationalDefinition: 'Intervenciones en el primer nivel de atención' }
            ]
          }
        ]
      }
    ]
  },

  // Turismo (car-16)
  'car-16': {
    components: [
      {
        id: 'comp-tur-1',
        name: 'Gestión de Servicios Turísticos',
        code: 'GST',
        subcomponents: [
          {
            id: 'sub-tur-1',
            name: 'Operación de Agencias',
            code: 'OA',
            topics: [
              { id: 'topic-tur-1', name: 'Paquetes Turísticos', operationalDefinition: 'Diseño y comercialización de productos turísticos' },
              { id: 'topic-tur-2', name: 'Reservas y Ventas', operationalDefinition: 'Gestión de sistemas de reservas y atención al cliente' }
            ]
          },
          {
            id: 'sub-tur-2',
            name: 'Hotelería',
            code: 'HOT',
            topics: [
              { id: 'topic-tur-3', name: 'Gestión de Alojamiento', operationalDefinition: 'Administración de establecimientos hoteleros' },
              { id: 'topic-tur-4', name: 'Calidad en Servicios', operationalDefinition: 'Estándares de calidad en hospitalidad' }
            ]
          },
          {
            id: 'sub-tur-3',
            name: 'Gastronomía',
            code: 'GAS',
            topics: [
              { id: 'topic-tur-5', name: 'Servicio de Alimentos', operationalDefinition: 'Gestión de restaurantes y servicios gastronómicos' },
              { id: 'topic-tur-6', name: 'Cocina Regional', operationalDefinition: 'Conocimiento de gastronomía local y tradicional' }
            ]
          }
        ]
      },
      {
        id: 'comp-tur-2',
        name: 'Patrimonio y Cultura',
        code: 'PC',
        subcomponents: [
          {
            id: 'sub-tur-4',
            name: 'Patrimonio Cultural',
            code: 'PCU',
            topics: [
              { id: 'topic-tur-7', name: 'Sitios Históricos', operationalDefinition: 'Interpretación y gestión de patrimonio histórico' },
              { id: 'topic-tur-8', name: 'Cultura Local', operationalDefinition: 'Valoración de tradiciones y costumbres' }
            ]
          },
          {
            id: 'sub-tur-5',
            name: 'Patrimonio Natural',
            code: 'PNA',
            topics: [
              { id: 'topic-tur-9', name: 'Áreas Protegidas', operationalDefinition: 'Gestión de espacios naturales protegidos' },
              { id: 'topic-tur-10', name: 'Ecoturismo', operationalDefinition: 'Principios de turismo sostenible' }
            ]
          },
          {
            id: 'sub-tur-6',
            name: 'Guianza Turística',
            code: 'GUI',
            topics: [
              { id: 'topic-tur-11', name: 'Técnicas de Guianza', operationalDefinition: 'Conducción de grupos turísticos' },
              { id: 'topic-tur-12', name: 'Interpretación Ambiental', operationalDefinition: 'Educación ambiental para visitantes' }
            ]
          }
        ]
      },
      {
        id: 'comp-tur-3',
        name: 'Marketing Turístico',
        code: 'MT',
        subcomponents: [
          {
            id: 'sub-tur-7',
            name: 'Promoción Turística',
            code: 'PT',
            topics: [
              { id: 'topic-tur-13', name: 'Marketing Digital', operationalDefinition: 'Estrategias de promoción en medios digitales' },
              { id: 'topic-tur-14', name: 'Branding de Destinos', operationalDefinition: 'Creación de marca para destinos turísticos' }
            ]
          },
          {
            id: 'sub-tur-8',
            name: 'Investigación de Mercados',
            code: 'IM',
            topics: [
              { id: 'topic-tur-15', name: 'Análisis de Demanda', operationalDefinition: 'Estudio de perfiles de turistas' },
              { id: 'topic-tur-16', name: 'Tendencias Turísticas', operationalDefinition: 'Identificación de nuevas tendencias del sector' }
            ]
          },
          {
            id: 'sub-tur-9',
            name: 'Planificación Turística',
            code: 'PLT',
            topics: [
              { id: 'topic-tur-17', name: 'Desarrollo de Destinos', operationalDefinition: 'Planificación estratégica de destinos' },
              { id: 'topic-tur-18', name: 'Sostenibilidad', operationalDefinition: 'Gestión sostenible del turismo' }
            ]
          }
        ]
      }
    ]
  }
};

export const getComponentsByCareer = (careerId) => {
  return competencyStructures[careerId]?.components || [];
};

export const getSubcomponentsByComponent = (careerId, componentId) => {
  const components = competencyStructures[careerId]?.components || [];
  const component = components.find(c => c.id === componentId);
  return component?.subcomponents || [];
};

export const getTopicsBySubcomponent = (careerId, subcomponentId) => {
  const components = competencyStructures[careerId]?.components || [];
  for (const component of components) {
    const subcomponent = component.subcomponents.find(s => s.id === subcomponentId);
    if (subcomponent) return subcomponent.topics || [];
  }
  return [];
};

export default competencyStructures;
