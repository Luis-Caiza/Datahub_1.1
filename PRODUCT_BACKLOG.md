# 📋 PRODUCT BACKLOG - DATA HUB ECUADOR

## 📊 Información del Proyecto

**Nombre del Proyecto**: Data Hub Ecuador - Plataforma de Análisis Socio-Económico  
**Product Owner**: [Nombre del PO]  
**Scrum Master**: [Nombre del SM]  
**Equipo de Desarrollo**: 4 personas  
**Duración Total**: 5 Sprints de 1 semana (5 semanas)  
**Metodología**: SCRUM con Vertical Slicing  
**Fecha de Inicio**: [Por definir]  
**Fecha de Finalización Estimada**: [Por definir]

---

## 🎯 Visión del Producto

Crear una plataforma web integral que permita a funcionarios públicos, investigadores y ciudadanos acceder, visualizar y analizar datos socio-económicos de Ecuador, incluyendo capacidades predictivas y prescriptivas para la toma de decisiones basadas en datos.

---

## 👥 Usuarios (Personas)

1. **Funcionario de Gobierno** - Necesita datos actualizados para tomar decisiones sobre políticas públicas
2. **Investigador Académico** - Requiere análisis históricos y predicciones para estudios
3. **Analista de Datos** - Busca exportar datos y realizar análisis personalizados
4. **Ciudadano Interesado** - Desea conocer indicadores socio-económicos de su región

---

## 📈 Épicas del Proyecto

Las siguientes épicas representan las áreas funcionales principales del producto. Cada épica se desarrollará siguiendo un enfoque de **Vertical Slicing**, donde en cada sprint se completa todas las capas técnicas (Frontend, Backend, ML Predictivo, ML Prescriptivo) para una épica específica.

### ÉPICA 1: Análisis Demográfico (Población)
**Descripción**: Proporcionar visualizaciones, análisis, predicciones y simulaciones sobre datos poblacionales de Ecuador  
**Valor de Negocio**: Alto - Datos fundamentales para planificación urbana y políticas sociales  
**Sprint Asignado**: Sprint 1  
**Story Points Totales**: 80 SP

### ÉPICA 2: Análisis Económico (PIB)
**Descripción**: Proveer análisis completo del PIB incluyendo evolución histórica, predicciones y simulaciones de políticas fiscales  
**Valor de Negocio**: Alto - Crítico para planificación económica nacional  
**Sprint Asignado**: Sprint 2  
**Story Points Totales**: 80 SP

### ÉPICA 3: Análisis de Indicadores Sociales
**Descripción**: Visualizar y analizar indicadores de pobreza, alfabetización, salud y educación  
**Valor de Negocio**: Alto - Esencial para programas de desarrollo social  
**Sprint Asignado**: Sprint 3  
**Story Points Totales**: 75 SP

### ÉPICA 4: Análisis de Empleo y Seguridad
**Descripción**: Proporcionar datos y análisis sobre desempleo, informalidad e índices de seguridad  
**Valor de Negocio**: Medio-Alto - Importante para políticas laborales y de seguridad  
**Sprint Asignado**: Sprint 4  
**Story Points Totales**: 70 SP

### ÉPICA 5: Experiencia de Usuario y Repositorio de Datos
**Descripción**: Mejorar autenticación, exportación de datos, optimización y refinamiento general de la plataforma  
**Valor de Negocio**: Medio - Mejora usabilidad y acceso a datos  
**Sprint Asignado**: Sprint 5  
**Story Points Totales**: 65 SP

---

## 📌 Regla Obligatoria para Todas las Historias de Usuario

Para este proyecto, las **tareas técnicas de cada HU deben planificarse desde cero**, aunque exista prototipo o código previo.

Cada historia debe incluir como minimo estas fases:

- [ ] Setup inicial (estructura, dependencias, configuracion de entorno)
- [ ] Modelado de datos y contratos API (tipos, validaciones, endpoints)
- [ ] Implementacion por capa (Frontend, Backend, Predictivo, Prescriptivo)
- [ ] Integracion end-to-end (conexion entre capas y manejo de errores)
- [ ] Pruebas (unitarias, integracion y validacion funcional)
- [ ] Documentacion tecnica y criterios de despliegue

Plantilla minima recomendada por HU:

- `F0.x` Frontend setup + UI base + integracion API + tests
- `B0.x` Backend setup + modelo + endpoint + validaciones + tests
- `P0.x` Pipeline predictivo desde datos crudos + entrenamiento + evaluacion + API
- `PR0.x` Modelo prescriptivo desde definicion de escenarios + simulacion + API

Esta regla aplica a **todas** las historias de usuario de todos los sprints.

---

## 📅 SPRINT 1: MÓDULO DE POBLACIÓN (Semana 1)

### 🎯 Sprint Goal
> "Entregar el módulo de análisis poblacional completo con visualizaciones interactivas, APIs funcionales, modelo de predicción demográfica y simulador de políticas, todo integrado y funcionando end-to-end"

### 📊 Composición del Sprint
- **Duración**: 5 días laborables (40 horas)
- **Story Points**: 80 SP
- **Épica**: ÉPICA 1 - Análisis Demográfico

---

### 📝 Historia de Usuario 1.1: Panel de KPIs de Población

**ID**: HU-001  
**Épica**: ÉPICA 1 - Análisis Demográfico  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como funcionario de gobierno,
Quiero visualizar los indicadores clave de población (total, crecimiento, densidad, urbano/rural)
Para tener una visión general rápida del estado demográfico del país
```

**Criterios de Aceptación**:
- [ ] Se muestran al menos 6 KPIs de población: total, tasa de crecimiento, densidad, % urbano, % rural, proporción hombres/mujeres
- [ ] Los KPIs se actualizan automáticamente según el año seleccionado (filtro de año)
- [ ] Se pueden filtrar por provincia (opcional, si no se selecciona muestra nivel nacional)
- [ ] Los datos provienen de la API backend `/api/population/kpis`
- [ ] Animación de números al cargar (countup effect)
- [ ] Indicadores visuales de tendencia (↑↓) comparando con año anterior
- [ ] Tiempo de carga < 2 segundos
- [ ] Responsive en mobile, tablet y desktop

**Tareas Técnicas**:

#### Frontend (Developer 1) - 21h
- [ ] **F1.1.1** - Configurar servicios API con Axios (interceptores, manejo de errores) - 2h
- [ ] **F1.1.2** - Crear interfaces TypeScript para PopulationKPI - 1h
- [ ] **F1.1.3** - Implementar servicio populationService.getKPIs() - 2h
- [ ] **F1.1.4** - Configurar React Query Provider en main.tsx - 1h
- [ ] **F1.1.5** - Refactorizar OverviewSection.tsx para usar useQuery - 3h
- [ ] **F1.1.6** - Implementar loading states con Skeletons - 2h
- [ ] **F1.1.7** - Implementar error handling con Alert component - 2h
- [ ] **F1.1.8** - Agregar animaciones con react-countup para números - 2h
- [ ] **F1.1.9** - Agregar indicadores de tendencia (iconos de flechas) - 2h
- [ ] **F1.1.10** - Tests unitarios de OverviewSection - 2h
- [ ] **F1.1.11** - Tests de integración con API mock - 2h

#### Backend (Developer 2) - 20h
- [ ] **B1.1.1** - Diseñar esquema de base de datos para Population (año, provincia, total, urbano, rural, densidad) - 2h
- [ ] **B1.1.2** - Crear modelo Sequelize/Prisma para Population - 2h
- [ ] **B1.1.3** - Crear seeder con datos reales del INEC (2010-2023) - 3h
- [ ] **B1.1.4** - Implementar endpoint GET /api/population/kpis con query params (year, province) - 3h
- [ ] **B1.1.5** - Implementar lógica de cálculo de KPIs (growth_rate, density, percentages) - 3h
- [ ] **B1.1.6** - Agregar validaciones de parámetros (year válido, provincia existente) - 2h
- [ ] **B1.1.7** - Documentar endpoint en Swagger/OpenAPI - 1h
- [ ] **B1.1.8** - Tests unitarios del servicio - 2h
- [ ] **B1.1.9** - Tests de integración del endpoint - 2h

#### Predictivo (Developer 3) - 8h
- [ ] **P1.1.1** - Descargar datos históricos de población del INEC (2010-2023) - 1h
- [ ] **P1.1.2** - Análisis exploratorio de datos (tendencias, estacionalidad) - 2h
- [ ] **P1.1.3** - Documentar estructura de datos en notebook - 2h
- [ ] **P1.1.4** - Preparar dataset limpio para entrenamiento - 2h
- [ ] **P1.1.5** - Validar calidad de datos (missing values, outliers) - 1h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR1.1.1** - Investigar políticas demográficas de Ecuador (migración, natalidad, urbanización) - 2h
- [ ] **PR1.1.2** - Documentar políticas y efectos esperados - 2h
- [ ] **PR1.1.3** - Definir parámetros de simulación (tasa migración, natalidad, urbanización) - 2h
- [ ] **PR1.1.4** - Diseñar estructura de input/output para simulaciones - 2h

**Definición de Done (DoD)**:
- [ ] Código en repositorio Git (branch features/population-kpis merged a develop)
- [ ] Code review completado por al menos 1 peer
- [ ] Tests unitarios pasando con cobertura > 80%
- [ ] Tests de integración pasando
- [ ] Documentación actualizada (README, API docs)
- [ ] Demo funcional en ambiente de desarrollo
- [ ] Sin errores críticos o bloqueantes

---

### 📝 Historia de Usuario 1.2: Gráficos de Evolución Histórica de Población

**ID**: HU-002  
**Épica**: ÉPICA 1 - Análisis Demográfico  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como investigador académico,
Quiero visualizar la evolución histórica de la población en gráficos interactivos (línea, barras)
Para analizar tendencias y patrones demográficos a lo largo del tiempo
```

**Criterios de Aceptación**:
- [ ] Gráfico de línea mostrando evolución poblacional (2010-2023)
- [ ] Gráfico de barras comparando población urbana vs rural por año
- [ ] Filtros por rango de años (inicio-fin) y provincia
- [ ] Tooltips informativos al pasar el mouse sobre los puntos
- [ ] Capacidad de exportar gráficos como PNG/SVG
- [ ] Leyendas claras y colores accesibles (WCAG AA)
- [ ] Los datos provienen de `/api/population/historical`
- [ ] Responsive y se adapta a diferentes tamaños de pantalla

**Tareas Técnicas**:

#### Frontend (Developer 1) - 18h
- [ ] **F1.2.1** - Crear interfaz HistoricalPopulation TypeScript - 1h
- [ ] **F1.2.2** - Implementar servicio populationService.getHistoricalData() - 2h
- [ ] **F1.2.3** - Crear componente PopulationLineChart con Recharts - 4h
- [ ] **F1.2.4** - Crear componente UrbanRuralBarChart con Recharts - 4h
- [ ] **F1.2.5** - Implementar filtros de rango de años (TimeSelector) - 3h
- [ ] **F1.2.6** - Integrar filtros con React Query (refetch on filter change) - 2h
- [ ] **F1.2.7** - Agregar funcionalidad de exportación de gráficos - 2h

