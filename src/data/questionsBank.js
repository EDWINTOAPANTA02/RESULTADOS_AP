// Banco completo de preguntas para todas las carreras
export const questionsBankComputacion = [
  // Computación - Componente 1: Desarrollo de Software
  { componentId: 'comp-1', subcomponentId: 'sub-1', topicId: 'topic-1', question: '¿Cuál es la estructura de control más eficiente para validar múltiples condiciones excluyentes?', options: ['if-else anidados', 'switch-case', 'operador ternario múltiple', 'bucle while con break'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-1', subcomponentId: 'sub-1', topicId: 'topic-1', question: '¿Cuál es la diferencia principal entre while y do-while?', options: ['No hay diferencia', 'do-while ejecuta al menos una vez', 'while es más rápido', 'do-while no existe'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-1', subcomponentId: 'sub-1', topicId: 'topic-2', question: 'En un algoritmo de búsqueda binaria, ¿cuál es la complejidad temporal en el peor caso?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-1', subcomponentId: 'sub-1', topicId: 'topic-2', question: '¿Cuál es el algoritmo de ordenamiento más eficiente en promedio?', options: ['Bubble Sort', 'Quick Sort', 'Selection Sort', 'Insertion Sort'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-1', subcomponentId: 'sub-2', topicId: 'topic-3', question: '¿Qué estructura de datos es más eficiente para implementar una cola FIFO?', options: ['Array', 'Lista enlazada', 'Árbol binario', 'Hash table'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-1', subcomponentId: 'sub-2', topicId: 'topic-3', question: '¿Qué operación tiene complejidad O(1) en un array?', options: ['Búsqueda', 'Inserción al final', 'Acceso por índice', 'Ordenamiento'], correctAnswer: 2, difficulty: 'medium' },
  { componentId: 'comp-1', subcomponentId: 'sub-2', topicId: 'topic-4', question: 'En un árbol binario de búsqueda balanceado, ¿cuál es la altura máxima con n nodos?', options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], correctAnswer: 1, difficulty: 'hard' },
  { componentId: 'comp-1', subcomponentId: 'sub-3', topicId: 'topic-5', question: '¿Qué patrón de diseño se utiliza para crear una única instancia de una clase?', options: ['Factory', 'Singleton', 'Observer', 'Strategy'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-1', subcomponentId: 'sub-3', topicId: 'topic-6', question: '¿Cuál principio SOLID establece que una clase debe tener una sola razón para cambiar?', options: ['Open/Closed', 'Liskov Substitution', 'Single Responsibility', 'Dependency Inversion'], correctAnswer: 2, difficulty: 'medium' },
  
  // Componente 2: Infraestructura
  { componentId: 'comp-2', subcomponentId: 'sub-4', topicId: 'topic-7', question: '¿En qué capa del modelo OSI opera el protocolo HTTP?', options: ['Capa de Transporte', 'Capa de Red', 'Capa de Aplicación', 'Capa de Sesión'], correctAnswer: 2, difficulty: 'easy' },
  { componentId: 'comp-2', subcomponentId: 'sub-4', topicId: 'topic-8', question: '¿Qué protocolo de la capa de transporte garantiza la entrega ordenada de paquetes?', options: ['UDP', 'TCP', 'ICMP', 'ARP'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-2', subcomponentId: 'sub-5', topicId: 'topic-9', question: '¿Qué forma normal elimina las dependencias transitivas?', options: ['1FN', '2FN', '3FN', 'FNBC'], correctAnswer: 2, difficulty: 'medium' },
  { componentId: 'comp-2', subcomponentId: 'sub-5', topicId: 'topic-10', question: '¿Qué cláusula SQL se utiliza para optimizar consultas con múltiples tablas?', options: ['WHERE', 'JOIN', 'GROUP BY', 'HAVING'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-2', subcomponentId: 'sub-6', topicId: 'topic-11', question: '¿Qué modelo de servicio en la nube proporciona infraestructura virtualizada?', options: ['SaaS', 'PaaS', 'IaaS', 'FaaS'], correctAnswer: 2, difficulty: 'easy' },
  { componentId: 'comp-2', subcomponentId: 'sub-6', topicId: 'topic-12', question: '¿Qué tecnología permite ejecutar múltiples sistemas operativos en un solo servidor físico?', options: ['Contenedores', 'Virtualización', 'Clustering', 'Load Balancing'], correctAnswer: 1, difficulty: 'easy' },
  
  // Componente 3: Análisis de Sistemas
  { componentId: 'comp-3', subcomponentId: 'sub-7', topicId: 'topic-13', question: '¿Qué técnica de levantamiento de información es más efectiva para requisitos complejos?', options: ['Cuestionarios', 'Entrevistas', 'Observación', 'Prototipos'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-3', subcomponentId: 'sub-7', topicId: 'topic-14', question: '¿Qué documento especifica los requisitos funcionales de un sistema?', options: ['Plan de proyecto', 'SRS', 'Manual de usuario', 'Diagrama de clases'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-3', subcomponentId: 'sub-8', topicId: 'topic-15', question: '¿Qué diagrama UML muestra la interacción entre actores y sistema?', options: ['Diagrama de clases', 'Diagrama de secuencia', 'Diagrama de casos de uso', 'Diagrama de actividades'], correctAnswer: 2, difficulty: 'easy' },
  { componentId: 'comp-3', subcomponentId: 'sub-8', topicId: 'topic-16', question: '¿Qué notación se utiliza para modelar procesos de negocio?', options: ['UML', 'BPMN', 'ERD', 'DFD'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-3', subcomponentId: 'sub-9', topicId: 'topic-17', question: '¿Qué tipo de prueba verifica el funcionamiento de un módulo aislado?', options: ['Prueba de integración', 'Prueba unitaria', 'Prueba de sistema', 'Prueba de aceptación'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-3', subcomponentId: 'sub-9', topicId: 'topic-18', question: '¿Qué prueba valida la interacción entre diferentes módulos del sistema?', options: ['Prueba unitaria', 'Prueba de integración', 'Prueba de regresión', 'Prueba de carga'], correctAnswer: 1, difficulty: 'easy' }
];

export const questionsBankTurismo = [
  // Turismo - Componente 1: Gestión de Servicios Turísticos
  { componentId: 'comp-tur-1', subcomponentId: 'sub-tur-1', topicId: 'topic-tur-1', question: '¿Qué elementos debe incluir un paquete turístico completo?', options: ['Solo transporte', 'Transporte, alojamiento y actividades', 'Solo alojamiento', 'Solo guía turístico'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-tur-1', subcomponentId: 'sub-tur-1', topicId: 'topic-tur-2', question: '¿Qué sistema es más utilizado para reservas de vuelos internacionales?', options: ['Excel', 'GDS (Amadeus, Sabre)', 'Email', 'Teléfono'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-tur-1', subcomponentId: 'sub-tur-2', topicId: 'topic-tur-3', question: '¿Cuál es la diferencia entre hotel y hostal?', options: ['No hay diferencia', 'El hotel ofrece más servicios', 'El hostal es más caro', 'El hotel no tiene habitaciones'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-tur-1', subcomponentId: 'sub-tur-2', topicId: 'topic-tur-4', question: '¿Qué significa el término "check-in" en hotelería?', options: ['Salida del hotel', 'Registro de entrada', 'Servicio de habitación', 'Limpieza'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-tur-1', subcomponentId: 'sub-tur-3', topicId: 'topic-tur-5', question: '¿Qué tipo de servicio es "à la carte"?', options: ['Buffet', 'Menú del día', 'Platos individuales del menú', 'Comida rápida'], correctAnswer: 2, difficulty: 'easy' },
  { componentId: 'comp-tur-1', subcomponentId: 'sub-tur-3', topicId: 'topic-tur-6', question: '¿Qué es la gastronomía fusión?', options: ['Comida rápida', 'Mezcla de tradiciones culinarias', 'Solo comida local', 'Comida internacional'], correctAnswer: 1, difficulty: 'medium' },
  
  // Componente 2: Patrimonio y Cultura
  { componentId: 'comp-tur-2', subcomponentId: 'sub-tur-4', topicId: 'topic-tur-7', question: '¿Qué organización declara los sitios Patrimonio de la Humanidad?', options: ['ONU', 'UNESCO', 'OEA', 'OMT'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-tur-2', subcomponentId: 'sub-tur-4', topicId: 'topic-tur-8', question: '¿Qué es el patrimonio intangible?', options: ['Edificios históricos', 'Tradiciones y costumbres', 'Monumentos', 'Museos'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-tur-2', subcomponentId: 'sub-tur-5', topicId: 'topic-tur-9', question: '¿Qué es un área protegida?', options: ['Zona urbana', 'Espacio natural conservado', 'Centro comercial', 'Aeropuerto'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-tur-2', subcomponentId: 'sub-tur-5', topicId: 'topic-tur-10', question: '¿Qué principio es fundamental en el ecoturismo?', options: ['Máxima ganancia', 'Sostenibilidad ambiental', 'Turismo masivo', 'Construcción intensiva'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-tur-2', subcomponentId: 'sub-tur-6', topicId: 'topic-tur-11', question: '¿Cuál es la función principal de un guía turístico?', options: ['Vender souvenirs', 'Interpretar y educar', 'Conducir vehículos', 'Cocinar'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-tur-2', subcomponentId: 'sub-tur-6', topicId: 'topic-tur-12', question: '¿Qué es la interpretación ambiental?', options: ['Traducción de idiomas', 'Educación sobre el entorno natural', 'Construcción', 'Agricultura'], correctAnswer: 1, difficulty: 'medium' },
  
  // Componente 3: Marketing Turístico
  { componentId: 'comp-tur-3', subcomponentId: 'sub-tur-7', topicId: 'topic-tur-13', question: '¿Qué red social es más efectiva para promoción turística visual?', options: ['LinkedIn', 'Instagram', 'Twitter', 'TikTok'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-tur-3', subcomponentId: 'sub-tur-7', topicId: 'topic-tur-14', question: '¿Qué es el branding de un destino turístico?', options: ['Precio de paquetes', 'Identidad y posicionamiento', 'Número de hoteles', 'Clima'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-tur-3', subcomponentId: 'sub-tur-8', topicId: 'topic-tur-15', question: '¿Qué es la demanda turística?', options: ['Oferta de hoteles', 'Cantidad de turistas potenciales', 'Precio de vuelos', 'Número de guías'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-tur-3', subcomponentId: 'sub-tur-8', topicId: 'topic-tur-16', question: '¿Qué es el turismo experiencial?', options: ['Turismo barato', 'Vivencias auténticas', 'Solo hoteles', 'Turismo de negocios'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-tur-3', subcomponentId: 'sub-tur-9', topicId: 'topic-tur-17', question: '¿Qué es un plan de desarrollo turístico?', options: ['Lista de hoteles', 'Estrategia integral de crecimiento', 'Menú de restaurante', 'Horario de vuelos'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-tur-3', subcomponentId: 'sub-tur-9', topicId: 'topic-tur-18', question: '¿Qué significa turismo sostenible?', options: ['Turismo caro', 'Equilibrio económico, social y ambiental', 'Solo ecoturismo', 'Turismo de lujo'], correctAnswer: 1, difficulty: 'medium' }
];

export const questionsBankEnfermeria = [
  // Enfermería - Componente 1: Cuidado Clínico
  { componentId: 'comp-enf-1', subcomponentId: 'sub-enf-1', topicId: 'topic-enf-1', question: '¿Cuál es el rango normal de frecuencia cardíaca en adultos en reposo?', options: ['40-60 lpm', '60-100 lpm', '100-120 lpm', '120-140 lpm'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-enf-1', subcomponentId: 'sub-enf-1', topicId: 'topic-enf-2', question: '¿Qué signo vital se mide con un esfigmomanómetro?', options: ['Temperatura', 'Presión arterial', 'Frecuencia respiratoria', 'Pulso'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-enf-1', subcomponentId: 'sub-enf-2', topicId: 'topic-enf-3', question: '¿Cuál es la vía de administración más rápida para medicamentos de emergencia?', options: ['Oral', 'Intramuscular', 'Intravenosa', 'Subcutánea'], correctAnswer: 2, difficulty: 'medium' },
  { componentId: 'comp-enf-1', subcomponentId: 'sub-enf-2', topicId: 'topic-enf-4', question: '¿Qué significa "PRN" en una orden médica?', options: ['Por la noche', 'Según necesidad', 'Tres veces al día', 'Antes de comer'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-enf-1', subcomponentId: 'sub-enf-3', topicId: 'topic-enf-5', question: '¿Qué es la asepsia?', options: ['Limpieza básica', 'Ausencia de microorganismos', 'Desinfección', 'Esterilización'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-enf-1', subcomponentId: 'sub-enf-3', topicId: 'topic-enf-6', question: '¿Con qué frecuencia se debe cambiar un apósito limpio y seco?', options: ['Cada hora', 'Cada 24-48 horas', 'Cada semana', 'Nunca'], correctAnswer: 1, difficulty: 'easy' },
  
  // Componente 2: Gestión del Cuidado
  { componentId: 'comp-enf-2', subcomponentId: 'sub-enf-4', topicId: 'topic-enf-7', question: '¿Qué taxonomía se utiliza para diagnósticos de enfermería?', options: ['CIE-10', 'NANDA', 'DSM-5', 'CPT'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-enf-2', subcomponentId: 'sub-enf-4', topicId: 'topic-enf-8', question: '¿Cuántas fases tiene el proceso de enfermería?', options: ['3', '5', '7', '10'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-enf-2', subcomponentId: 'sub-enf-5', topicId: 'topic-enf-9', question: '¿Qué medida previene caídas en pacientes hospitalizados?', options: ['Sedación', 'Barandas elevadas', 'Aislamiento', 'Restricción total'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-enf-2', subcomponentId: 'sub-enf-5', topicId: 'topic-enf-10', question: '¿Qué es la bioseguridad?', options: ['Seguridad del edificio', 'Protección contra riesgos biológicos', 'Seguridad informática', 'Seguridad financiera'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-enf-2', subcomponentId: 'sub-enf-6', topicId: 'topic-enf-11', question: '¿Qué debe incluir un registro de enfermería?', options: ['Solo medicamentos', 'Valoración, intervención y evaluación', 'Solo diagnósticos', 'Solo signos vitales'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-enf-2', subcomponentId: 'sub-enf-6', topicId: 'topic-enf-12', question: '¿Cuándo se realiza el informe de turno?', options: ['Al inicio del turno', 'Al cambio de turno', 'Al final del día', 'Una vez por semana'], correctAnswer: 1, difficulty: 'easy' },
  
  // Componente 3: Educación para la Salud
  { componentId: 'comp-enf-3', subcomponentId: 'sub-enf-7', topicId: 'topic-enf-13', question: '¿Qué es la prevención primaria?', options: ['Tratamiento de enfermedades', 'Evitar que aparezca la enfermedad', 'Rehabilitación', 'Cirugía'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-enf-3', subcomponentId: 'sub-enf-7', topicId: 'topic-enf-14', question: '¿A qué edad se aplica la vacuna BCG?', options: ['Al nacer', '6 meses', '1 año', '5 años'], correctAnswer: 0, difficulty: 'easy' },
  { componentId: 'comp-enf-3', subcomponentId: 'sub-enf-8', topicId: 'topic-enf-15', question: '¿Qué es el autocuidado?', options: ['Cuidado médico', 'Acciones para mantener la propia salud', 'Cuidado de otros', 'Hospitalización'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-enf-3', subcomponentId: 'sub-enf-8', topicId: 'topic-enf-16', question: '¿Qué enfermedad crónica requiere control de glucosa?', options: ['Hipertensión', 'Diabetes', 'Asma', 'Artritis'], correctAnswer: 1, difficulty: 'easy' },
  { componentId: 'comp-enf-3', subcomponentId: 'sub-enf-9', topicId: 'topic-enf-17', question: '¿Qué es un diagnóstico comunitario?', options: ['Diagnóstico individual', 'Identificación de problemas de salud poblacional', 'Examen médico', 'Análisis de laboratorio'], correctAnswer: 1, difficulty: 'medium' },
  { componentId: 'comp-enf-3', subcomponentId: 'sub-enf-9', topicId: 'topic-enf-18', question: '¿Qué es la atención primaria de salud?', options: ['Hospitales especializados', 'Primer nivel de contacto con el sistema', 'Cirugía', 'Emergencias'], correctAnswer: 1, difficulty: 'easy' }
];

export default {
  'car-14': questionsBankComputacion,
  'car-16': questionsBankTurismo,
  'car-4': questionsBankEnfermeria
};