#### Backend (Developer 2) - 16h
- [ ] **B1.2.1** - Implementar endpoint GET /api/population/historical - 3h
- [ ] **B1.2.2** - Agregar query params (start, end, province) con validaciones - 2h
- [ ] **B1.2.3** - Optimizar query con índices de base de datos - 2h
- [ ] **B1.2.4** - Implementar paginación si dataset es grande (>1000 registros) - 3h
- [ ] **B1.2.5** - Agregar caché con Redis para queries frecuentes (TTL: 1 hora) - 3h
- [ ] **B1.2.6** - Documentar endpoint en Swagger - 1h
- [ ] **B1.2.7** - Tests de endpoint - 2h

#### Predictivo (Developer 3) - 10h
- [ ] **P1.2.1** - Feature engineering: calcular tendencias, medias móviles - 3h
- [ ] **P1.2.2** - Analizar estacionalidad con descomposición de series temporales - 2h
- [ ] **P1.2.3** - Crear visualizaciones preliminares de tendencias - 2h
- [ ] **P1.2.4** - Documentar hallazgos en notebook Jupyter - 3h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR1.2.1** - Estudiar modelos de dinámica poblacional (Leslie Matrix, Lotka-Volterra) - 3h
- [ ] **PR1.2.2** - Implementar modelo base de crecimiento poblacional - 3h
- [ ] **PR1.2.3** - Validar modelo con datos históricos (2010-2020) - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 1.3: Mapa Interactivo de Densidad Poblacional

**ID**: HU-003  
**Épica**: ÉPICA 1 - Análisis Demográfico  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como funcionario de gobierno,
Quiero visualizar un mapa de Ecuador con la densidad poblacional por provincia
Para identificar geográficamente las áreas con mayor y menor concentración de habitantes
```

**Criterios de Aceptación**:
- [ ] Mapa de Ecuador con todas las provincias delimitadas
- [ ] Colores que representan densidad poblacional (escala de colores continua)
- [ ] Tooltip al pasar el mouse mostrando: nombre provincia, población total, densidad
- [ ] Filtro por año para ver evolución temporal
- [ ] Zoom y pan en el mapa
- [ ] Leyenda clara indicando la escala de colores
- [ ] Click en provincia para ver detalle
- [ ] Los datos provienen de `/api/population/by-province`

**Tareas Técnicas**:

#### Frontend (Developer 1) - 20h
- [ ] **F1.3.1** - Crear interfaz ProvincePopulation TypeScript - 1h
- [ ] **F1.3.2** - Implementar servicio populationService.getByProvince() - 2h
- [ ] **F1.3.3** - Cargar GeoJSON de Ecuador (provincias) desde public/data/ - 2h
- [ ] **F1.3.4** - Crear hook useEcuadorGeoJSON para manejar geometrías - 2h
- [ ] **F1.3.5** - Refactorizar EcuadorMap.tsx para usar datos reales de API - 4h
- [ ] **F1.3.6** - Implementar color scale según densidad (usando d3-scale) - 3h
- [ ] **F1.3.7** - Agregar tooltips con React Leaflet - 2h
- [ ] **F1.3.8** - Implementar filtro de año conectado al mapa - 2h
- [ ] **F1.3.9** - Tests de componente EcuadorMap - 2h

#### Backend (Developer 2) - 16h
- [ ] **B1.3.1** - Crear modelo de Provincias con geometrías - 2h
- [ ] **B1.3.2** - Importar shapefile de Ecuador a base de datos (PostGIS) - 3h
- [ ] **B1.3.3** - Implementar endpoint GET /api/population/by-province - 3h
- [ ] **B1.3.4** - Agregar parámetros de ordenamiento (sort by: total, density, growth_rate) - 2h
- [ ] **B1.3.5** - Optimizar queries geoespaciales - 2h
- [ ] **B1.3.6** - Documentar endpoint en Swagger - 1h
- [ ] **B1.3.7** - Tests de endpoint - 3h

#### Predictivo (Developer 3) - 8h
- [ ] **P1.3.1** - Preparar datasets por provincia (split nacional en subnacional) - 3h
- [ ] **P1.3.2** - Validar completitud de datos por provincia - 2h
- [ ] **P1.3.3** - Análisis de correlaciones entre provincias - 3h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR1.3.1** - Diseñar simulación de políticas de migración interna - 3h
- [ ] **PR1.3.2** - Implementar matriz de migración interprovincial - 3h
- [ ] **PR1.3.3** - Documentar supuestos de simulación - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 1.4: Predicción de Crecimiento Poblacional

**ID**: HU-004  
**Épica**: ÉPICA 1 - Análisis Demográfico  
**Prioridad**: Alta (Must Have)  
**Story Points**: 21 SP

**Historia de Usuario**:
```
Como analista de políticas públicas,
Quiero predecir el crecimiento poblacional para los próximos 5-10 años con intervalos de confianza
Para planificar inversiones en infraestructura y servicios públicos a futuro
```

**Criterios de Aceptación**:
- [ ] Predicción de población para horizonte seleccionable (1-10 años)
- [ ] Gráfico mostrando: datos históricos + predicción + intervalo de confianza (95%)
- [ ] Predicción a nivel nacional y por provincia
- [ ] Métricas del modelo visibles (RMSE, MAE, R²)
- [ ] Exportación de predicciones en CSV/Excel
- [ ] Actualización automática del modelo cada 3 meses
- [ ] Los datos provienen de `/api/predict/population` (servicio ML)
- [ ] Tiempo de predicción < 5 segundos

**Tareas Técnicas**:

#### Frontend (Developer 1) - 16h
- [ ] **F1.4.1** - Crear interfaz PopulationPrediction TypeScript - 1h
- [ ] **F1.4.2** - Crear servicio predictionService.predictPopulation() - 2h
- [ ] **F1.4.3** - Crear componente PredictionChart (histórico + futuro) - 4h
- [ ] **F1.4.4** - Implementar selector de horizonte temporal (slider 1-10 años) - 2h
- [ ] **F1.4.5** - Mostrar métricas del modelo (RMSE, MAE, R²) - 2h
- [ ] **F1.4.6** - Implementar exportación de predicciones - 2h
- [ ] **F1.4.7** - Tests de componente - 3h

#### Backend (Developer 2) - 12h
- [ ] **B1.4.1** - Crear endpoint proxy POST /api/predict/population - 2h
- [ ] **B1.4.2** - Implementar comunicación con servicio ML (HTTP client) - 3h
- [ ] **B1.4.3** - Agregar manejo de errores y timeouts (30s) - 2h
- [ ] **B1.4.4** - Implementar caché de predicciones (Redis, TTL: 1 día) - 2h
- [ ] **B1.4.5** - Logging de requests a ML service - 1h
- [ ] **B1.4.6** - Tests de endpoint proxy - 2h

#### Predictivo (Developer 3) - 30h ⭐ **ROL PRINCIPAL**
- [ ] **P1.4.1** - Preparar dataset final de entrenamiento (limpieza, normalización) - 3h
- [ ] **P1.4.2** - Split de datos: train (2010-2020), test (2021-2023) - 1h
- [ ] **P1.4.3** - Entrenar modelo ARIMA para serie temporal - 4h
- [ ] **P1.4.4** - Entrenar modelo Prophet (Facebook) para comparación - 4h
- [ ] **P1.4.5** - Evaluar modelos (RMSE, MAE, MAPE) y seleccionar mejor - 2h
- [ ] **P1.4.6** - Calcular intervalos de confianza (95%) - 2h
- [ ] **P1.4.7** - Exportar modelo entrenado (joblib/pickle) - 1h
- [ ] **P1.4.8** - Crear API Flask/FastAPI para servir predicciones - 4h
- [ ] **P1.4.9** - Endpoint POST /predict con params: province, horizon - 2h
- [ ] **P1.4.10** - Dockerizar servicio ML - 2h
- [ ] **P1.4.11** - Tests unitarios del modelo - 2h
- [ ] **P1.4.12** - Notebook documentado con análisis completo - 3h

#### Prescriptivo (Developer 4) - 6h
- [ ] **PR1.4.1** - Analizar sensibilidad de parámetros demográficos - 3h
- [ ] **PR1.4.2** - Documentar rangos válidos para simulaciones - 3h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 1.5: Simulador de Políticas Demográficas

**ID**: HU-005  
**Épica**: ÉPICA 1 - Análisis Demográfico  
**Prioridad**: Media (Should Have)  
**Story Points**: 20 SP

**Historia de Usuario**:
```
Como planificador urbano,
Quiero simular el impacto de diferentes políticas demográficas (migración, natalidad, urbanización)
Para evaluar escenarios futuros y tomar decisiones informadas sobre políticas públicas
```

**Criterios de Aceptación**:
- [ ] Selección de tipo de política: migración, natalidad, urbanización
- [ ] Ajuste de parámetros con sliders (ej: +15% migración, -5% natalidad)
- [ ] Gráfico comparativo: escenario base vs escenario simulado
- [ ] Horizonte temporal de simulación: 5-10 años
- [ ] Tabla con resultados numéricos año por año
- [ ] Exportación de resultados de simulación
- [ ] Los datos provienen de `/api/simulate/population` (servicio ML)
- [ ] Tiempo de simulación < 10 segundos

**Tareas Técnicas**:

#### Frontend (Developer 1) - 18h
- [ ] **F1.5.1** - Crear interfaz SimulationInput y SimulationResult TypeScript - 1h
- [ ] **F1.5.2** - Crear servicio simulationService.simulatePopulation() - 2h
- [ ] **F1.5.3** - Crear componente SimulationPanel con selección de política - 4h
- [ ] **F1.5.4** - Implementar sliders para ajuste de parámetros - 3h
- [ ] **F1.5.5** - Crear gráfico comparativo (base vs simulado) - 4h
- [ ] **F1.5.6** - Tabla de resultados numéricos - 2h
- [ ] **F1.5.7** - Tests de componente - 2h

#### Backend (Developer 2) - 12h
- [ ] **B1.5.1** - Crear endpoint proxy POST /api/simulate/population - 2h
- [ ] **B1.5.2** - Implementar comunicación con servicio ML prescriptivo - 3h
- [ ] **B1.5.3** - Validación de parámetros de simulación - 2h
- [ ] **B1.5.4** - Implementar caché de simulaciones (Redis) - 2h
- [ ] **B1.5.5** - Logging y monitoreo - 1h
- [ ] **B1.5.6** - Tests de endpoint - 2h

#### Predictivo (Developer 3) - 6h
- [ ] **P1.5.1** - Proporcionar datos históricos al equipo prescriptivo - 2h
- [ ] **P1.5.2** - Validar consistencia de simulaciones con predicciones - 2h
- [ ] **P1.5.3** - Documentar limitaciones de los modelos - 2h

#### Prescriptivo (Developer 4) - 30h ⭐ **ROL PRINCIPAL**
- [ ] **PR1.5.1** - Implementar simulador de política de migración (matriz de Leslie) - 6h
- [ ] **PR1.5.2** - Implementar simulador de política de natalidad - 5h
- [ ] **PR1.5.3** - Implementar simulador de urbanización - 5h
- [ ] **PR1.5.4** - Crear escenario base (sin intervención) - 2h
- [ ] **PR1.5.5** - Validar simuladores con datos históricos (back-testing) - 4h
- [ ] **PR1.5.6** - Crear API Flask/FastAPI para servir simulaciones - 4h
- [ ] **PR1.5.7** - Dockerizar servicio prescriptivo - 2h
- [ ] **PR1.5.8** - Notebook documentado con análisis de sensibilidad - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

## 📅 SPRINT 2: MÓDULO DE PIB (Semana 2)

### 🎯 Sprint Goal
> "Entregar el módulo de análisis económico (PIB) completo con visualizaciones interactivas, APIs funcionales, modelo de predicción económica y simulador de políticas fiscales, todo integrado y funcionando end-to-end"

### 📊 Composición del Sprint
- **Duración**: 5 días laborables (40 horas)
- **Story Points**: 80 SP
- **Épica**: ÉPICA 2 - Análisis Económico

---

### 📝 Historia de Usuario 2.1: Dashboard de Indicadores Económicos

**ID**: HU-006  
**Épica**: ÉPICA 2 - Análisis Económico  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como analista económico,
Quiero visualizar los indicadores clave del PIB (total, per cápita, crecimiento, por sector)
Para tener una visión general del desempeño económico del país
```

**Criterios de Aceptación**:
- [ ] KPIs: PIB total, PIB per cápita, tasa de crecimiento, inflación, balanza comercial
- [ ] Desglose del PIB por sector (primario, secundario, terciario)
- [ ] Comparación interanual y variación trimestral
- [ ] Filtros por año y trimestre
- [ ] Datos de `/api/economy/kpis`
- [ ] Animación de números y gráficos de tendencia
- [ ] Responsive

**Tareas Técnicas**:

#### Frontend (Developer 1) - 18h
- [ ] **F2.1.1** - Crear interfaces TypeScript para EconomyKPI - 1h
- [ ] **F2.1.2** - Implementar servicio economyService.getKPIs() - 2h
- [ ] **F2.1.3** - Crear componente EconomyOverview con KPICards - 4h
- [ ] **F2.1.4** - Implementar filtros de año y trimestre - 3h
- [ ] **F2.1.5** - Gráfico pie chart de PIB por sector - 4h
- [ ] **F2.1.6** - Indicadores de comparación (YoY, QoQ) - 2h
- [ ] **F2.1.7** - Tests de componente - 2h

#### Backend (Developer 2) - 18h
- [ ] **B2.1.1** - Diseñar esquema BD para Economy (PIB, sectores, trimestres) - 2h
- [ ] **B2.1.2** - Crear modelos Sequelize/Prisma - 2h
- [ ] **B2.1.3** - Seeder con datos del Banco Central del Ecuador (2010-2023) - 4h
- [ ] **B2.1.4** - Implementar endpoint GET /api/economy/kpis - 3h
- [ ] **B2.1.5** - Cálculos de KPIs derivados (per cápita, crecimiento) - 3h
- [ ] **B2.1.6** - Documentación Swagger - 1h
- [ ] **B2.1.7** - Tests de endpoint - 3h

#### Predictivo (Developer 3) - 8h
- [ ] **P2.1.1** - Descargar datos históricos de PIB del Banco Central - 2h
- [ ] **P2.1.2** - Análisis exploratorio de series económicas - 3h
- [ ] **P2.1.3** - Documentar estructura de datos económicos - 3h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR2.1.1** - Investigar políticas fiscales de Ecuador (impuestos, gasto público) - 3h
- [ ] **PR2.1.2** - Documentar políticas económicas y efectos - 3h
- [ ] **PR2.1.3** - Definir parámetros de simulación económica - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 2.2: Evolución Histórica del PIB

**ID**: HU-007  
**Épica**: ÉPICA 2 - Análisis Económico  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como investigador económico,
Quiero visualizar la evolución histórica del PIB con gráficos de línea y barras
Para identificar ciclos económicos, recesiones y períodos de crecimiento
```

**Criterios de Aceptación**:
- [ ] Gráfico de línea de evolución del PIB (2010-2023)
- [ ] Gráfico de barras de crecimiento anual (%)
- [ ] Marcadores de eventos importantes (recesión 2015-2016, pandemia 2020)
- [ ] Filtros por rango temporal y sector económico
- [ ] Tooltips con información detallada
- [ ] Datos de `/api/economy/historical`
- [ ] Exportación de gráficos

**Tareas Técnicas**:

#### Frontend (Developer 1) - 16h
- [ ] **F2.2.1** - Crear interfaz HistoricalEconomy TypeScript - 1h
- [ ] **F2.2.2** - Implementar servicio economyService.getHistorical() - 2h
- [ ] **F2.2.3** - Crear GDPLineChart con Recharts - 4h
- [ ] **F2.2.4** - Crear GDPGrowthBarChart - 4h
- [ ] **F2.2.5** - Agregar marcadores de eventos (ReferenceLine) - 2h
- [ ] **F2.2.6** - Implementar filtros de sector económico - 2h
- [ ] **F2.2.7** - Tests de componentes - 1h

#### Backend (Developer 2) - 14h
- [ ] **B2.2.1** - Implementar endpoint GET /api/economy/historical - 3h
- [ ] **B2.2.2** - Query params (start, end, sector) con validaciones - 2h
- [ ] **B2.2.3** - Optimización con índices y caché Redis - 3h
- [ ] **B2.2.4** - Calcular métricas derivadas (tasas de crecimiento) - 3h
- [ ] **B2.2.5** - Documentación Swagger - 1h
- [ ] **B2.2.6** - Tests de endpoint - 2h

#### Predictivo (Developer 3) - 10h
- [ ] **P2.2.1** - Feature engineering económico (tendencias, ciclos) - 4h
- [ ] **P2.2.2** - Análisis de correlación con variables externas (petróleo, remesas) - 3h
- [ ] **P2.2.3** - Documentar hallazgos en notebook - 3h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR2.2.1** - Estudiar modelos macroeconómicos (IS-LM, Solow) - 4h
- [ ] **PR2.2.2** - Implementar modelo base de crecimiento económico - 4h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 2.3: Análisis Sectorial del PIB

**ID**: HU-008  
**Épica**: ÉPICA 2 - Análisis Económico  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como funcionario de desarrollo productivo,
Quiero analizar la contribución de cada sector económico al PIB
Para identificar sectores estratégicos y oportunidades de desarrollo
```

**Criterios de Aceptación**:
- [ ] Gráfico de composición sectorial (pie/donut chart)
- [ ] Gráfico de evolución temporal por sector (stacked area chart)
- [ ] Tabla con ranking de sectores por contribución
- [ ] Filtro por año
- [ ] Comparación de estructura sectorial entre años
- [ ] Datos de `/api/economy/sectors`
- [ ] Exportación de datos sectoriales

**Tareas Técnicas**:

#### Frontend (Developer 1) - 18h
- [ ] **F2.3.1** - Crear interfaz SectorEconomy TypeScript - 1h
- [ ] **F2.3.2** - Implementar servicio economyService.getSectors() - 2h
- [ ] **F2.3.3** - Crear SectorCompositionChart (pie/donut) - 4h
- [ ] **F2.3.4** - Crear SectorEvolutionChart (stacked area) - 4h
- [ ] **F2.3.5** - Tabla de ranking de sectores con sorting - 3h
- [ ] **F2.3.6** - Comparador de años (side-by-side) - 2h
- [ ] **F2.3.7** - Tests de componentes - 2h

#### Backend (Developer 2) - 16h
- [ ] **B2.3.1** - Modelo de datos para Sectores Económicos - 2h
- [ ] **B2.3.2** - Seeder con clasificación CIIU (21 sectores) - 3h
- [ ] **B2.3.3** - Implementar endpoint GET /api/economy/sectors - 3h
- [ ] **B2.3.4** - Cálculos de porcentajes de contribución - 2h
- [ ] **B2.3.5** - Agregar caché Redis - 2h
- [ ] **B2.3.6** - Documentación Swagger - 1h
- [ ] **B2.3.7** - Tests de endpoint - 3h

#### Predictivo (Developer 3) - 8h
- [ ] **P2.3.1** - Análisis de datos sectoriales - 3h
- [ ] **P2.3.2** - Identificar sectores líderes y rezagados - 2h
- [ ] **P2.3.3** - Documentar insights sectoriales - 3h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR2.3.1** - Diseñar simulación de incentivos sectoriales - 4h
- [ ] **PR2.3.2** - Matriz input-output simplificada - 4h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 2.4: Predicción del PIB

**ID**: HU-009  
**Épica**: ÉPICA 2 - Análisis Económica  
**Prioridad**: Alta (Must Have)  
**Story Points**: 21 SP

**Historia de Usuario**:
```
Como planificador económico nacional,
Quiero predecir el PIB para los próximos 1-5 años con diferentes escenarios
Para planificar presupuestos y políticas económicas a mediano plazo
```

**Criterios de Aceptación**:
- [ ] Predicción de PIB con horizonte 1-5 años
- [ ] Tres escenarios: optimista, base, pesimista
- [ ] Intervalos de confianza (95%)
- [ ] Variables exógenas consideradas (precio petróleo, remesas)
- [ ] Métricas del modelo (RMSE, MAE, R²)
- [ ] Datos de `/api/predict/gdp`
- [ ] Tiempo de predicción < 10 segundos

**Tareas Técnicas**:

#### Frontend (Developer 1) - 16h
- [ ] **F2.4.1** - Crear interfaz GDPPrediction TypeScript - 1h
- [ ] **F2.4.2** - Implementar servicio predictionService.predictGDP() - 2h
- [ ] **F2.4.3** - Crear componente GDPPredictionChart (3 escenarios) - 5h
- [ ] **F2.4.4** - Selector de horizonte y variables exógenas - 3h
- [ ] **F2.4.5** - Panel de métricas del modelo - 2h
- [ ] **F2.4.6** - Exportación de predicciones - 1h
- [ ] **F2.4.7** - Tests de componente - 2h

#### Backend (Developer 2) - 12h
- [ ] **B2.4.1** - Endpoint proxy POST /api/predict/gdp - 2h
- [ ] **B2.4.2** - Comunicación con servicio ML - 3h
- [ ] **B2.4.3** - Manejo de timeout y errores - 2h
- [ ] **B2.4.4** - Caché de predicciones (Redis, TTL: 1 semana) - 2h
- [ ] **B2.4.5** - Logging especializado - 1h
- [ ] **B2.4.6** - Tests de endpoint - 2h

#### Predictivo (Developer 3) - 32h ⭐ **ROL PRINCIPAL**
- [ ] **P2.4.1** - Preparar dataset con variables exógenas (petróleo, remesas, tipo de cambio) - 4h
- [ ] **P2.4.2** - Feature engineering avanzado - 3h
- [ ] **P2.4.3** - Entrenar modelo SARIMAX (con variables exógenas) - 5h
- [ ] **P2.4.4** - Entrenar modelo LSTM (deep learning) - 5h
- [ ] **P2.4.5** - Ensemble de modelos (promedio ponderado) - 3h
- [ ] **P2.4.6** - Generar 3 escenarios (optimista, base, pesimista) - 3h
- [ ] **P2.4.7** - Validación cruzada y backtesting - 3h
- [ ] **P2.4.8** - Exportar modelos - 1h
- [ ] **P2.4.9** - API Flask/FastAPI para predicciones de PIB - 3h
- [ ] **P2.4.10** - Notebook documentado - 2h

#### Prescriptivo (Developer 4) - 6h
- [ ] **PR2.4.1** - Análisis de sensibilidad de parámetros económicos - 3h
- [ ] **PR2.4.2** - Validar consistencia con simulaciones - 3h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 2.5: Simulador de Políticas Fiscales

**ID**: HU-010  
**Épica**: ÉPICA 2 - Análisis Económico  
**Prioridad**: Media (Should Have)  
**Story Points**: 20 SP

**Historia de Usuario**:
```
Como ministro de economía,
Quiero simular el impacto de políticas fiscales (impuestos, gasto público, inversión)
Para evaluar efectos antes de implementar cambios en la política económica
```

**Criterios de Aceptación**:
- [ ] Tipos de política: aumento/reducción de impuestos, gasto público, inversión pública
- [ ] Ajuste de magnitud de política (% o monto)
- [ ] Simulación con multiplicadores fiscales
- [ ] Gráfico comparativo de PIB (base vs con política)
- [ ] Efectos en empleo, inflación, deuda pública
- [ ] Horizonte 1-5 años
- [ ] Datos de `/api/simulate/fiscal-policy`
- [ ] Tiempo de simulación < 15 segundos

**Tareas Técnicas**:

#### Frontend (Developer 1) - 18h
- [ ] **F2.5.1** - Crear interfaz FiscalPolicySimulation TypeScript - 1h
- [ ] **F2.5.2** - Implementar servicio simulationService.simulateFiscalPolicy() - 2h
- [ ] **F2.5.3** - Panel de selección de política fiscal - 4h
- [ ] **F2.5.4** - Sliders para ajuste de parámetros - 3h
- [ ] **F2.5.5** - Gráfico comparativo multi-variable - 4h
- [ ] **F2.5.6** - Tabla de impactos (PIB, empleo, inflación) - 2h
- [ ] **F2.5.7** - Tests de componente - 2h

#### Backend (Developer 2) - 12h
- [ ] **B2.5.1** - Endpoint proxy POST /api/simulate/fiscal-policy - 2h
- [ ] **B2.5.2** - Comunicación con servicio ML prescriptivo - 3h
- [ ] **B2.5.3** - Validación de parámetros de política - 2h
- [ ] **B2.5.4** - Caché de simulaciones - 2h
- [ ] **B2.5.5** - Logging y monitoreo - 1h
- [ ] **B2.5.6** - Tests de endpoint - 2h

#### Predictivo (Developer 3) - 6h
- [ ] **P2.5.1** - Proporcionar multiplicadores económicos estimados - 3h
- [ ] **P2.5.2** - Validar resultados de simulaciones - 3h

#### Prescriptivo (Developer 4) - 32h ⭐ **ROL PRINCIPAL**
- [ ] **PR2.5.1** - Implementar modelo IS-LM simplificado - 6h
- [ ] **PR2.5.2** - Calibrar multiplicadores fiscales (gasto, impuestos) - 4h
- [ ] **PR2.5.3** - Simulador de aumento/reducción de impuestos - 5h
- [ ] **PR2.5.4** - Simulador de gasto público - 5h
- [ ] **PR2.5.5** - Simulador de inversión pública - 5h
- [ ] **PR2.5.6** - Validación con casos históricos - 3h
- [ ] **PR2.5.7** - API Flask/FastAPI para simulaciones fiscales - 2h
- [ ] **PR2.5.8** - Notebook documentado con análisis - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

## 📅 SPRINT 3: MÓDULO DE INDICADORES SOCIALES (Semana 3)

### 🎯 Sprint Goal
> "Entregar el módulo de indicadores sociales (pobreza, alfabetización, salud, educación) completo con visualizaciones, APIs, predicciones y simulaciones de políticas sociales, todo integrado end-to-end"

### 📊 Composición del Sprint
- **Duración**: 5 días laborables (40 horas)
- **Story Points**: 75 SP
- **Épica**: ÉPICA 3 - Análisis de Indicadores Sociales

---

### 📝 Historia de Usuario 3.1: Dashboard de Indicadores de Pobreza

**ID**: HU-011  
**Épica**: ÉPICA 3 - Análisis de Indicadores Sociales  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como funcionario de desarrollo social,
Quiero visualizar indicadores de pobreza (extrema, moderada, coeficiente Gini, NBI)
Para evaluar la situación social del país y focalizar programas sociales
```

**Criterios de Aceptación**:
- [ ] KPIs: % pobreza extrema, % pobreza moderada, coeficiente Gini, NBI
- [ ] Desglose por área (urbano/rural) y región
- [ ] Comparación interanual
- [ ] Filtros por año y provincia
- [ ] Datos de `/api/social/poverty`
- [ ] Gráficos de tendencia
- [ ] Responsive

**Tareas Técnicas**:

#### Frontend (Developer 1) - 16h
- [ ] **F3.1.1** - Crear interfaces TypeScript para PovertyIndicators - 1h
- [ ] **F3.1.2** - Implementar servicio socialService.getPoverty() - 2h
- [ ] **F3.1.3** - Componente PovertyOverview con KPICards - 4h
- [ ] **F3.1.4** - Gráfico de tendencia de pobreza multidimensional - 3h
- [ ] **F3.1.5** - Desglose urbano/rural (bar chart) - 2h
- [ ] **F3.1.6** - Comparación interprovincial - 2h
- [ ] **F3.1.7** - Tests de componente - 2h

#### Backend (Developer 2) - 18h
- [ ] **B3.1.1** - Esquema BD para SocialIndicators (pobreza, NBI, Gini) - 2h
- [ ] **B3.1.2** - Modelos Sequelize/Prisma - 2h
- [ ] **B3.1.3** - Seeder con datos del INEC (ENEMDU) - 4h
- [ ] **B3.1.4** - Endpoint GET /api/social/poverty - 3h
- [ ] **B3.1.5** - Cálculos de indicadores derivados - 3h
- [ ] **B3.1.6** - Documentación Swagger - 1h
- [ ] **B3.1.7** - Tests de endpoint - 3h

#### Predictivo (Developer 3) - 8h
- [ ] **P3.1.1** - Descargar datos ENEMDU del INEC - 2h
- [ ] **P3.1.2** - Análisis exploratorio de indicadores sociales - 3h
- [ ] **P3.1.3** - Documentar estructura de datos sociales - 3h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR3.1.1** - Investigar programas sociales de Ecuador (BDH, bono de vivienda) - 3h
- [ ] **PR3.1.2** - Documentar políticas sociales y efectos esperados - 3h
- [ ] **PR3.1.3** - Definir parámetros para simulaciones sociales - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 3.2: Análisis de Alfabetización y Educación

**ID**: HU-012  
**Épica**: ÉPICA 3 - Análisis de Indicadores Sociales  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como especialista en educación,
Quiero visualizar tasas de alfabetización, cobertura educativa y deserción escolar
Para identificar brechas educativas y priorizar inversiones en el sector
```

**Criterios de Aceptación**:
- [ ] Tasa de alfabetización por grupo etario y género
- [ ] Cobertura educativa por nivel (inicial, básica, bachillerato, superior)
- [ ] Tasa de deserción escolar
- [ ] Años promedio de escolaridad
- [ ] Desglose por provincia y área (urbano/rural)
- [ ] Datos de `/api/social/education`
- [ ] Gráficos comparativos

**Tareas Técnicas**:

#### Frontend (Developer 1) - 16h
- [ ] **F3.2.1** - Crear interfaces TypeScript para EducationIndicators - 1h
- [ ] **F3.2.2** - Implementar servicio socialService.getEducation() - 2h
- [ ] **F3.2.3** - Componente de tasa de alfabetización por edad/género - 4h
- [ ] **F3.2.4** - Gráfico de cobertura por nivel educativo (stacked bar) - 3h
- [ ] **F3.2.5** - Indicador de deserción escolar (gauge chart) - 2h
- [ ] **F3.2.6** - Mapa de años de escolaridad por provincia - 2h
- [ ] **F3.2.7** - Tests de componentes - 2h

#### Backend (Developer 2) - 16h
- [ ] **B3.2.1** - Modelo de datos para Education - 2h
- [ ] **B3.2.2** - Seeder con datos del INEC y Ministerio de Educación - 4h
- [ ] **B3.2.3** - Endpoint GET /api/social/education - 3h
- [ ] **B3.2.4** - Cálculos de cobertura y deserción - 3h
- [ ] **B3.2.5** - Optimización y caché - 2h
- [ ] **B3.2.6** - Documentación Swagger - 1h
- [ ] **B3.2.7** - Tests de endpoint - 1h

#### Predictivo (Developer 3) - 10h
- [ ] **P3.2.1** - Análisis de correlación educación-pobreza - 3h
- [ ] **P3.2.2** - Feature engineering educativo - 3h
- [ ] **P3.2.3** - Documentar hallazgos - 4h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR3.2.1** - Investigar políticas educativas (becas, infraestructura) - 3h
- [ ] **PR3.2.2** - Modelar impacto de inversión educativa - 3h
- [ ] **PR3.2.3** - Documentar simulaciones educativas - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 3.3: Indicadores de Salud

**ID**: HU-013  
**Épica**: ÉPICA 3 - Análisis de Indicadores Sociales  
**Prioridad**: Media (Should Have)  
**Story Points**: 10 SP

**Historia de Usuario**:
```
Como analista de salud pública,
Quiero visualizar indicadores de salud (mortalidad infantil, esperanza de vida, cobertura de salud)
Para evaluar el estado del sistema de salud y priorizar intervenciones
```

**Criterios de Aceptación**:
- [ ] Tasa de mortalidad infantil
- [ ] Esperanza de vida al nacer (por género)
- [ ] Cobertura de seguro de salud
- [ ] Tasa de desnutrición infantil
- [ ] Desglose por provincia
- [ ] Datos de `/api/social/health`
- [ ] Gráficos de evolución temporal

**Tareas Técnicas**:

#### Frontend (Developer 1) - 14h
- [ ] **F3.3.1** - Crear interfaces TypeScript para HealthIndicators - 1h
- [ ] **F3.3.2** - Implementar servicio socialService.getHealth() - 2h
- [ ] **F3.3.3** - Componente de indicadores de salud - 4h
- [ ] **F3.3.4** - Gráfico de esperanza de vida (line chart con género) - 3h
- [ ] **F3.3.5** - Mapa de cobertura de salud - 2h
- [ ] **F3.3.6** - Tests de componentes - 2h

#### Backend (Developer 2) - 14h
- [ ] **B3.3.1** - Modelo de datos para Health - 2h
- [ ] **B3.3.2** - Seeder con datos del INEC y MSP - 3h
- [ ] **B3.3.3** - Endpoint GET /api/social/health - 3h
- [ ] **B3.3.4** - Cálculos de indicadores - 2h
- [ ] **B3.3.5** - Caché Redis - 2h
- [ ] **B3.3.6** - Documentación y tests - 2h

#### Predictivo (Developer 3) - 8h
- [ ] **P3.3.1** - Análisis de datos de salud - 3h
- [ ] **P3.3.2** - Correlaciones salud-socioeconomía - 3h
- [ ] **P3.3.3** - Documentar insights - 2h

#### Prescriptivo (Developer 4) - 6h
- [ ] **PR3.3.1** - Investigar políticas de salud pública - 3h
- [ ] **PR3.3.2** - Diseñar simulaciones de intervenciones de salud - 3h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 3.4: Predicción de Indicadores Sociales

**ID**: HU-014  
**Épica**: ÉPICA 3 - Análisis de Indicadores Sociales  
**Prioridad**: Alta (Must Have)  
**Story Points**: 18 SP

**Historia de Usuario**:
```
Como planificador social,
Quiero predecir la evolución de indicadores de pobreza y educación para los próximos 3-5 años
Para planificar programas sociales y asignar presupuestos a mediano plazo
```

**Criterios de Aceptación**:
- [ ] Predicción de pobreza (extrema y moderada)
- [ ] Predicción de tasa de alfabetización
- [ ] Predicción de cobertura educativa
- [ ] Horizonte 3-5 años
- [ ] Intervalos de confianza
- [ ] Datos de `/api/predict/social`
- [ ] Exportación de predicciones

**Tareas Técnicas**:

#### Frontend (Developer 1) - 14h
- [ ] **F3.4.1** - Crear interfaz SocialPrediction TypeScript - 1h
- [ ] **F3.4.2** - Implementar servicio predictionService.predictSocial() - 2h
- [ ] **F3.4.3** - Componente de predicción multi-indicador - 5h
- [ ] **F3.4.4** - Selector de indicador y horizonte - 2h
- [ ] **F3.4.5** - Gráfico de predicciones con intervalos - 2h
- [ ] **F3.4.6** - Tests de componente - 2h

#### Backend (Developer 2) - 10h
- [ ] **B3.4.1** - Endpoint proxy POST /api/predict/social - 2h
- [ ] **B3.4.2** - Comunicación con servicio ML - 3h
- [ ] **B3.4.3** - Manejo de múltiples indicadores - 2h
- [ ] **B3.4.4** - Caché y logging - 1h
- [ ] **B3.4.5** - Tests de endpoint - 2h

#### Predictivo (Developer 3) - 28h ⭐ **ROL PRINCIPAL**
- [ ] **P3.4.1** - Preparar datasets de indicadores sociales - 3h
- [ ] **P3.4.2** - Feature engineering social - 3h
- [ ] **P3.4.3** - Modelo de predicción de pobreza (ARIMA multi-variado) - 5h
- [ ] **P3.4.4** - Modelo de predicción de alfabetización - 4h
- [ ] **P3.4.5** - Modelo de predicción de cobertura educativa - 4h
- [ ] **P3.4.6** - Validación y backtesting - 3h
- [ ] **P3.4.7** - API Flask/FastAPI para predicciones sociales - 3h
- [ ] **P3.4.8** - Notebook documentado - 3h

#### Prescriptivo (Developer 4) - 6h
- [ ] **PR3.4.1** - Análisis de sensibilidad social - 3h
- [ ] **PR3.4.2** - Validar consistencia con simulaciones - 3h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 3.5: Simulador de Programas Sociales

**ID**: HU-015  
**Épica**: ÉPICA 3 - Análisis de Indicadores Sociales  
**Prioridad**: Media (Should Have)  
**Story Points**: 21 SP

**Historia de Usuario**:
```
Como ministro de inclusión social,
Quiero simular el impacto de programas sociales (bonos, becas, nutrición)
Para evaluar su efectividad antes de implementarlos y optimizar recursos
```

**Criterios de Aceptación**:
- [ ] Tipos de programa: bono económico, becas educativas, programas de nutrición
- [ ] Ajuste de cobertura (% población objetivo) y monto
- [ ] Simulación de impacto en pobreza, educación, salud
- [ ] Gráfico comparativo (sin programa vs con programa)
- [ ] Cálculo de costo-efectividad
- [ ] Horizonte 3-5 años
- [ ] Datos de `/api/simulate/social-program`

**Tareas Técnicas**:

#### Frontend (Developer 1) - 16h
- [ ] **F3.5.1** - Crear interfaz SocialProgramSimulation TypeScript - 1h
- [ ] **F3.5.2** - Implementar servicio simulationService.simulateSocialProgram() - 2h
- [ ] **F3.5.3** - Panel de selección de programa social - 4h
- [ ] **F3.5.4** - Sliders para cobertura y monto - 2h
- [ ] **F3.5.5** - Gráfico de impacto multi-indicador - 4h
- [ ] **F3.5.6** - Indicador de costo-efectividad - 1h
- [ ] **F3.5.7** - Tests de componente - 2h

#### Backend (Developer 2) - 10h
- [ ] **B3.5.1** - Endpoint proxy POST /api/simulate/social-program - 2h
- [ ] **B3.5.2** - Comunicación con servicio ML prescriptivo - 3h
- [ ] **B3.5.3** - Validación de parámetros - 2h
- [ ] **B3.5.4** - Caché y logging - 1h
- [ ] **B3.5.5** - Tests de endpoint - 2h

#### Predictivo (Developer 3) - 6h
- [ ] **P3.5.1** - Proporcionar elasticidades sociales - 3h
- [ ] **P3.5.2** - Validar resultados de simulaciones - 3h

#### Prescriptivo (Developer 4) - 28h ⭐ **ROL PRINCIPAL**
- [ ] **PR3.5.1** - Calibrar efectos de programas sociales (literatura + datos históricos) - 5h
- [ ] **PR3.5.2** - Simulador de bono económico (impacto en pobreza) - 5h
- [ ] **PR3.5.3** - Simulador de becas educativas (impacto en cobertura/deserción) - 5h
- [ ] **PR3.5.4** - Simulador de programa de nutrición (impacto en salud) - 5h
- [ ] **PR3.5.5** - Cálculo de costo-efectividad ($/beneficiario) - 3h
- [ ] **PR3.5.6** - Validación con evaluaciones de impacto reales - 3h
- [ ] **PR3.5.7** - API Flask/FastAPI para simulaciones sociales - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

## 📅 SPRINT 4: MÓDULO DE EMPLEO Y SEGURIDAD (Semana 4)

### 🎯 Sprint Goal
> "Entregar módulos de análisis de desempleo, informalidad e índices de seguridad con visualizaciones, APIs, predicciones y simulaciones, todo integrado end-to-end"

### 📊 Composición del Sprint
- **Duración**: 5 días laborables (40 horas)
- **Story Points**: 70 SP
- **Épica**: ÉPICA 4 - Análisis de Empleo y Seguridad

---

### 📝 Historia de Usuario 4.1: Dashboard de Indicadores Laborales

**ID**: HU-016  
**Épica**: ÉPICA 4 - Análisis de Empleo y Seguridad  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como analista del mercado laboral,
Quiero visualizar indicadores de empleo (tasa de desempleo, subempleo, informalidad)
Para evaluar la situación del mercado laboral y diseñar políticas de empleo
```

**Criterios de Aceptación**:
- [ ] KPIs: tasa de desempleo, subempleo, informalidad, PEA, PET
- [ ] Desglose por género, edad, nivel educativo
- [ ] Comparación urbano/rural
- [ ] Filtros por año y provincia
- [ ] Datos de `/api/labor/indicators`
- [ ] Gráficos de composición del mercado laboral

**Tareas Técnicas**:

#### Frontend (Developer 1) - 16h
- [ ] **F4.1.1** - Crear interfaces TypeScript para LaborIndicators - 1h
- [ ] **F4.1.2** - Implementar servicio laborService.getIndicators() - 2h
- [ ] **F4.1.3** - Componente LaborOverview con KPICards - 4h
- [ ] **F4.1.4** - Gráfico de composición laboral (employed/unemployed/inactive) - 3h
- [ ] **F4.1.5** - Desglose demográfico (edad, género, educación) - 3h
- [ ] **F4.1.6** - Filtros y comparaciones - 1h
- [ ] **F4.1.7** - Tests de componente - 2h

#### Backend (Developer 2) - 18h
- [ ] **B4.1.1** - Esquema BD para Labor (empleo, informalidad) - 2h
- [ ] **B4.1.2** - Modelos Sequelize/Prisma - 2h
- [ ] **B4.1.3** - Seeder con datos del INEC (ENEMDU) - 4h
- [ ] **B4.1.4** - Endpoint GET /api/labor/indicators - 3h
- [ ] **B4.1.5** - Cálculos de indicadores laborales - 3h
- [ ] **B4.1.6** - Documentación Swagger - 1h
- [ ] **B4.1.7** - Tests de endpoint - 3h

#### Predictivo (Developer 3) - 8h
- [ ] **P4.1.1** - Descargar datos ENEMDU del INEC - 2h
- [ ] **P4.1.2** - Análisis exploratorio del mercado laboral - 3h
- [ ] **P4.1.3** - Documentar estructura de datos laborales - 3h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR4.1.1** - Investigar políticas de empleo (capacitación, formalización) - 3h
- [ ] **PR4.1.2** - Documentar políticas laborales y efectos - 3h
- [ ] **PR4.1.3** - Definir parámetros para simulaciones laborales - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 4.2: Análisis de Sectores Económicos y Empleo

**ID**: HU-017  
**Épica**: ÉPICA 4 - Análisis de Empleo y Seguridad  
**Prioridad**: Alta (Must Have)  
**Story Points**: 10 SP

**Historia de Usuario**:
```
Como planificador de desarrollo productivo,
Quiero analizar el empleo por sector económico (agricultura, industria, servicios)
Para identificar sectores generadores de empleo y oportunidades de formalización
```

**Criterios de Aceptación**:
- [ ] Distribución de empleo por sector
- [ ] Salario promedio por sector
- [ ] Tasa de informalidad por sector
- [ ] Evolución temporal del empleo sectorial
- [ ] Datos de `/api/labor/sectors`
- [ ] Gráficos comparativos

**Tareas Técnicas**:

#### Frontend (Developer 1) - 14h
- [ ] **F4.2.1** - Crear interfaz SectorEmployment TypeScript - 1h
- [ ] **F4.2.2** - Implementar servicio laborService.getSectors() - 2h
- [ ] **F4.2.3** - Gráfico de distribución sectorial (pie chart) - 3h
- [ ] **F4.2.4** - Gráfico de salarios por sector (bar chart) - 3h
- [ ] **F4.2.5** - Tabla de informalidad sectorial - 2h
- [ ] **F4.2.6** - Tests de componente - 3h

#### Backend (Developer 2) - 14h
- [ ] **B4.2.1** - Modelo de datos para SectorEmployment - 2h
- [ ] **B4.2.2** - Seeder con clasificación sectorial - 3h
- [ ] **B4.2.3** - Endpoint GET /api/labor/sectors - 3h
- [ ] **B4.2.4** - Cálculos de salarios e informalidad - 2h
- [ ] **B4.2.5** - Caché Redis - 2h
- [ ] **B4.2.6** - Documentación y tests - 2h

#### Predictivo (Developer 3) - 8h
- [ ] **P4.2.1** - Análisis de empleo sectorial - 3h
- [ ] **P4.2.2** - Correlación empleo-PIB sectorial - 3h
- [ ] **P4.2.3** - Documentar hallazgos - 2h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR4.2.1** - Diseñar simulación de incentivos sectoriales - 4h
- [ ] **PR4.2.2** - Modelar efecto en empleo formal - 4h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 4.3: Indicadores de Seguridad

**ID**: HU-018  
**Épica**: ÉPICA 4 - Análisis de Empleo y Seguridad  
**Prioridad**: Media (Should Have)  
**Story Points**: 10 SP

**Historia de Usuario**:
```
Como analista de seguridad ciudadana,
Quiero visualizar índices de seguridad (tasa de homicidios, robos, percepción de seguridad)
Para evaluar la situación de seguridad y focalizar intervenciones policiales
```

**Criterios de Aceptación**:
- [ ] Tasa de homicidios por 100,000 habitantes
- [ ] Tasa de robos y asaltos
- [ ] Índice de percepción de seguridad
- [ ] Mapa de calor de incidencia delictiva
- [ ] Desglose por provincia y cantón
- [ ] Datos de `/api/security/indicators`

**Tareas Técnicas**:

#### Frontend (Developer 1) - 14h
- [ ] **F4.3.1** - Crear interfaz SecurityIndicators TypeScript - 1h
- [ ] **F4.3.2** - Implementar servicio securityService.getIndicators() - 2h
- [ ] **F4.3.3** - Componente de indicadores de seguridad - 4h
- [ ] **F4.3.4** - Mapa de calor de delitos - 4h
- [ ] **F4.3.5** - Gráfico de evolución temporal - 1h
- [ ] **F4.3.6** - Tests de componente - 2h

#### Backend (Developer 2) - 14h
- [ ] **B4.3.1** - Esquema BD para Security - 2h
- [ ] **B4.3.2** - Seeder con datos de Policía Nacional/INEC - 3h
- [ ] **B4.3.3** - Endpoint GET /api/security/indicators - 3h
- [ ] **B4.3.4** - Cálculos per cápita - 2h
- [ ] **B4.3.5** - Optimización geoespacial - 2h
- [ ] **B4.3.6** - Documentación y tests - 2h

#### Predictivo (Developer 3) - 8h
- [ ] **P4.3.1** - Análisis de datos de seguridad - 3h
- [ ] **P4.3.2** - Correlación seguridad-socioeconomía - 3h
- [ ] **P4.3.3** - Documentar insights - 2h

#### Prescriptivo (Developer 4) - 6h
- [ ] **PR4.3.1** - Investigar políticas de seguridad ciudadana - 3h
- [ ] **PR4.3.2** - Diseñar simulaciones de intervenciones - 3h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 4.4: Predicción de Desempleo

**ID**: HU-019  
**Épica**: ÉPICA 4 - Análisis de Empleo y Seguridad  
**Prioridad**: Alta (Must Have)  
**Story Points**: 18 SP

**Historia de Usuario**:
```
Como planificador del mercado laboral,
Quiero predecir la tasa de desempleo para los próximos 1-3 años
Para anticipar crisis laborales y diseñar políticas preventivas de empleo
```

**Criterios de Aceptación**:
- [ ] Predicción de tasa de desempleo (horizonte 1-3 años)
- [ ] Predicción por grupos demográficos
- [ ] Intervalos de confianza
- [ ] Variables consideradas (PIB, inversión, demografía)
- [ ] Datos de `/api/predict/unemployment`
- [ ] Exportación de predicciones

**Tareas Técnicas**:

#### Frontend (Developer 1) - 14h
- [ ] **F4.4.1** - Crear interfaz UnemploymentPrediction TypeScript - 1h
- [ ] **F4.4.2** - Implementar servicio predictionService.predictUnemployment() - 2h
- [ ] **F4.4.3** - Componente de predicción de desempleo - 5h
- [ ] **F4.4.4** - Selector de horizonte y grupo demográfico - 2h
- [ ] **F4.4.5** - Gráfico de predicción con intervalos - 2h
- [ ] **F4.4.6** - Tests de componente - 2h

#### Backend (Developer 2) - 10h
- [ ] **B4.4.1** - Endpoint proxy POST /api/predict/unemployment - 2h
- [ ] **B4.4.2** - Comunicación con servicio ML - 3h
- [ ] **B4.4.3** - Manejo de errores y timeout - 2h
- [ ] **B4.4.4** - Caché de predicciones - 1h
- [ ] **B4.4.5** - Tests de endpoint - 2h

#### Predictivo (Developer 3) - 26h ⭐ **ROL PRINCIPAL**
- [ ] **P4.4.1** - Preparar dataset de desempleo con variables exógenas (PIB, inversión) - 3h
- [ ] **P4.4.2** - Feature engineering laboral - 3h
- [ ] **P4.4.3** - Modelo SARIMAX para predicción de desempleo - 5h
- [ ] **P4.4.4** - Modelos por grupo demográfico - 5h
- [ ] **P4.4.5** - Validación y backtesting - 3h
- [ ] **P4.4.6** - Intervalos de confianza - 2h
- [ ] **P4.4.7** - API Flask/FastAPI para predicción de desempleo - 3h
- [ ] **P4.4.8** - Notebook documentado - 2h

#### Prescriptivo (Developer 4) - 6h
- [ ] **PR4.4.1** - Análisis de sensibilidad laboral - 3h
- [ ] **PR4.4.2** - Validar consistencia con simulaciones - 3h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 4.5: Simulador de Políticas de Empleo

**ID**: HU-020  
**Épica**: ÉPICA 4 - Análisis de Empleo y Seguridad  
**Prioridad**: Media (Should Have)  
**Story Points**: 19 SP

**Historia de Usuario**:
```
Como ministro de trabajo,
Quiero simular el impacto de políticas de empleo (capacitación, incentivos a formalización)
Para evaluar su efectividad en reducir desempleo e informalidad antes de implementarlas
```

**Criterios de Aceptación**:
- [ ] Tipos de política: programas de capacitación, incentivos a formalización, subsidios al empleo
- [ ] Ajuste de cobertura y presupuesto
- [ ] Simulación de impacto en desempleo, informalidad, salarios
- [ ] Gráfico comparativo (sin política vs con política)
- [ ] Cálculo de costo por empleo generado
- [ ] Horizonte 1-3 años
- [ ] Datos de `/api/simulate/employment-policy`

**Tareas Técnicas**:

#### Frontend (Developer 1) - 16h
- [ ] **F4.5.1** - Crear interfaz EmploymentPolicySimulation TypeScript - 1h
- [ ] **F4.5.2** - Implementar servicio simulationService.simulateEmploymentPolicy() - 2h
- [ ] **F4.5.3** - Panel de selección de política de empleo - 4h
- [ ] **F4.5.4** - Sliders para presupuesto y cobertura - 2h
- [ ] **F4.5.5** - Gráfico de impacto laboral - 4h
- [ ] **F4.5.6** - Indicador de costo-efectividad - 1h
- [ ] **F4.5.7** - Tests de componente - 2h

#### Backend (Developer 2) - 10h
- [ ] **B4.5.1** - Endpoint proxy POST /api/simulate/employment-policy - 2h
- [ ] **B4.5.2** - Comunicación con servicio ML prescriptivo - 3h
- [ ] **B4.5.3** - Validación de parámetros - 2h
- [ ] **B4.5.4** - Caché y logging - 1h
- [ ] **B4.5.5** - Tests de endpoint - 2h

#### Predictivo (Developer 3) - 6h
- [ ] **P4.5.1** - Proporcionar elasticidades laborales - 3h
- [ ] **P4.5.2** - Validar resultados de simulación - 3h

#### Prescriptivo (Developer 4) - 26h ⭐ **ROL PRINCIPAL**
- [ ] **PR4.5.1** - Calibrar efectos de políticas de empleo (literatura + datos) - 5h
- [ ] **PR4.5.2** - Simulador de capacitación laboral - 5h
- [ ] **PR4.5.3** - Simulador de incentivos a formalización - 5h
- [ ] **PR4.5.4** - Simulador de subsidios al empleo - 5h
- [ ] **PR4.5.5** - Cálculo de costo-efectividad ($/empleo generado) - 2h
- [ ] **PR4.5.6** - Validación con evaluaciones de impacto - 2h
- [ ] **PR4.5.7** - API Flask/FastAPI para simulaciones de empleo - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

## 📅 SPRINT 5: REFINAMIENTO Y REPOSITORIO DE DATOS (Semana 5)

### 🎯 Sprint Goal
> "Completar el sistema con autenticación robusta, repositorio de datos exportable, optimizaciones de rendimiento, refinamiento de UI/UX y preparación para producción"

### 📊 Composición del Sprint
- **Duración**: 5 días laborables (40 horas)
- **Story Points**: 65 SP
- **Épica**: ÉPICA 5 - Experiencia de Usuario y Repositorio de Datos

---

### 📝 Historia de Usuario 5.1: Sistema de Autenticación y Autorización

**ID**: HU-021  
**Épica**: ÉPICA 5 - Experiencia de Usuario y Repositorio de Datos  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como administrador del sistema,
Quiero un sistema de autenticación con roles (admin, analista, ciudadano)
Para controlar el acceso a funcionalidades sensibles y proteger los datos
```

**Criterios de Aceptación**:
- [ ] Registro de usuarios con validación de email
- [ ] Login con JWT (token expira en 24h, refresh token 7 días)
- [ ] Roles: Admin, Analista, Ciudadano
- [ ] Protección de rutas según rol
- [ ] Cierre de sesión (logout)
- [ ] Recuperación de contraseña por email
- [ ] Página de perfil de usuario
- [ ] Datos de `/api/auth/*`

**Tareas Técnicas**:

#### Frontend (Developer 1) - 18h
- [ ] **F5.1.1** - Crear interfaces User, LoginRequest, AuthResponse TypeScript - 1h
- [ ] **F5.1.2** - Implementar servicio authService (login, register, logout, refresh) - 3h
- [ ] **F5.1.3** - Refactorizar AuthContext con roles y permisos - 3h
- [ ] **F5.1.4** - Crear componente LoginForm con validación - 2h
- [ ] **F5.1.5** - Crear componente RegisterForm - 2h
- [ ] **F5.1.6** - Crear ProtectedRoute HOC según rol - 2h
- [ ] **F5.1.7** - Página de perfil de usuario - 2h
- [ ] **F5.1.8** - Manejo de tokens (localStorage + refresh automático) - 2h
- [ ] **F5.1.9** - Tests de autenticación - 1h

#### Backend (Developer 2) - 24h ⭐ **ROL PRINCIPAL**
- [ ] **B5.1.1** - Modelo de datos User (username, email, password_hash, role) - 2h
- [ ] **B5.1.2** - Implementar hashing de contraseñas (bcrypt) - 2h
- [ ] **B5.1.3** - Endpoint POST /api/auth/register con validaciones - 3h
- [ ] **B5.1.4** - Endpoint POST /api/auth/login (genera JWT + refresh token) - 3h
- [ ] **B5.1.5** - Endpoint POST /api/auth/refresh - 2h
- [ ] **B5.1.6** - Endpoint POST /api/auth/logout (invalidar refresh token) - 2h
- [ ] **B5.1.7** - Middleware de autenticación (verificar JWT) - 2h
- [ ] **B5.1.8** - Middleware de autorización (verificar roles) - 2h
- [ ] **B5.1.9** - Endpoint POST /api/auth/forgot-password - 2h
- [ ] **B5.1.10** - Integración con servicio de email (NodeMailer) - 2h
- [ ] **B5.1.11** - Documentación Swagger de auth - 1h
- [ ] **B5.1.12** - Tests de endpoints de auth - 1h

#### Predictivo (Developer 3) - 4h
- [ ] **P5.1.1** - Documentar acceso a modelos (solo analistas y admins) - 2h
- [ ] **P5.1.2** - Agregar autenticación a APIs ML - 2h

#### Prescriptivo (Developer 4) - 4h
- [ ] **PR5.1.1** - Documentar acceso a simulaciones (solo analistas y admins) - 2h
- [ ] **PR5.1.2** - Agregar autenticación a APIs ML - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 5.2: Repositorio de Datos con Exportación

**ID**: HU-022  
**Épica**: ÉPICA 5 - Experiencia de Usuario y Repositorio de Datos  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como investigador o analista de datos,
Quiero acceder a un repositorio centralizado donde pueda buscar, filtrar y exportar datasets completos
Para realizar análisis personalizados con herramientas externas
```

**Criterios de Aceptación**:
- [ ] Catálogo de datasets disponibles (población, PIB, sociales, laborales, seguridad)
- [ ] Búsqueda por palabra clave y filtros (tema, año, provincia)
- [ ] Visualización de metadatos (descripción, fuente, última actualización)
- [ ] Descarga en múltiples formatos (CSV, Excel, JSON, Parquet)
- [ ] API pública documentada para acceso programático
- [ ] Rate limiting (máximo 100 requests/hora por usuario)
- [ ] Datos de `/api/repository/datasets`

**Tareas Técnicas**:

#### Frontend (Developer 1) - 20h
- [ ] **F5.2.1** - Crear interfaces Dataset, DatasetMetadata TypeScript - 1h
- [ ] **F5.2.2** - Implementar servicio repositoryService.getDatasets() - 2h
- [ ] **F5.2.3** - Refactorizar DataRepositorySection.tsx con datos reales - 4h
- [ ] **F5.2.4** - Componente de búsqueda y filtros de datasets - 3h
- [ ] **F5.2.5** - Tabla de datasets con metadatos - 3h
- [ ] **F5.2.6** - Modal de descarga con selector de formato - 3h
- [ ] **F5.2.7** - Indicador de progreso de descarga - 2h
- [ ] **F5.2.8** - Tests de componente - 2h

#### Backend (Developer 2) - 22h ⭐ **ROL PRINCIPAL**
- [ ] **B5.2.1** - Modelo de datos para Dataset (nombre, descripción, fuente, tema) - 2h
- [ ] **B5.2.2** - Seeder con metadatos de todos los datasets - 2h
- [ ] **B5.2.3** - Endpoint GET /api/repository/datasets (catálogo) - 3h
- [ ] **B5.2.4** - Endpoint GET /api/repository/datasets/:id (detalle) - 2h
- [ ] **B5.2.5** - Endpoint GET /api/repository/download/:id con query param format - 4h
- [ ] **B5.2.6** - Generación dinámica de CSV (usa fast-csv) - 2h
- [ ] **B5.2.7** - Generación dinámica de Excel (usa exceljs) - 2h
- [ ] **B5.2.8** - Generación dinámica de JSON - 1h
- [ ] **B5.2.9** - Implementar rate limiting (express-rate-limit) - 2h
- [ ] **B5.2.10** - Documentación Swagger de repository - 1h
- [ ] **B5.2.11** - Tests de endpoints - 1h

#### Predictivo (Developer 3) - 6h
- [ ] **P5.2.1** - Exportar predicciones como datasets - 3h
- [ ] **P5.2.2** - Documentar formato de predicciones - 3h

#### Prescriptivo (Developer 4) - 6h
- [ ] **PR5.2.1** - Exportar simulaciones como datasets - 3h
- [ ] **PR5.2.2** - Documentar formato de simulaciones - 3h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 5.3: Optimización de Rendimiento

**ID**: HU-023  
**Épica**: ÉPICA 5 - Experiencia de Usuario y Repositorio de Datos  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como usuario de la plataforma,
Quiero que la aplicación cargue rápidamente y responda de forma ágil
Para tener una experiencia fluida y productiva
```

**Criterios de Aceptación**:
- [ ] Tiempo de carga inicial < 3 segundos (Lighthouse)
- [ ] Lazy loading de rutas y componentes pesados
- [ ] Caché de datos frecuentes (Redis backend, React Query frontend)
- [ ] Compresión de respuestas HTTP (gzip)
- [ ] Optimización de imágenes y assets
- [ ] Code splitting por ruta
- [ ] Lighthouse Performance Score > 90
- [ ] Core Web Vitals en verde (LCP < 2.5s, FID < 100ms, CLS < 0.1)

**Tareas Técnicas**:

#### Frontend (Developer 1) - 18h
- [ ] **F5.3.1** - Implementar lazy loading de todas las rutas (React.lazy) - 3h
- [ ] **F5.3.2** - Code splitting por sección (webpack chunks) - 3h
- [ ] **F5.3.3** - Optimizar configuración de React Query (staleTime, cacheTime) - 2h
- [ ] **F5.3.4** - Implementar virtualization en tablas largas (react-window) - 3h
- [ ] **F5.3.5** - Optimizar re-renders (useMemo, useCallback) - 3h
- [ ] **F5.3.6** - Comprimir assets en build (vite-plugin-compression) - 2h
- [ ] **F5.3.7** - Auditoría con Lighthouse y corrección de issues - 2h

#### Backend (Developer 2) - 18h ⭐ **ROL PRINCIPAL**
- [ ] **B5.3.1** - Implementar caché Redis en todos endpoints frecuentes - 4h
- [ ] **B5.3.2** - Optimizar queries de BD (índices, EXPLAIN ANALYZE) - 4h
- [ ] **B5.3.3** - Implementar compresión gzip en responses (compression middleware) - 2h
- [ ] **B5.3.4** - Paginación eficiente (cursor-based) en endpoints de listas - 3h
- [ ] **B5.3.5** - Agregar ETags para caché HTTP - 2h
- [ ] **B5.3.6** - Implementar connection pooling optimizado - 2h
- [ ] **B5.3.7** - Load testing con Artillery y correcciones - 1h

#### Predictivo (Developer 3) - 8h
- [ ] **P5.3.1** - Optimizar tiempo de predicción (modelo simplificado si necesario) - 4h
- [ ] **P5.3.2** - Implementar caché de predicciones en servicio ML - 2h
- [ ] **P5.3.3** - Documentar tiempos de respuesta - 2h

#### Prescriptivo (Developer 4) - 8h
- [ ] **PR5.3.1** - Optimizar tiempo de simulación (paralelización si posible) - 4h
- [ ] **PR5.3.2** - Implementar caché de simulaciones en servicio ML - 2h
- [ ] **PR5.3.3** - Documentar tiempos de respuesta - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 5.4: Refinamiento de UI/UX

**ID**: HU-024  
**Épica**: ÉPICA 5 - Experiencia de Usuario y Repositorio de Datos  
**Prioridad**: Media (Should Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como usuario de la plataforma,
Quiero una interfaz intuitiva, accesible y visualmente agradable
Para navegar fácilmente y entender los datos sin confusión
```

**Criterios de Aceptación**:
- [ ] Consistencia visual en toda la aplicación (colores, tipografía, espaciados)
- [ ] Accesibilidad WCAG 2.1 AA (contraste, navegación por teclado, ARIA labels)
- [ ] Mensajes de error claros y útiles
- [ ] Tooltips informativos en indicadores complejos
- [ ] Animaciones sutiles y no molestas
- [ ] Responsive en mobile, tablet, desktop
- [ ] Breadcrumbs para navegación
- [ ] Atajos de teclado documentados (Ctrl+K para búsqueda)

**Tareas Técnicas**:

#### Frontend (Developer 1) - 24h ⭐ **ROL PRINCIPAL**
- [ ] **F5.4.1** - Auditoría de accesibilidad con axe DevTools - 2h
- [ ] **F5.4.2** - Corrección de issues de contraste - 2h
- [ ] **F5.4.3** - Agregar ARIA labels a todos los componentes interactivos - 3h
- [ ] **F5.4.4** - Implementar navegación completa por teclado - 3h
- [ ] **F5.4.5** - Refinar mensajes de error (más descriptivos y accionables) - 2h
- [ ] **F5.4.6** - Agregar tooltips informativos en KPIs y gráficos - 3h
- [ ] **F5.4.7** - Implementar breadcrumbs en todas las secciones - 2h
- [ ] **F5.4.8** - Refinar animaciones (reducir motion si usuario lo prefiere) - 2h
- [ ] **F5.4.9** - Pulir responsive en mobile (testing en dispositivos reales) - 3h
- [ ] **F5.4.10** - Tests de usabilidad con usuarios - 2h

#### Backend (Developer 2) - 8h
- [ ] **B5.4.1** - Estandarizar formato de errores de API (RFC 7807) - 3h
- [ ] **B5.4.2** - Agregar mensajes de error descriptivos - 3h
- [ ] **B5.4.3** - Documentar códigos de error en Swagger - 2h

#### Predictivo (Developer 3) - 6h
- [ ] **P5.4.1** - Mejorar mensajes de error de modelos ML - 3h
- [ ] **P5.4.2** - Documentar limitaciones de predicciones en UI - 3h

#### Prescriptivo (Developer 4) - 6h
- [ ] **PR5.4.1** - Mejorar mensajes de error de simulaciones - 3h
- [ ] **PR5.4.2** - Documentar limitaciones de simulaciones en UI - 3h

**Definición de Done (DoD)**: [Igual que HU-001]

---

### 📝 Historia de Usuario 5.5: Preparación para Producción

**ID**: HU-025  
**Épica**: ÉPICA 5 - Experiencia de Usuario y Repositorio de Datos  
**Prioridad**: Alta (Must Have)  
**Story Points**: 13 SP

**Historia de Usuario**:
```
Como DevOps/Administrador,
Quiero que la aplicación esté lista para despliegue en producción con CI/CD, monitoreo y documentación
Para asegurar estabilidad, observabilidad y mantenibilidad del sistema
```

**Criterios de Aceptación**:
- [ ] CI/CD con GitHub Actions (tests automáticos, build, deploy)
- [ ] Dockerfiles para todos los servicios (frontend, backend, ML services)
- [ ] docker-compose para levantar stack completo
- [ ] Variables de entorno documentadas (.env.example)
- [ ] Logging estructurado (Morgan para backend, Pino para ML)
- [ ] Monitoreo de salud (health checks endpoints)
- [ ] Documentación completa (README, API docs, arquitectura)
- [ ] Tests E2E con Playwright

**Tareas Técnicas**:

#### Frontend (Developer 1) - 12h
- [ ] **F5.5.1** - Crear Dockerfile optimizado multi-stage - 2h
- [ ] **F5.5.2** - Configurar variables de entorno para producción - 1h
- [ ] **F5.5.3** - Tests E2E con Playwright (flujos críticos) - 5h
- [ ] **F5.5.4** - Actualizar README con instrucciones de despliegue - 2h
- [ ] **F5.5.5** - Configurar build de producción (optimizaciones) - 2h

#### Backend (Developer 2) - 18h ⭐ **ROL PRINCIPAL**
- [ ] **B5.5.1** - Crear Dockerfile optimizado - 2h
- [ ] **B5.5.2** - docker-compose.yml para stack completo (backend, BD, Redis, ML services) - 3h
- [ ] **B5.5.3** - Endpoint GET /health (status: ok, uptime, versión) - 1h
- [ ] **B5.5.4** - Implementar logging estructurado (Pino o Winston) - 3h
- [ ] **B5.5.5** - Configurar CI/CD con GitHub Actions (test, build, deploy) - 4h
- [ ] **B5.5.6** - Scripts de migración de BD (prod-ready) - 2h
- [ ] **B5.5.7** - Documentar variables de entorno (.env.example) - 1h
- [ ] **B5.5.8** - Documentar arquitectura (diagramas) - 2h

#### Predictivo (Developer 3) - 12h
- [ ] **P5.5.1** - Dockerfile para servicio ML predictivo - 2h
- [ ] **P5.5.2** - Endpoint /health para servicio ML - 1h
- [ ] **P5.5.3** - Logging estructurado en servicio ML - 2h
- [ ] **P5.5.4** - Documentar endpoints ML en README - 2h
- [ ] **P5.5.5** - Tests de API ML - 3h
- [ ] **P5.5.6** - Versionado de modelos (modelo v1.0) - 2h

#### Prescriptivo (Developer 4) - 12h
- [ ] **PR5.5.1** - Dockerfile para servicio ML prescriptivo - 2h
- [ ] **PR5.5.2** - Endpoint /health para servicio ML - 1h
- [ ] **PR5.5.3** - Logging estructurado en servicio ML - 2h
- [ ] **PR5.5.4** - Documentar endpoints ML en README - 2h
- [ ] **PR5.5.5** - Tests de API ML - 3h
- [ ] **PR5.5.6** - Versionado de simuladores (simulator v1.0) - 2h

**Definición de Done (DoD)**: [Igual que HU-001]

---

## 📊 RESUMEN DEL PRODUCT BACKLOG

### Distribución de Story Points por Sprint

| Sprint | Épica | Story Points | Duración |
|--------|-------|--------------|----------|
| Sprint 1 | Análisis Demográfico (Población) | 80 SP | 1 semana |
| Sprint 2 | Análisis Económico (PIB) | 80 SP | 1 semana |
| Sprint 3 | Análisis de Indicadores Sociales | 75 SP | 1 semana |
| Sprint 4 | Análisis de Empleo y Seguridad | 70 SP | 1 semana |
| Sprint 5 | Experiencia de Usuario y Repositorio | 65 SP | 1 semana |
| **TOTAL** | **5 Épicas** | **370 SP** | **5 semanas** |

### Distribución de Historias de Usuario

| Épica | Historias de Usuario | Total SP |
|-------|---------------------|----------|
| ÉPICA 1 - Análisis Demográfico | 5 HUs (HU-001 a HU-005) | 80 SP |
| ÉPICA 2 - Análisis Económico | 5 HUs (HU-006 a HU-010) | 80 SP |
| ÉPICA 3 - Indicadores Sociales | 5 HUs (HU-011 a HU-015) | 75 SP |
| ÉPICA 4 - Empleo y Seguridad | 5 HUs (HU-016 a HU-020) | 70 SP |
| ÉPICA 5 - UX y Repositorio | 5 HUs (HU-021 a HU-025) | 65 SP |
| **TOTAL** | **25 Historias de Usuario** | **370 SP** |

### Priorización (MoSCoW)

**Must Have (Alta Prioridad)** - 20 HUs:
- HU-001, HU-002, HU-003, HU-004 (Población)
- HU-006, HU-007, HU-008, HU-009 (PIB)
- HU-011, HU-012, HU-014 (Social)
- HU-016, HU-017, HU-019 (Empleo)
- HU-021, HU-022, HU-023, HU-025 (UX/Repo)

**Should Have (Prioridad Media)** - 5 HUs:
- HU-005 (Simulador población)
- HU-010 (Simulador PIB)
- HU-013 (Indicadores salud)
- HU-015 (Simulador social)
- HU-024 (Refinamiento UI/UX)

**Could Have (Prioridad Baja)** - 0 HUs actualmente

**Won't Have** - Funcionalidades excluidas de este release inicial:
- Integración con APIs externas en tiempo real (no requerido, datos periódicos)
- Mobile app nativa (PWA es suficiente)
- Análisis de sentimiento de redes sociales (fuera de alcance)
- Chatbot con IA (característica futura)

---

## 📏 Definición de Done (DoD) Global

Una Historia de Usuario se considera **DONE** cuando cumple TODOS los siguientes criterios:

### Código
- [ ] Código implementado según las tareas técnicas definidas
- [ ] Code review completado por al menos 1 peer (aprobación en Pull Request)
- [ ] Sin errores de linting (ESLint, Prettier)
- [ ] Sin warnings críticos en console

### Calidad
- [ ] Tests unitarios implementados con cobertura mínima del 80%
- [ ] Tests de integración pasando (donde aplique)
- [ ] Sin bugs críticos o bloqueantes
- [ ] Validación en Frontend (formularios, inputs)
- [ ] Manejo de errores robusto (try-catch, error boundaries)

### Integración
- [ ] Código mergeado a rama `develop`
- [ ] Integración con backend funcional (o mocks si backend aún no está listo)
- [ ] Integración con servicios ML funcional (o mocks si ML aún no está listo)

### Documentación
- [ ] README actualizado (si es necesario)
- [ ] Comentarios JSDoc en funciones públicas
- [ ] API documentada en Swagger (Backend)
- [ ] Interfaces TypeScript documentadas

### Funcionalidad
- [ ] Todos los criterios de aceptación cumplidos
- [ ] Funcionalidad demostrable en ambiente de desarrollo
- [ ] Validado por el Product Owner (aceptación en Sprint Review)

### Performance y Accesibilidad
- [ ] Tiempo de carga aceptable (< 3s para página, < 10s para predicciones)
- [ ] Responsive (mobile, tablet, desktop)
- [ ] Accesibilidad básica (contraste, navegación por teclado)

---

## 🎯 Definición de Ready (DoR)

Una Historia de Usuario está **READY** para ser incluida en un Sprint Planning cuando:

- [ ] Descripción clara en formato "Como [rol], quiero [funcionalidad], para [beneficio]"
- [ ] Criterios de aceptación bien definidos y testables
- [ ] Estimación en Story Points consensuada por el equipo
- [ ] Dependencias identificadas (si las hay)
- [ ] Tareas técnicas desglosadas por rol (Frontend, Backend, ML)
- [ ] Mocks o prototipos disponibles (si es necesario para aclarar UX)
- [ ] Datos necesarios identificados (endpoints, modelos)
- [ ] Equipo comprende la historia y puede hacer preguntas

---

## 📆 Ceremionias de SCRUM

### Sprint Planning (Lunes, inicio de sprint)
- **Duración**: 2-3 horas
- **Participantes**: Todo el equipo + PO
- **Resultado**: Sprint Goal + Sprint Backlog con tareas asignadas

### Daily Standup (Martes a Viernes, 9:00 AM)
- **Duración**: 15 minutos
- **Participantes**: Development Team (PO y SM opcionales)
- **Formato**: ¿Qué hice ayer? ¿Qué haré hoy? ¿Impedimentos?

### Sprint Review / Demo (Viernes, fin de sprint)
- **Duración**: 1-1.5 horas
- **Participantes**: Todo el equipo + Stakeholders
- **Resultado**: Incremento aceptado/rechazado + Feedback

### Sprint Retrospective (Viernes, después de Review)
- **Duración**: 1 hora
- **Participantes**: Development Team + SM
- **Resultado**: 1-3 acciones de mejora para el próximo sprint

### Backlog Refinement (Miércoles, mitad de sprint)
- **Duración**: 1 hora
- **Participantes**: Todo el equipo + PO
- **Resultado**: Historias del próximo sprint refinadas y ready

---

## 🔄 Gestión de Cambios

### Agregar Nueva Historia de Usuario
1. PO crea la historia en formato SCRUM
2. Equipo estima en Story Points (Planning Poker)
3. Se agrega al Product Backlog priorizado
4. Se incluye en próximo Sprint Planning si es prioritaria

### Cambios Durante el Sprint
- **Regla general**: No se cambia el Sprint Backlog durante el sprint
- **Excepción**: Si hay un bug crítico o cambio urgente, el equipo decide en Daily si es posible acomodarlo
- **Si no cabe**: Se agrega al Product Backlog para próximo sprint

### Escalar Historias Grandes
- Si una HU es > 21 SP, se debe dividir en historias más pequeñas
- Cada historia debe seguir entregando valor incremental

---

## 📞 Contacto y Roles

| Rol | Nombre | Email | Responsabilidades |
|-----|--------|-------|-------------------|
| **Product Owner** | [Nombre] | [email] | Prioriza backlog, define visión, acepta incrementos |
| **Scrum Master** | [Nombre] | [email] | Facilita ceremonias, remueve impedimentos |
| **Frontend Developer** | [Nombre] | [email] | React, TypeScript, UI/UX |
| **Backend Developer** | [Nombre] | [email] | Node.js/Python, PostgreSQL, APIs |
| **ML Predictivo** | [Nombre] | [email] | Modelos de predicción, series temporales |
| **ML Prescriptivo** | [Nombre] | [email] | Simulaciones, políticas, optimización |

---

## 📚 Referencias

- **Datos**: INEC (https://www.ecuadorencifras.gob.ec)
- **Económico**: Banco Central del Ecuador (https://www.bce.fin.ec)
- **GeoJSON**: Ecuador provinces shapefile
- **SCRUM Guide**: https://scrumguides.org
- **Vertical Slicing**: https://www.visual-paradigm.com/scrum/user-story-splitting-vertical-slice/

---

## ✅ Control de Versiones del Backlog

| Versión | Fecha | Autor | Cambios |
|---------|-------|-------|---------|
| 1.0 | 2026-03-05 | [Tu nombre] | Creación inicial del Product Backlog |

---

**Última actualización**: 5 de marzo de 2026  
**Estado**: Activo - Backlog para Sprint 1 a Sprint 5
