# 📋 Planificación Scrum - Data Hub Ecuador

## ✅ **TU ENFOQUE ES CORRECTO Y VÁLIDO**

### 🎯 **Enfoque Propuesto por el Equipo**

**Estructura del equipo (4 personas)**:

1. 👨‍💻 **Frontend** - Visualizaciones y dashboards
2. 🔧 **Backend** - APIs y microservicios
3. 🔮 **Modelo Predictivo** - Forecasting y predicciones
4. ⚗️ **Modelo Prescriptivo** - Simulaciones y escenarios

**Metodología propuesta**:

```
Sprint 1: POBLACIÓN
├─ Frontend:      Visualizaciones de población
├─ Backend:       APIs de datos poblacionales
├─ Predictivo:    Predicción de crecimiento poblacional
└─ Prescriptivo:  Simulación de políticas demográficas

Sprint 2: PIB
├─ Frontend:      Visualizaciones económicas
├─ Backend:       APIs de datos económicos
├─ Predictivo:    Predicción de PIB
└─ Prescriptivo:  Simulación de políticas fiscales

Sprint 3: POBREZA
├─ Frontend:      Visualizaciones sociales
├─ Backend:       APIs de indicadores sociales
├─ Predictivo:    Predicción de pobreza
└─ Prescriptivo:  Simulación de programas sociales

... etc
```

### ✅ **¿Por qué este enfoque ES VÁLIDO?**

**1. Genera valor incremental** 🎯

- Cada sprint entrega una **variable de data completa**
- El PO puede ver: visualizaciones + APIs + predicciones + simulaciones
- Demo útil al final de cada sprint

**2. Trabajo paralelo coordinado** 👥

- Las 4 personas trabajan **simultáneamente** en la misma variable
- Todos aportan valor desde su especialidad
- Integración continua durante el sprint

**3. Incremento potencialmente liberable** 📦

- Al final del sprint: módulo completo de una variable
- Se puede desplegar a producción si se desea
- Valor tangible para stakeholders

**4. Cumple con Scrum** ✅

- **Product Backlog**: Variables de data priorizadas (Población, PIB, Pobreza...)
- **Sprint Goal**: "Completar análisis de [VARIABLE]"
- **Incremento**: Variable con todas sus capas integradas

---

## 🔄 **Cómo funciona en la práctica**

### **Ejemplo: Sprint 1 - POBLACIÓN**

**Sprint Goal**:
> "Entregar análisis completo de población con visualizaciones, APIs, predicciones y simulaciones"

**Timeline de 1 semana** (5 días laborables):

#### **Día 1: Sprint Planning + Setup (Lunes)**

- Sprint Planning (1 hora)
- **Frontend**: Diseña maquetas de visualizaciones
- **Backend**: Define esquema de BD y endpoints
- **Predictivo**: Explora datasets de población
- **Prescriptivo**: Define políticas a simular

#### **Día 2-3: Desarrollo Core (Martes-Miércoles)**

- **Frontend**: Implementa gráficos (Recharts)
- **Backend**: Desarrolla endpoints de población
- **Predictivo**: Entrena modelo (ARIMA/Prophet)
- **Prescriptivo**: Implementa simulador de políticas
- Daily Standups (15 min cada mañana)

#### **Día 4: Integración + Testing (Jueves)**

- **Frontend**: Conecta con APIs del backend
- **Backend**: Integra con modelos (API calls)
- **Predictivo**: Expone modelo como API
- **Prescriptivo**: Expone simulador como API
- **Todos**: Tests de integración
- **Todos**: Corrección de bugs críticos

#### **Día 5: Demo + Retrospectiva (Viernes)**

- **Mañana**: Documentación y testing final
- **Mediodía**: Demo al PO - Módulo de población funcionando end-to-end
- **Tarde**: Retrospectiva - Mejoras para próximo sprint

---

## ✅ **Enfoque Correcto: Vertical Slicing por Variable**

### **Concepto Clave**: Una variable completa por sprint

Cada sprint debe incluir:

- ✅ **Frontend**: Dashboards y visualizaciones de la variable
- ✅ **Backend**: APIs para consultar/manipular datos
- ✅ **Modelo Predictivo**: Forecasting de la variable
- ✅ **Modelo Prescriptivo**: Simulación de políticas sobre la variable
- ✅ **Integración**: Todo conectado y funcionando
- ✅ **Testing**: Calidad asegurada

Regla operativa por historia de usuario:

- ✅ Cada HU se planifica y ejecuta **desde cero**: setup, implementacion por capas, integracion, pruebas y documentacion
- ✅ No se consideran completas tareas aisladas de una sola capa sin cierre end-to-end

**Resultado**: **Variable completamente analizada y funcional** 🎉

---

## ⚠️ **CORRECTO vs INCORRECTO**

### ✅ **CORRECTO: Segmentación por Variable (TU ENFOQUE)**

**Tu propuesta**:

```
Sprint 1: POBLACIÓN (todos trabajan en paralelo)
├─ Frontend:      ✅ Visualizaciones de población
├─ Backend:       ✅ APIs de población  
├─ Predictivo:    ✅ Predicción poblacional
└─ Prescriptivo:  ✅ Simulación de políticas demográficas
→ RESULTADO: Módulo de población completo ✅

Sprint 2: PIB (todos trabajan en paralelo)
├─ Frontend:      ✅ Visualizaciones de PIB
├─ Backend:       ✅ APIs de PIB
├─ Predictivo:    ✅ Predicción de PIB
└─ Prescriptivo:  ✅ Simulación de políticas económicas
→ RESULTADO: Módulo de PIB completo ✅
```

**Por qué es correcto**:

- ✅ Todos trabajan en **la misma variable** al mismo tiempo
- ✅ Al final del sprint hay algo **funcional y demostrable**
- ✅ El PO ve valor tangible en cada demo
- ✅ Integración continua durante el sprint
- ✅ **Vertical Slicing** = todo el stack de la variable

---

### ❌ **INCORRECTO: Segmentación por Componente**

**Lo que NO deberías hacer**:

```
Sprint 1: Solo BACKEND de población
├─ Frontend:      ⏸️ Esperando
├─ Backend:       ✅ APIs de población
├─ Predictivo:    ⏸️ Esperando
└─ Prescriptivo:  ⏸️ Esperando
→ RESULTADO: Solo APIs sin usar ❌

Sprint 2: Solo FRONTEND de población
├─ Frontend:      ✅ Visualizaciones de población
├─ Backend:       ⏸️ Ya terminó
├─ Predictivo:    ⏸️ Esperando
└─ Prescriptivo:  ⏸️ Esperando
→ RESULTADO: Frontend sin predicciones ❌

Sprint 3: Solo MODELOS de población
├─ Frontend:      ⏸️ Ya terminó
├─ Backend:       ⏸️ Ya terminó
├─ Predictivo:    ✅ Predicción poblacional
└─ Prescriptivo:  ✅ Simulación de políticas
→ RESULTADO: Modelos no integrados ❌
```

**Por qué es incorrecto**:

- ❌ Solo 1 persona trabaja por sprint (otros esperan)
- ❌ No hay nada funcional hasta el último sprint
- ❌ Demo sin valor (solo una parte del sistema)
- ❌ **Integración al final** (Big Bang = alto riesgo)
- ❌ **Horizontal Slicing** = solo una capa

---

## 🎯 **Planificación Correcta: Vertical Slicing por Variable**

### ⚠️ **IMPORTANTE: Cada Sprint = UNA Variable COMPLETA**

Basándome en tu equipo de 4 personas y aplicando **correctamente** Vertical Slicing:

```
📦 Sprint 1: POBLACIÓN COMPLETA [1 semana]
   ├─ Frontend:      ✅ Todas las visualizaciones
   ├─ Backend:       ✅ Todas las APIs
   ├─ Predictivo:    ✅ Modelo de predicción funcional
   └─ Prescriptivo:  ✅ Simulador de políticas funcional
   → RESULTADO: Módulo de Población 100% operativo ✅

📦 Sprint 2: PIB COMPLETO [1 semana]
   ├─ Frontend:      ✅ Todas las visualizaciones económicas
   ├─ Backend:       ✅ Todas las APIs económicas
   ├─ Predictivo:    ✅ Modelo de predicción PIB funcional
   └─ Prescriptivo:  ✅ Simulador de políticas fiscales funcional
   → RESULTADO: Módulo Económico 100% operativo ✅
```

**¿Por qué 1 semana por sprint?**

- Ritmo ágil e intensivo con entregas rápidas
- Requiere trabajo paralelo altamente coordinado
- Foco en MVP (Minimum Viable Product) por sprint
- Iteraciones rápidas con feedback inmediato
- Mayor adaptabilidad a cambios

---

## 📊 **Sprint 1: POBLACIÓN COMPLETA** [1 semana]

### **Objetivo del Sprint**
>
> "Completar el análisis de población con predicciones, simulaciones y visualizaciones avanzadas"

**Sprint Goal**: "Entregar predicción poblacional y simulador de políticas demográficas funcionales"

**Tareas por Persona**:

**👨‍💻 Frontend**:

- [ ] Gráfico de línea: Evolución poblacional 2015-2024
- [ ] Gráfico de barras: Población por provincia
- [ ] Pirámide poblacional por edad
- [ ] Mapa de densidad poblacional
- [ ] Filtros (año, región)
- [ ] Integrar con API backend
- [ ] Conectar con endpoint de predicción
- [ ] Conectar con endpoint de simulación
- [ ] Tests de componentes

**🔧 Backend**:

- [ ] Modelo de datos: `Population`, `Province`
- [ ] Endpoint `GET /api/population/kpis`
- [ ] Endpoint `GET /api/population/historical`
- [ ] Endpoint `GET /api/population/by-province`
- [ ] Endpoint `GET /api/population/pyramid`
- [ ] Seeders con datos INEC
- [ ] Proxy a servicios de modelos
- [ ] Tests de integración

**🔮 Modelo Predictivo**:

- [ ] Obtener datos históricos de población (INEC)
- [ ] Limpieza y preparación de datos
- [ ] Feature engineering (tendencias, estacionalidad)
- [ ] Entrenar modelo de predicción:
  - ARIMA para series temporales
  - Prophet para tendencias
- [ ] Validación del modelo (RMSE, MAE)
- [ ] Exportar modelo (joblib/pickle)
- [ ] Crear API Flask/FastAPI:
  - `POST /api/predict/population`
  - Input: provincia, horizon (años)
  - Output: predicción + intervalos de confianza
- [ ] Notebook documentado

**⚗️ Modelo Prescriptivo**:

- [ ] Investigar políticas demográficas:
  - Programas de migración
  - Incentivos de natalidad
  - Urbanización planificada
- [ ] Definir parámetros de simulación:
  - Tasa de migración (+/-%)
  - Tasa de natalidad (+/-%)
  - Proyectos de urbanización (presupuesto)
- [ ] Implementar simulador:
  - Modelo de dinámica poblacional
  - Ecuaciones de Leslie Matrix
  - Efectos de políticas
- [ ] Crear API Flask/FastAPI:
  - `POST /api/simulate/population`
  - Input: política, parámetros, años
  - Output: escenario base vs simulado
- [ ] Notebook documentado
- [ ] Validación con casos históricos

**Integración (Día 7-8)**:

- Frontend consume APIs de Backend ✅
- Backend llama a APIs de modelos ✅
- Tests end-to-end ✅

**Demo (Día 10)**:

- Mostrar dashboard de población ✅
- Ejecutar predicción en vivo ✅
- Simular política y ver resultados ✅
- **PO ACEPTA** ✅

**Entregable**: Módulo de Población 100% funcional 🎉

---

## 📊 **Cronograma Completo Recomendado (CORRECTO)**

```
✅ Sprint 1: POBLACIÓN COMPLETA           [1 semana]
✅ Sprint 2: PIB COMPLETO                 [1 semana]  
✅ Sprint 3: POBREZA COMPLETA             [1 semana]
✅ Sprint 4: DESEMPLEO + SEGURIDAD        [1 semana]
✅ Sprint 5: REFINAMIENTO + LOGIN         [1 semana]
```

**Total**: 5 semanas (~1.5 meses)

### 🎯 **Por qué esta estructura ES la correcta**

1. **Vertical Slicing Real**: Cada sprint entrega valor completo de una variable
2. **Trabajo Paralelo**: Las 4 personas trabajan simultáneamente
3. **Incremento Liberable**: Al final de cada sprint hay funcionalidad desplegable
4. **Sin Dependencias**: No hay sprints que dependan de otros para mostrar valor
5. **Demos Impactantes**: Cada demo muestra un módulo completo funcionando

---

## 🗓️ **Cronograma de Sprints (Vertical Slicing)**

### **Duración**: 1 semana por sprint (todos uniformes)

```
✅ Sprint 1: POBLACIÓN COMPLETA                [1 semana]
   → Frontend + Backend + Predictivo + Prescriptivo
   
✅ Sprint 2: PIB COMPLETO                      [1 semana]
   → Frontend + Backend + Predictivo + Prescriptivo
   
✅ Sprint 3: POBREZA COMPLETA                  [1 semana]
   → Frontend + Backend + Predictivo + Prescriptivo
   
✅ Sprint 4: DESEMPLEO + SEGURIDAD             [1 semana]
   → Frontend + Backend + Predictivo + Prescriptivo
   
✅ Sprint 5: REFINAMIENTO + LOGIN              [1 semana]
   → Pulido final + Autenticación + Repositorio de Datos
```

**Total**: 5 semanas (~1.5 meses)

### 📐 **Principio Fundamental: Vertical Slicing**

Cada sprint debe atravesar TODAS las capas del sistema:

```
╔════════════════════════════════════════╗
║  SPRINT N: [VARIABLE]                  ║
╠════════════════════════════════════════╣
║  🎨 Frontend (User Interface)          ║
║  ↕                                     ║
║  🔧 Backend (APIs + Business Logic)    ║
║  ↕                                     ║
║  💾 Database (Data Layer)              ║
║  ↕                                     ║
║  🔮 ML Predictivo (Forecasting)        ║
║  ↕                                     ║
║  ⚗️ ML Prescriptivo (Simulation)       ║
╚════════════════════════════════════════╝
       ↓
   INCREMENTO COMPLETO ✅
```

---

## 📊 **Estructura Detallada por Sprint**

---

---

## 📘 **GUÍA COMPLETA: Vertical Slicing en SCRUM**

### 🎯 **¿Qué es Vertical Slicing?**

**Definición**:
> Vertical Slicing es la técnica de dividir el trabajo en incrementos que atraviesan todas las capas técnicas del sistema, entregando funcionalidad completa end-to-end.

**Metáfora del Pastel** 🍰:

```
Horizontal Slicing (❌ INCORRECTO):
┌─────────────────────────┐  ← Sprint 1: Solo UI
├─────────────────────────┤  ← Sprint 2: Solo Backend
├─────────────────────────┤  ← Sprint 3: Solo Base de Datos
└─────────────────────────┘  ← Sprint 4: Integración
                              = Solo al final hay pastel completo

Vertical Slicing (✅ CORRECTO):
┌──┬──┬──┬──┬──┐
│  │  │  │  │  │  Cada rebanada = funcionalidad completa
│  │  │  │  │  │  Sprint 1 entrega una rebanada
│  │  │  │  │  │  Sprint 2 entrega otra rebanada
└──┴──┴──┴──┴──┘  = Cada sprint hay pastel para probar
```

### ✅ **Beneficios del Vertical Slicing**

1. **Feedback Temprano** 🔄
   - El PO ve funcionalidad real desde el Sprint 1
   - Se pueden ajustar prioridades basándose en valor demostrado
   - Usuarios pueden probar features completas

2. **Reducción de Riesgos** 🛡️
   - Integración continua en lugar de "Big Bang" al final
   - Problemas técnicos se descubren temprano
   - Menor costo de corrección

3. **Motivación del Equipo** 🚀
   - Satisfacción de ver features completas funcionando
   - Demos más impactantes
   - Sensación de progreso real

4. **Flexibilidad** 🔀
   - Se puede parar el proyecto en cualquier sprint con valor entregado
   - Fácil cambiar prioridades entre sprints
   - Incrementos realmente "potencialmente liberables"

### 🔧 **Cómo Aplicar Vertical Slicing en Este Proyecto**

#### **Estructura por Variable (Correcto)**

**Sprint 1: POBLACIÓN**

```
Día 1-2: Planning & Setup
├─ Frontend:      Diseña wireframes de componentes de población
├─ Backend:       Define esquema BD para población
├─ Predictivo:    Descarga y explora datos INEC
└─ Prescriptivo:  Investiga políticas demográficas

Día 3-10: Desarrollo Paralelo
├─ Frontend:      Implementa visualizaciones (gráficos, mapas)
├─ Backend:       Desarrolla endpoints REST + seeders
├─ Predictivo:    Entrena modelo ARIMA/Prophet
└─ Prescriptivo:  Implementa simulador de políticas

Día 11-12: Integración
├─ Frontend ↔ Backend:        Conectar componentes con APIs
├─ Backend ↔ ML Services:     Integrar llamadas a modelos
└─ Testing E2E:               Flujo completo funciona

Día 13-14: Testing & Demo
├─ Bug fixing
├─ Documentación
├─ Demo al PO: Módulo población completo ✅
└─ Retrospectiva
```

**Resultado**: Al final del Sprint 1, tienes un módulo de POBLACIÓN 100% funcional que se puede desplegar.

---

## 📚 **SCRUM: Todo lo que el Equipo Debe Saber**

### 🎭 **1. Roles en SCRUM**

#### **👔 Product Owner (PO)**

**Responsabilidades**:

- ✅ Maximizar el valor del producto
- ✅ Gestionar el Product Backlog (priorizar, refinar)
- ✅ Asegurar que el backlog sea visible y claro
- ✅ Aceptar o rechazar incrementos en la Sprint Review
- ✅ Comunicar la visión del producto al equipo

**Lo que NO debe hacer**:

- ❌ Decirle al equipo CÓMO implementar las historias
- ❌ Agregar trabajo durante el sprint sin consenso
- ❌ Microgestionar al equipo de desarrollo

**Características clave**:

- Tiene autoridad para tomar decisiones sobre el producto
- Es UNA sola persona (no un comité)
- Disponible para aclarar dudas del equipo
- Participa en todas las ceremonias

---

#### **🎯 Scrum Master (SM)**

**Responsabilidades**:

- ✅ Facilitar eventos de SCRUM (no solo moderar)
- ✅ Remover impedimentos que bloquean al equipo
- ✅ Coaching al equipo en prácticas ágiles
- ✅ Proteger al equipo de interrupciones externas
- ✅ Promover la auto-organización del equipo
- ✅ Ayudar al PO a gestionar el backlog efectivamente

**Lo que NO debe hacer**:

- ❌ Actuar como "jefe" del equipo
- ❌ Asignar tareas a miembros del equipo
- ❌ Tomar decisiones técnicas por el equipo

**Características clave**:

- Es un **líder servicial** (servant leader)
- Se enfoca en el proceso, no en el contenido técnico
- Mide y mejora la efectividad del equipo

---

#### **👨‍💻 Development Team (Equipo de Desarrollo)**

**Responsabilidades**:

- ✅ Entregar incrementos "Done" cada sprint
- ✅ Auto-organizarse para cumplir el Sprint Goal
- ✅ Estimar historias de usuario
- ✅ Mantener la calidad técnica (tests, refactoring)
- ✅ Participar activamente en todas las ceremonias

**Características**:

- **Multifuncional**: Tiene todas las habilidades necesarias
- **Auto-organizado**: Decide CÓMO hacer el trabajo
- **No tiene sub-equipos**: Todos son "Developers" (sin títulos)
- **Tamaño ideal**: 3-9 personas

**En este proyecto**:

```
Equipo de 4 personas:
├─ Developer 1: Frontend (React/TypeScript)
├─ Developer 2: Backend (Node.js/Python + PostgreSQL)
├─ Developer 3: ML Predictivo (Python/Scikit-learn)
└─ Developer 4: ML Prescriptivo (Python/Simulaciones)
```

---

### 🎪 **2. Ceremonias de SCRUM**

#### **📅 Sprint Planning** [2-4 horas para sprint de 1 semana]

**Objetivo**: Definir el trabajo del próximo sprint

**Agenda**:

```
Participantes: Todo el equipo + PO + SM
Duración: 2-3h para 1 semana

Parte 1: ¿QUÉ vamos a hacer? (1-1.5h)
├─ PO presenta historias priorizadas del backlog
├─ Equipo hace preguntas de aclaracion
├─ Equipo selecciona historias que se compromete a completar
└─ Se define el Sprint Goal

Parte 2: ¿CÓMO lo vamos a hacer? (2h)
├─ Equipo descompone historias en tareas técnicas
├─ Identifican dependencias
├─ Verifican capacidad del equipo
└─ Crean el Sprint Backlog
```

**Resultado**:

- ✅ Sprint Goal claro
- ✅ Sprint Backlog con historias seleccionadas
- ✅ Compromiso del equipo

**Ejemplo Sprint Goal**:
> "Entregar módulo de Población con visualizaciones, APIs, predicción y simulación completamente funcional y probado"

---

#### **🏃 Daily Scrum (Daily Standup)** [15 minutos]

**Objetivo**: Sincronizar el trabajo diario y adaptar el plan

**Formato**:

```
Participantes: Development Team (PO y SM opcionales)
Duración: 15 minutos MAX
Horario: Mismo horario todos los días
Lugar: Mismo lugar (presencial o virtual)

Cada miembro responde:
1. ¿Qué hice ayer que ayudó al Sprint Goal?
2. ¿Qué haré hoy para avanzar hacia el Sprint Goal?
3. ¿Veo algún impedimento que bloquee mi trabajo?
```

**⚠️ Errores comunes a evitar**:

- ❌ Convertirlo en "reporte al jefe"
- ❌ Resolver problemas técnicos (hacer después)
- ❌ Que dure más de 15 minutos
- ❌ Que solo hable el Scrum Master

**✅ Buenas prácticas**:

- Mantenerse de pie (para que sea corto)
- Enfocarse en el Sprint Goal
- Identificar impedimentos, no resolverlos ahí
- Si hay temas largos, programar "parking lot" después

---

#### **📦 Sprint Review (Demo)** [1-2 horas]

**Objetivo**: Inspeccionar el incremento y adaptar el Product Backlog

**Agenda**:

```
Participantes: Todo el equipo + Stakeholders
Duración: 1h para sprint de 1 semana

Estructura:
├─ PO explica qué se completó y qué no (10 min)
├─ Development Team hace DEMO del incremento (60 min)
│   └─ Mostrar funcionalidad end-to-end funcionando
├─ Stakeholders dan feedback (30 min)
│   └─ ¿Esto resuelve sus necesidades?
└─ Discusión del Product Backlog (20 min)
    └─ Ajustar prioridades basándose en lo aprendido
```

**✅ Una buena demo**:

- Muestra funcionalidad REAL (no slides ni mockups)
- Es interactiva (stakeholders pueden probar)
- Se enfoca en valor de negocio, no en código
- Celebra el logro del equipo 🎉

**Ejemplo demo Sprint 1 (Población)**:

```
1. "Voy a iniciar sesión en el dashboard..." [LOGIN]
2. "Aquí vemos los KPIs de población actuales..." [OVERVIEW]
3. "Podemos filtrar por provincia y ver evolución histórica..." [FILTROS]
4. "El mapa muestra la densidad poblacional por región..." [MAPA]
5. "Ahora voy a hacer una predicción para los próximos 5 años..." [PREDICCIÓN]
   → Mostrar gráfico con intervalos de confianza
6. "Finalmente, simulo una política de incentivos migratorios..." [SIMULACIÓN]
   → Comparar escenario base vs simulado
7. "Todo esto está respaldado por APIs documentadas..." [SWAGGER]
```

**Resultado**:

- ✅ PO acepta o rechaza el incremento
- ✅ Feedback concreto para próximos sprints
- ✅ Product Backlog actualizado

---

#### **🔄 Sprint Retrospective** [45 min - 1.5 horas]

**Objetivo**: Mejorar continuamente el proceso del equipo

**Agenda**:

```
Participantes: Development Team + SM (PO opcional)
Duración: 1h para sprint de 1 semana

1. Set the Stage (15 min)
   └─ Crear ambiente seguro, recordar objetivo

2. Gather Data (30 min)
   ├─ ¿Qué salió bien? (➕)
   ├─ ¿Qué no salió bien? (➖)
   └─ ¿Qué aprendimos? (💡)

3. Generate Insights (30 min)
   └─ ¿Por qué pasaron estas cosas?

4. Decide What to Do (20 min)
   └─ Seleccionar 1-3 acciones concretas

5. Close (5 min)
   └─ Compromiso del equipo
```

**Técnicas populares**:

- **Start, Stop, Continue**: ¿Qué empezar, qué parar, qué continuar?
- **4 Ls**: Liked, Learned, Lacked, Longed for
- **Sailboat**: ¿Qué nos impulsa (viento)? ¿Qué nos frena (ancla)?

**Ejemplo de acciones concretas**:

- ✅ "Implementar pair programming para features complejas"
- ✅ "Agregar pre-commit hooks para linting"
- ✅ "Hacer code review en máximo 4 horas"
- ❌ "Mejorar la comunicación" (muy vago)

**⚠️ Lo MÁS importante**:

- Este es el espacio para mejorar el PROCESO
- Debe ser un espacio seguro (sin culpas)
- Las acciones deben ser CONCRETAS y MEDIBLES
- Revisar acciones del sprint anterior al inicio

---

### 📋 **3. Artefactos de SCRUM**

#### **📚 Product Backlog**

**Definición**: Lista ordenada de todo lo que se necesita en el producto

**Características**:

- ✅ Es dinámico (cambia constantemente)
- ✅ Es priorizado por el PO
- ✅ Los ítems en el tope están más refinados
- ✅ Es transparente y visible para todos

**Estructura típica de un ítem**:

```markdown
### Historia de Usuario: HU-001

**Como** analista de datos  
**Quiero** ver KPIs de población en tiempo real  
**Para** tomar decisiones informadas  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 1  

**Criterios de Aceptación**:
- [ ] Se muestran 4 KPIs: Población total, Crecimiento, Densidad, Edad promedio
- [ ] Los datos se actualizan desde la API real
- [ ] Hay comparación con año anterior (% cambio)
- [ ] Carga en menos de 2 segundos
- [ ] Es responsive (móvil y desktop)

**Notas Técnicas**:
- Usar componente KPICard existente
- Endpoint: GET /api/population/kpis
- Cache de 1 hora permitido

**Definition of Done**:
- [ ] Código en repositorio
- [ ] Tests unitarios (>70% coverage)
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Documentación actualizada
```

**Refinement del Backlog**:

- Sesiones periódicas (1-2h por semana)
- Equipo estima historias con Planning Poker
- Se aclaran dudas y se dividen historias grandes

---

#### **📝 Sprint Backlog**

**Definición**: Set de ítems del Product Backlog seleccionados para el sprint + plan para entregarlos

**Contiene**:

- Sprint Goal
- Historias de usuario seleccionadas
- Tareas técnicas para completar las historias
- Responsables (auto-asignados)

**Ejemplo Sprint Backlog (Sprint 1 - Población)**:

```markdown
## Sprint 1: POBLACIÓN COMPLETA
**Sprint Goal**: Entregar módulo de población con visualizaciones, APIs, predicción y simulación
**Duración**: 1 semana (5 días laborables)
**Fecha inicio**: 3 de marzo 2026
**Fecha fin**: 7 de marzo 2026

### Historias Comprometidas:
1. HU-F1: KPIs de población [5 pts] → Frontend
2. HU-F2: Gráficos de evolución [8 pts] → Frontend
3. HU-F3: Mapa de densidad [8 pts] → Frontend
4. HU-F4: Panel de predicción [5 pts] → Frontend
5. HU-F5: Panel de simulación [5 pts] → Frontend
6. HU-B1: APIs de población [13 pts] → Backend
7. HU-B2: Proxy a modelos ML [5 pts] → Backend
8. HU-P1: Modelo predictivo [13 pts] → Data Scientist 1
9. HU-PR1: Modelo prescriptivo [13 pts] → Data Scientist 2

**Total**: 75 Story Points

### Tareas por Día (Ejemplo):
Día 1:
├─ [Frontend] Crear servicio populationService.ts
├─ [Backend] Setup PostgreSQL + Prisma schema
├─ [Predictivo] Descargar datos INEC y EDA
└─ [Prescriptivo] Investigar políticas demográficas

Día 2:
├─ [Frontend] Componente PopulationKPICard
├─ [Backend] Endpoint GET /api/population/kpis
├─ [Predictivo] Feature engineering
└─ [Prescriptivo] Definir parámetros de simulación
...
```

**Daily updates**: El equipo actualiza el Sprint Backlog diariamente (tareas completadas, nuevas tareas identificadas)

---

#### **🎁 Increment (Incremento)**

**Definición**: La suma de todos los ítems completados del Product Backlog durante el sprint actual + los incrementos de sprints anteriores

**Características del Incremento**:

- ✅ Debe estar "Done" (cumple Definition of Done)
- ✅ Debe ser **potencialmente liberable** (puede desplegarse a producción)
- ✅ Debe funcionar sin importar si el PO lo libera o no
- ✅ Es acumulativo (incluye trabajo previo)

**Ejemplo**:

```
Sprint 1: Incremento = Módulo Población
Sprint 2: Incremento = Módulo Población + Módulo PIB
Sprint 3: Incremento = Módulo Población + Módulo PIB + Módulo Pobreza
...
```

---

### ✅ **4. Definition of Done (DoD)**

**Definición**: Checklist compartido de criterios que deben cumplirse para considerar un ítem como "Done"

#### **DoD para Historia de Usuario**

```markdown
✅ **Código**:
- [ ] Código implementado y funcionando
- [ ] Code review aprobado por al menos 1 peer
- [ ] Sin conflictos en merge
- [ ] Commiteado en rama correcta (dev/main)

✅ **Testing**:
- [ ] Tests unitarios escritos (coverage >70%)
- [ ] Tests de integración pasando
- [ ] Tests manuales realizados
- [ ] Sin bugs críticos o bloqueantes
- [ ] Probado en múltiples navegadores (si aplica)

✅ **Documentación**:
- [ ] Código comentado (JSDoc/Docstrings)
- [ ] README actualizado si aplica
- [ ] Swagger/OpenAPI actualizado (backend)
- [ ] CHANGELOG actualizado

✅ **Calidad**:
- [ ] Linting pasando (ESLint/Pylint)
- [ ] Sin vulnerabilidades de seguridad conocidas
- [ ] Performance aceptable (métricas definidas)
- [ ] Accesibilidad validada (WCAG AA)

✅ **Despliegue**:
- [ ] Desplegado en ambiente de staging
- [ ] Validado por QA (si existe rol)
- [ ] Demo realizada y aprobada por PO
- [ ] Listo para producción
```

#### **DoD para Sprint Completo**

```markdown
✅ Todas las historias comprometidas están "Done" (según DoD de HU)
✅ Tests de regresión pasando
✅ Performance meets criteria (Lighthouse >85)
✅ Documentación técnica actualizada
✅ Demo realizada con stakeholders
✅ PO acepta el incremento
✅ Código mergeado a rama principal
✅ Retrospectiva completada y acciones definidas
```

---

### 🎯 **5. Valores de SCRUM**

Todo el equipo debe encarnar estos 5 valores:

#### **1. Compromiso (Commitment)** 🤝

- El equipo se compromete a alcanzar el Sprint Goal
- No se compromete individualmente, sino como equipo
- Si alguien está bloqueado, otros ayudan

#### **2. Coraje (Courage)** 💪

- Coraje para comprometerse a metas desafiantes
- Coraje para decir "no" cuando algo no es factible
- Coraje para admitir errores en la retrospectiva
- Coraje para probar cosas nuevas

#### **3. Foco (Focus)** 🎯

- Enfocarse en el Sprint Goal
- No aceptar trabajo extra durante el sprint
- Evitar multitasking innecesario
- Terminar historias antes de empezar nuevas (Work In Progress limitado)

#### **4. Apertura (Openness)** 🔓

- Transparencia sobre el progreso real
- Abiertos a feedback y colaboración
- Compartir conocimiento dentro del equipo
- Ser honestos sobre impedimentos

#### **5. Respeto (Respect)** 🙏

- Respetar las habilidades y experiencia de todos
- Respetar los roles (PO decide QUÉ, Equipo decide CÓMO)
- Escuchar opiniones diferentes
- Constructividad en las críticas

---

### 📊 **6. Métricas Importantes en SCRUM**

#### **Velocity (Velocidad)**

- **Qué es**: Story Points completados por sprint
- **Para qué**: Predecir cuánto trabajo puede asumir el equipo
- **Ejemplo**: Si en Sprint 1 completas 75 pts, y en Sprint 2 completas 68 pts, tu velocidad promedio es ~72 pts

#### **Burndown Chart**

- **Qué es**: Gráfico de trabajo restante vs tiempo
- **Para qué**: Ver si el equipo está on-track para completar el sprint

```
Trabed remaining ^
                 |
              100|●
                 | \
               75|  ●
                 |   \
               50|    ●---●  Ideal
                 |         \
               25|          ●
                 |           \
                0|____________●___> Time
                  D1 D3 D5 D7 D10
```

#### **Definition of Done Compliance**

- % de historias que cumplen DoD al primer intento
- Meta: >90%

#### **Sprint Goal Success Rate**

- % de sprints donde se alcanza el Sprint Goal
- Meta: >80%

#### **Cycle Time**

- Tiempo promedio desde que se empieza una historia hasta que se completa
- Útil para identificar cuellos de botella

---

### ⚠️ **7. Errores Comunes a Evitar**

#### **❌ Scrum-But**
>
> "Hacemos Scrum, PERO no hacemos retrospectivas"  
> "Hacemos Scrum, PERO el sprint goal siempre cambia"  
> "Hacemos Scrum, PERO el PO asigna tareas"  

**Solución**: Scrum es un framework completo. Si quitas partes, ya no es Scrum.

#### **❌ Waterfall disfrazado de Scrum**

```
❌ Sprint 1: Solo análisis
❌ Sprint 2: Solo diseño  
❌ Sprint 3: Solo implementación
❌ Sprint 4: Solo testing
```

Esto NO es Scrum. Cada sprint debe entregar incremento funcional.

#### **❌ Sprints sin Sprint Goal**

- El equipo trabaja en historias sin un objetivo unificador
- Resultado: trabajo desconectado, sin coherencia

**Solución**: Siempre define un Sprint Goal claro en el Planning.

#### **❌ "No tenemos tiempo para ceremonias"**

- Saltar el Daily Standup porque "todos saben qué hacer"
- Hacer retrospectivas "cuando haya problemas" solamente

**Solución**: Las ceremonias SON parte del trabajo, no extra.

#### **❌ Equipo esperando al "jefe" en el Daily**

- Daily Standup como reporte al Scrum Master o PO
- Equipo no se auto-organiza

**Solución**: El Daily es PARA el equipo, no para los líderes.

---

### 🎓 **8. Mejores Prácticas para Este Proyecto**

#### **✅ Pair Programming en Features Complejas**

- Especialmente útil cuando Frontend integra con Backend
- O cuando se integran modelos ML con APIs

#### **✅ Code Review Obligatorio**

- Nadie hace merge de su propio código
- Review en máximo 4 horas para no bloquear

#### **✅ Trunk-Based Development**

```
main (producción)
  ↑
dev (staging)
  ↑
feature/population-kpis
feature/gdp-prediction
```

- Features branches cortas (1-3 días máx)
- Merge frecuente a dev

#### **✅ API-First Development**

- Backend documenta API (Swagger) antes de implementar
- Frontend puede hacer mocks mientras Backend desarrolla
- Ambos trabajan en paralelo sin bloquearse

#### **✅ Tests Automatizados**

```
Pirámide de Testing:
    ┌────┐
    │ E2E│  ← 10% (tests end-to-end)
   ┌┴────┴┐
   │ Integr│  ← 20% (tests de integración)
  ┌┴───────┴┐
  │  Unit    │  ← 70% (tests unitarios)
  └──────────┘
```

#### **✅ Definition of Done Visible**

- Poster en la pared (si presencial)
- Checklist en cada Pull Request template
- Revisión en Sprint Review

#### **✅ Retrospective Actions Tracking**

```markdown
## Acciones de Retrospectiva - Sprint 1

✅ [DONE] Implementar pre-commit hooks para linting
   └─ Responsable: Developer 2
   └─ Fecha: 5 de marzo

🔄 [IN PROGRESS] Documentar guía de setup del ambiente
   └─ Responsable: Developer 1
   └─ Fecha límite: 10 de marzo

⏳ [PENDING] Configurar Sentry para error tracking
   └─ Responsable: Developer 3
   └─ Fecha límite: 12 de marzo
```

---

### 🚀 **9. Checklist de Inicio de Proyecto**

**Antes del Sprint 1**:

#### **Organizacional**

- [ ] Definir claramente quién es el Product Owner
- [ ] Definir quién es el Scrum Master (puede ser rotating)
- [ ] Conformar el Development Team (4 personas)
- [ ] Acordar horarios de ceremonias
- [ ] Definir canales de comunicación (Slack/Discord)

#### **Técnico**

- [ ] Repositorio Git configurado
- [ ] Estructura de branches definida
- [ ] CI/CD básico configurado
- [ ] Ambientes establecidos (dev, staging, prod)
- [ ] Definition of Done acordada y visible

#### **Product Backlog**

- [ ] Product Backlog inicial creado
- [ ] Primeros 2-3 sprints refinados
- [ ] Sistema de estimación acordado (Story Points)
- [ ] Tool de gestión configurada (Jira/Linear/Trello)

#### **Conocimiento Compartido**

- [ ] Equipo capacitado en SCRUM básico
- [ ] Visión del producto comunicada
- [ ] Arquitectura técnica discutida
- [ ] Convenciones de código definidas

---

## 🔧 **Sprint 1: POBLACIÓN COMPLETA** [1 semana]

### **Objetivo del Sprint**
>
> "Como equipo, queremos establecer la infraestructura técnica y autenticación para que podamos desarrollar funcionalidades sobre una base sólida"

### **🎯 Épica**: Infraestructura y Autenticación

#### **📝 Historias de Usuario**

### **Historia de Usuario: HU-001**

**Como** desarrollador del equipo  
**Quiero** configurar el entorno de desarrollo completo  
**Para** que todos puedan trabajar eficientemente desde el primer día  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 0 (Setup)  

**Criterios de Aceptación**:

- [ ] Repositorio Git configurado con ramas (dev, staging, main)
- [ ] Docker Compose con servicios (Frontend, Backend, PostgreSQL, Redis)
- [ ] Variables de entorno documentadas (.env.example)
- [ ] README con instrucciones de setup paso a paso
- [ ] Scripts de inicialización automatizados (setup.sh)
- [ ] Documentación de arquitectura técnica

**Notas Técnicas**:

- Usar Docker Compose v2
- PostgreSQL 15+
- Redis para cache y sesiones
- Incluir healthchecks en containers

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Documentación completa
- [ ] Todo el equipo puede levantar el proyecto localmente
- [ ] Ambientes dev y staging funcionando

### **Historia de Usuario: HU-002**

**Como** usuario del sistema  
**Quiero** registrarme e iniciar sesión de forma segura  
**Para** acceder al dashboard y proteger mis datos  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 13 Story Points  
**Sprint**: Sprint 0 (Setup)  

**Criterios de Aceptación**:

- [ ] Formulario de login funcional con diseño responsive
- [ ] Formulario de registro con validación de campos
- [ ] API `POST /auth/login` retorna JWT token
- [ ] API `POST /auth/register` con validaciones (email único, password >8 chars)
- [ ] Refresh token implementado (duración: 7 días)
- [ ] Protección de rutas en frontend (redirect a /auth si no autenticado)
- [ ] Manejo de errores (credenciales incorrectas, usuario ya existe)
- [ ] Logout funcional que elimina tokens

**Notas Técnicas**:

- Usar JWT con expire time de 1 hora
- Almacenar tokens en httpOnly cookies
- Encriptar passwords con bcrypt (salt rounds: 10)
- Validar con Zod en backend
- Axios interceptor para refresh automático

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests unitarios (>70% coverage)
- [ ] Tests de integración para flujo completo
- [ ] Documentación API en Swagger
- [ ] Code review aprobado
- [ ] Desplegado en staging
- [ ] Demo aprobada por PO

### **Historia de Usuario: HU-003**

**Como** administrador del sistema  
**Quiero** gestionar usuarios y sus permisos  
**Para** controlar quién accede a qué información  

**Prioridad**: Media ⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 5 (Refinamiento)  

**Criterios de Aceptación**:

- [ ] Tres roles definidos: Admin, Analyst, Viewer
- [ ] CRUD completo de usuarios (solo admins)
- [ ] Tabla de usuarios con búsqueda y paginación
- [ ] Modal para crear/editar usuario
- [ ] Confirmación antes de eliminar usuario
- [ ] Permisos por RBAC (Admin: todo, Analyst: lectura/exportación, Viewer: solo lectura)
- [ ] Middleware que valida permisos por ruta

**Notas Técnicas**:

- Tabla `users` con columna `role: enum('admin', 'analyst', 'viewer')`
- Endpoints: GET/POST/PUT/DELETE `/api/users`
- Middleware `requireRole(['admin'])` para proteger rutas
- Frontend: ocultar botones según permisos del usuario actual

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests unitarios (>70% coverage)
- [ ] Tests de permisos (intentar acceso no autorizado)
- [ ] Documentación de roles y permisos
- [ ] Code review aprobado
- [ ] Desplegado en staging
- [ ] Demo aprobada por PO

#### **✅ Tareas por Equipo**

**Backend** (3-4 días):

- [ ] Configurar proyecto (Node.js/Python + Express/FastAPI)
- [ ] Setup PostgreSQL con Prisma/SQLAlchemy
- [ ] Implementar modelo User
- [ ] Crear endpoints `/auth/login`, `/auth/register`, `/auth/refresh`
- [ ] Middleware de autenticación JWT
- [ ] Tests unitarios de autenticación

**Frontend** (3-4 días):

- [ ] Mejorar componente Auth.tsx (ya existe)
- [ ] Conectar con API real (reemplazar mock)
- [ ] Implementar interceptor de axios para tokens
- [ ] Manejo de errores de autenticación
- [ ] Redireccionamiento automático en logout

**DevOps** (2-3 días):

- [ ] Docker Compose para desarrollo
- [ ] Scripts de inicialización de BD
- [ ] CI/CD básico (GitHub Actions)
- [ ] Configuración de staging

**Modelos** (Preparación):

- [ ] Investigar datasets disponibles
- [ ] Documentar fuentes de datos
- [ ] Preparar ambiente Python (Jupyter)

#### **📦 Entregables**

- ✅ Login funcional end-to-end
- ✅ Ambiente de desarrollo dockerizado
- ✅ Pipeline CI/CD configurado
- ✅ Documentación técnica

---

## � **Sprint 2: PIB** [1 semana]

### **Sprint Goal**
>
> "Entregar análisis completo de población con visualizaciones, APIs, predicciones y simulaciones"

### **Definition of Done (DoD)**

✅ Todos los gráficos de población funcionan  
✅ API responde con datos reales de INEC  
✅ Modelo predictivo hace forecasting  
✅ Modelo prescriptivo simula políticas  
✅ Tests (>70% coverage)  
✅ Documentación actualizada  
✅ Demo aprobada por PO  

---

### **🎯 Historias de Usuario por Rol**

Cada persona implementa **la misma variable (Población)** desde su especialidad:

---

#### **👨‍💻 FRONTEND: Visualizaciones de Población**

### **Historia de Usuario: HU-F1**

**Como** analista de datos  
**Quiero** ver KPIs poblacionales en la vista general  
**Para** tener un resumen rápido del estado demográfico del país  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 5 Story Points  
**Sprint**: Sprint 1 (Población)  

**Criterios de Aceptación**:

- [ ] 4 KPIs visibles: Población total, Crecimiento anual (%), Densidad (hab/km²), Edad promedio
- [ ] Datos obtenidos desde API `GET /api/population/kpis`
- [ ] Comparación vs año anterior con indicador visual (↑↓%)
- [ ] Loading skeleton mientras carga los datos
- [ ] Manejo de errores con mensaje amigable
- [ ] Responsive en móvil y desktop
- [ ] Carga en menos de 2 segundos

**Notas Técnicas**:

- Reutilizar componente `KPICard` existente en `src/components/molecules/`
- Servicio: `populationService.ts` con axios
- Actualizar `OverviewSection.tsx` para integrar los KPIs
- Cache de 1 hora permitido en el backend
- Formato de números: usar Intl.NumberFormat para separadores de miles

**Definition of Done**:

- [ ] Código en repositorio (rama feature/population-kpis)
- [ ] Tests unitarios con React Testing Library (>70% coverage)
- [ ] Tests de integración con API mockeada
- [ ] Manejo de estados: loading, error, success
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Documentación actualizada
- [ ] Demo aprobada por PO

---

### **Historia de Usuario: HU-F2**

**Como** usuario del sistema  
**Quiero** ver gráficos de evolución poblacional interactivos  
**Para** identificar tendencias demográficas históricas y actuales  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 1 (Población)  

**Criterios de Aceptación**:

- [ ] Gráfico de línea: Población total 2015-2024 (usando Recharts)
- [ ] Gráfico de barras: Top 10 provincias por población
- [ ] Pirámide poblacional por edad y género (grupos: 0-14, 15-64, 65+)
- [ ] Filtros interactivos por año y región
- [ ] Botón "Exportar" (PDF/Excel) funcional
- [ ] Tooltips informativos al hacer hover
- [ ] Leyendas claras en todos los gráficos
- [ ] Responsive en diferentes tamaños de pantalla

**Notas Técnicas**:

- Componentes a crear:
  - `PopulationTrendChart.tsx` (gráfico de línea)
  - `ProvinceBarChart.tsx` (gráfico de barras)
  - `AgeGenderPyramid.tsx` (pirámide poblacional)
- Integrar con componente `FilterBar` existente
- Conectar con función `exportToPDF` de `exportUtils.ts`
- API endpoint: `GET /api/population/historical?start=2015&end=2024`
- Colores: usar tema de Tailwind (palette azul-verde)

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests de componentes individuales (>70% coverage)
- [ ] Tests de integración con filtros
- [ ] Exportación funciona correctamente
- [ ] Gráficos son accesibles (ARIA labels)
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

---

### **Historia de Usuario: HU-F3**

**Como** usuario del sistema  
**Quiero** ver un mapa de densidad poblacional interactivo  
**Para** realizar análisis geográfico y comparar provincias visualmente  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 1 (Población)  

**Criterios de Aceptación**:

- [ ] Mapa coroplético de Ecuador implementado con Leaflet
- [ ] Colores dinámicos por densidad poblacional (habitantes/km²)
- [ ] Leyenda de colores visible y clara
- [ ] Tooltip al hacer hover mostrando: nombre provincia, población, densidad
- [ ] Click en provincia abre modal con información detallada
- [ ] Modal incluye: gráficos mini, estadísticas, comparación con nacional
- [ ] Zoom y pan funcionales en el mapa
- [ ] Responsive en diferentes dispositivos

**Notas Técnicas**:

- Actualizar `EcuadorMapInner.tsx` con datos de población
- Integrar GeoJSON de `public/data/ecuador.geojson`
- API: `GET /api/population/by-province?year=2024`
- Escala de colores: usar d3-scale o similar
  - Colores: #f7fbff (baja) → #08519c (alta)
- Crear modal `ProvinceDetailModal.tsx`
- Librerías: react-leaflet, leaflet

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests de componente de mapa (>70% coverage)
- [ ] Tests de modal de detalle
- [ ] Interacciones funcionan correctamente (hover, click, zoom)
- [ ] Performance optimizada (renderizado de 24 provincias <1s)
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Accesibilidad validada (teclado navegable)
- [ ] Demo aprobada por PO

---

### **Historia de Usuario: HU-F4**

**Como** planificador estratégico  
**Quiero** ver predicciones poblacionales basadas en IA  
**Para** realizar planificación a futuro con datos proyectados  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 5 Story Points  
**Sprint**: Sprint 1 (Población)  

**Criterios de Aceptación**:

- [ ] Gráfico que muestra datos históricos (2015-2024) + predicción (2025-2030)
- [ ] Intervalos de confianza (95%) sombreados visualmente
- [ ] Selector de provincia con todas las provincias disponibles
- [ ] Selector de horizonte de predicción (1-10 años)
- [ ] Indicadores de precisión del modelo: R² y RMSE mostrados
- [ ] Botón "Generar Predicción" con loading state
- [ ] Mensaje explicativo sobre limitaciones del modelo

**Notas Técnicas**:

- Actualizar `PredictionSection.tsx` para población
- API: `POST /api/predict/population`
  - Body: `{ province: string, years: number }`
  - Response: `{ predictions: [], confidence_interval: {}, metrics: {} }`
- Componente: `PopulationForecastChart.tsx` usando Recharts
- Mostrar área sombreada para intervalos de confianza
- Loading spinner durante predicción (puede tardar 5-10s)

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests del componente (>70% coverage)
- [ ] Tests de integración con API mockeada
- [ ] Manejo de errores (modelo no disponible, timeout)
- [ ] Loading state implementado
- [ ] Explicaciones claras para usuarios no técnicos
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

---

### **Historia de Usuario: HU-F5**

**Como** analista de políticas públicas  
**Quiero** simular políticas demográficas y ver su impacto  
**Para** evaluar intervenciones antes de implementarlas  

**Prioridad**: Media ⭐⭐  
**Estimación**: 5 Story Points  
**Sprint**: Sprint 1 (Población)  

**Criterios de Aceptación**:

- [ ] Panel de simulación con 3 políticas disponibles:
  - [ ] Incentivos de migración (ajuste de +/-% en tasa migratoria)
  - [ ] Programas de natalidad (ajuste de +/-% en tasa de nacimientos)
  - [ ] Proyectos de urbanización (presupuesto en millones $)
- [ ] Sliders o inputs para ajustar parámetros de cada política
- [ ] Botón "Simular" que ejecuta la simulación
- [ ] Gráfico comparativo: Escenario base vs escenario simulado
- [ ] Tabla con impacto en KPIs clave (población total, crecimiento, etc.)
- [ ] Disclaimer sobre limitaciones y supuestos del modelo

**Notas Técnicas**:

- Actualizar `PrescriptiveSection.tsx`
- Crear componente `PopulationSimulator.tsx`
- API: `POST /api/simulate/population`
  - Body: `{ policy: string, parameters: {}, years: number }`
  - Response: `{ baseline: [], simulated: [], impact: {} }`
- Form con validación de rangos (migración: -50% a +50%)
- Gráfico de comparación con dos líneas diferenciadas
- Tiempo de respuesta esperado: 3-5 segundos

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests de componentes (>70% coverage)
- [ ] Tests de validación de parámetros
- [ ] Tests de integración con API mockeada
- [ ] Manejo de errores (simulación fallida, parámetros inválidos)
- [ ] UX intuitiva para usuarios no técnicos
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

---

#### **🔧 BACKEND: APIs de Población**

### **Historia de Usuario: HU-B1**

**Como** sistema backend  
**Quiero** servir datos poblacionales a través de APIs RESTful  
**Para** que el frontend pueda consumirlos y mostrarlos a los usuarios  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 13 Story Points  
**Sprint**: Sprint 1 (Población)  

**Criterios de Aceptación**:

- [ ] Base de datos con tablas `populations` y `provinces` pobladas
- [ ] 5 endpoints RESTful funcionales y documentados
- [ ] Respuestas en JSON con estructura consistente
- [ ] Paginación implementada (limit/offset o cursor-based)
- [ ] Validación de parámetros con mensajes de error claros
- [ ] Logging de peticiones con nivel INFO
- [ ] Manejo de errores con códigos HTTP correctos (400, 404, 500)
- [ ] Performance: respuestas < 500ms para queries típicas

**Notas Técnicas**:

- Setup PostgreSQL con Prisma (Node.js) o SQLAlchemy (Python)
- Modelo de datos:

  ```typescript
  model Population {
    id        Int      @id @default(autoincrement())
    province  String
    year      Int
    total     Int
    male      Int
    female    Int
    density   Float
    urban     Int
    rural     Int
    ageGroups Json     // {"0-14": 123, "15-64": 456, "65+": 78}
    createdAt DateTime @default(now())
  }
  ```

- Seeders con datos de INEC (CSV a BD)
- Endpoints necesarios:
  - `GET /api/population/kpis?year=2024`
  - `GET /api/population/historical?start=2015&end=2024`
  - `GET /api/population/by-province?year=2024&sort=desc`
  - `GET /api/population/pyramid?year=2024&province=Pichincha`
  - `GET /api/population/provinces` (catálogo)
- Middleware de autenticación JWT en todas las rutas
- Validación con Zod (Node) o Pydantic (Python)

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests unitarios (>70% coverage)
- [ ] Tests de integración con BD de prueba
- [ ] Documentación API en Swagger/OpenAPI
- [ ] Seeders ejecutados exitosamente
- [ ] Logs funcionando correctamente
- [ ] Code review aprobado
- [ ] Desplegado en staging
- [ ] Performance validado (< 500ms)
- [ ] Demo aprobada por PO

---

### **Historia de Usuario: HU-B2**

**Como** backend del sistema  
**Quiero** actuar como proxy a los servicios de ML  
**Para** unificar la arquitectura y simplificar las llamadas desde el frontend  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 5 Story Points  
**Sprint**: Sprint 1 (Población)  

**Criterios de Aceptación**:

- [ ] Endpoint proxy para servicio de predicción implementado
- [ ] Endpoint proxy para servicio de simulación implementado
- [ ] Cache de resultados con Redis (duración: 1 hora)
- [ ] Timeout de 30 segundos en llamadas a microservicios ML
- [ ] Retry logic con 3 intentos y backoff exponencial
- [ ] Logging de llamadas a servicios ML (request/response times)
- [ ] Manejo de errores cuando servicios ML no estén disponibles
- [ ] Respuestas formateadas según estándar de la API principal

**Notas Técnicas**:

- Endpoint 1: `POST /api/predict/population`
  - Input: `{ province: string, years: number }`
  - Llama a: `http://ml-service:5000/predict/population`
  - Output: `{ predictions: [{ year, value }], metrics: { rmse, r2 } }`
  - Cache key: `predict:population:${province}:${years}`
- Endpoint 2: `POST /api/simulate/population`
  - Input: `{ policy: string, parameters: {}, years: number }`
  - Llama a: `http://ml-service:5000/simulate/population`
  - Output: `{ baseline: [], simulated: [], impact: {} }`
  - Cache key: `simulate:population:${hash(params)}`
- Setup Redis con configuración de timeout y max memory
- Usar axios con interceptores para retry y timeout
- Error handling: retornar 503 si ML service no disponible

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests unitarios (>70% coverage)
- [ ] Tests de integración con ML service mockeado
- [ ] Tests de retry logic
- [ ] Tests de cache (hit y miss)
- [ ] Documentación de arquitectura actualizada
- [ ] Redis configurado en staging
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

---

#### **🔮 MODELO PREDICTIVO: Forecasting de Población**

### **Historia de Usuario: HU-P1**

**Como** científico de datos del equipo  
**Quiero** construir un modelo predictivo de población con alta precisión  
**Para** que el sistema pueda generar forecasting confiable para planificación estratégica  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 13 Story Points  
**Sprint**: Sprint 1 (Población)  

**Criterios de Aceptación**:

- [ ] Modelo entrenado con datos históricos 2015-2023
- [ ] Validación del modelo usando datos de 2024 (comparar predicción vs real)
- [ ] RMSE < 5% del valor promedio de población
- [ ] R² (coeficiente de determinación) > 0.85
- [ ] Intervalos de confianza calculados correctamente (95%)
- [ ] API REST con FastAPI implementada y documentada
- [ ] Modelo exportado y versionado (population_model_v1.pkl)
- [ ] Tiempo de respuesta de predicción < 10 segundos

**Notas Técnicas**:

- Notebook 1: `01_poblacion_EDA.ipynb`
  - Cargar datos de INEC (<https://www.ecuadorencifras.gob.ec/>)
  - Análisis exploratorio: tendencias, estacionalidad, outliers
  - Visualizaciones: series temporales, distribución, correlaciones
  - Detección y tratamiento de valores faltantes
  
- Notebook 2: `02_poblacion_modelos.ipynb`
  - Feature engineering:
    - Lags (t-1, t-2, t-3)
    - Rolling means (ventanas de 3, 5 años)
    - Tendencia lineal
    - Variables exógenas (PIB, urbanización)
  - Entrenar 3 modelos y comparar:
    - ARIMA (baseline, buenos para series temporales)
    - Prophet (Facebook, maneja tendencias y estacionalidad)
    - LSTM (opcional, si hay tiempo y datos suficientes)
  - Métricas: RMSE, MAE, MAPE, R²
  - Selección del mejor modelo
  - Intervalos de confianza con bootstrapping
  
- Exportar: `models/population_model.pkl` (joblib o pickle)

- API FastAPI:

  ```python
  @app.post("/predict/population")
  def predict(province: str, years: int):
      model = load_model("population_model.pkl")
      predictions = model.predict(province, years)
      conf_interval = calculate_confidence_interval(predictions)
      return {
          "predictions": predictions.tolist(),
          "confidence_interval": conf_interval,
          "metrics": {"rmse": ..., "r2": ...}
      }
  ```

- Dockerfile para despliegue
- Requirements.txt con versiones fijadas

**Definition of Done**:

- [ ] Código en repositorio (notebooks + API)
- [ ] Notebooks ejecutables de principio a fin
- [ ] Modelo entrenado y exportado
- [ ] API funcional y testeada (pytest)
- [ ] Tests de API (status 200, formato de respuesta correcto)
- [ ] Tests de validación del modelo
- [ ] Documentación en README (cómo ejecutar notebooks, cómo usar API)
- [ ] Dockerfile funcional
- [ ] Métricas documentadas (RMSE, R², MAE)
- [ ] Code review aprobado
- [ ] API desplegada en staging
- [ ] Demo aprobada por PO

---

#### **⚗️ MODELO PRESCRIPTIVO: Simulación de Políticas**

### **Historia de Usuario: HU-PR1**

**Como** analista de políticas públicas  
**Quiero** un simulador de políticas demográficas basado en modelos  
**Para** evaluar el impacto de intervenciones antes de su implementación  

**Prioridad**: Media ⭐⭐  
**Estimación**: 13 Story Points  
**Sprint**: Sprint 1 (Población)  

**Criterios de Aceptación**:

- [ ] Simulador con 3 políticas implementadas y documentadas
- [ ] Validación con casos históricos reales (error +/-10%)
- [ ] Escenario base (sin intervención) y simulado comparables visualmente
- [ ] API REST con FastAPI implementada
- [ ] Tiempo de simulación < 15 segundos
- [ ] Documentación de supuestos y limitaciones del modelo

**Notas Técnicas**:

- Notebook: `03_poblacion_simulacion.ipynb`
  - Investigación de políticas demográficas:
    1. **Programas de migración**: Incentivos para retorno de migrantes ecuatorianos
    2. **Incentivos de natalidad**: Bonos familiares, licencias parentales extendidas
    3. **Urbanización planificada**: Nuevas ciudades, políticas de vivienda
  - Revisar literatura científica sobre efectividad de estas políticas
  - Obtener parámetros realistas de casos históricos (Ecuador y otros países)
  
- Ecuaciones del modelo (Matriz de Leslie modificada):

  ```python
  # Modelo de dinámica poblacional
  pop[t+1] = pop[t] + births - deaths + net_migration
  births = fertility_rate * pop_fertile * (1 + natality_policy_effect)
  net_migration = baseline_migration * (1 + migration_incentive_pct)
  deaths = mortality_rate * pop[t]
  ```
  
- Calibración de parámetros:
  - Usar datos históricos INEC 2010-2024
  - Estimar fertility_rate, mortality_rate, migration patterns por provincia
  - Validar con período de control (2020-2024)
  
- Implementar clase `PopulationSimulator`:

  ```python
  class PopulationSimulator:
      def __init__(self, historical_data):
          self.calibrate_parameters(historical_data)
      
      def simulate(self, policy: str, params: dict, years: int):
          baseline = self.project_baseline(years)
          simulated = self.apply_policy(baseline, policy, params)
          impact = self.calculate_impact(baseline, simulated)
          return {
              "baseline": baseline,
              "simulated": simulated,
              "impact": impact
          }
  ```
  
- API FastAPI:

  ```python
  @app.post("/simulate/population")
  def simulate(policy: str, params: dict, years: int):
      simulator = PopulationSimulator()
      result = simulator.simulate(policy, params, years)
      return {
          "baseline": result["baseline"],
          "simulated": result["simulated"],
          "impact": {
              "population_change_pct": +5.2,
              "urban_growth_pct": +12.0,
              "provinces_affected": [...]
          }
      }
  ```
  
- Validación:
  - Usar caso real: migración venezolana 2015-2020
  - Comparar simulación vs datos reales
  - Error aceptable: ±10%
  
- Dockerfile para despliegue

**Definition of Done**:

- [ ] Código en repositorio (notebook + API)
- [ ] Notebook ejecutable y bien documentado
- [ ] Simulador implementado y calibrado
- [ ] API funcional con tests (pytest)
- [ ] Tests de simulación (3 políticas)
- [ ] Validación con caso histórico documentada
- [ ] Documentación de supuestos y limitaciones
- [ ] README con instrucciones de uso
- [ ] Dockerfile funcional
- [ ] Code review aprobado
- [ ] API desplegada en staging
- [ ] Demo aprobada por PO

---

### **📅 Cronograma del Sprint (5 Días Laborables)**

**Día 1: Planning & Setup (Lunes)**

- Sprint Planning (2 horas)
- Cada uno configura su ambiente
- Frontend: Estructura de componentes
- Backend: Setup BD + modelos
- Predictivo: Descargar datos + EDA inicial
- Prescriptivo: Investigar políticas

**Días 2-3: Desarrollo Core (Martes-Miércoles)**

- Frontend: Implementa componentes principales
- Backend: Desarrolla endpoints + seeders
- Predictivo: Feature engineering y entrenamiento inicial
- Prescriptivo: Implementa lógica de simulador
- Daily Standups (15 min cada mañana)

**Día 4: Integración (Jueves)**

- Frontend conecta con APIs Backend
- Backend integra con servicios ML
- Tests end-to-end
- Identificar y resolver bugs críticos
- Pulir UI/UX

**Día 5: Demo & Retrospectiva (Viernes)**

- Testing final y documentación (mañana)
- Demo a Product Owner (30 min, mediodía):
  - Mostrar funcionalidad completa
  - Ejecutar predicción en vivo
  - Simular política en vivo
- Retrospective (1 hora, tarde):
  - ¿Qué funcionó bien?
  - ¿Qué mejorar próximo sprint?
  - Actualizar backlog
- **PO ACEPTA incremento** ✅

---

### **📦 Entregables del Sprint 1 (POBLACIÓN COMPLETA)**

✅ **Frontend**:

- 5 componentes nuevos de población
- 3 gráficos (línea, barras, pirámide)
- Mapa de densidad poblacional
- Panel de predicción
- Panel de simulación
- Tests (>70% coverage)

✅ **Backend**:

- 7 endpoints funcionales
- Base de datos con datos INEC
- Proxy a servicios ML
- Documentación Swagger
- Tests (>70% coverage)

✅ **Modelo Predictivo**:

- 2 notebooks documentados
- Modelo entrenado (RMSE < 5%)
- API REST en FastAPI
- Dockerfile
- Tests

✅ **Modelo Prescriptivo**:

- 1 notebook de simulación
- Simulador de 3 políticas
- API REST en FastAPI
- Dockerfile
- Tests

✅ **Integración**:

- Sistema end-to-end funcional
- Módulo de Población 100% completo
- PO puede usar todas las funcionalidades
- **Valor entregado**: Análisis demográfico completo

---

## 💰 **Sprint 2: PIB COMPLETO** [1 semana]

### **Sprint Goal**
>
> "Entregar análisis económico completo con PIB, indicadores macroeconómicos, predicciones y simulaciones"

### **Definition of Done (DoD)**

✅ Gráficos de PIB funcionan  
✅ API con datos del Banco Central  
✅ Predicción de PIB con ARIMA  
✅ Simulaciones de políticas fiscales  
✅ Tests (>70%)  
✅ Documentación  
✅ Demo aprobada  

---

### **🎯 Historias de Usuario por Rol**

#### **👨‍💻 FRONTEND: Visualizaciones de PIB**

### **Historia de Usuario: HU-F6**

**Como** economista o analista financiero  
**Quiero** ver la evolución histórica del PIB de Ecuador  
**Para** entender el crecimiento económico y sus tendencias  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 2 (PIB)  

**Criterios de Aceptación**:

- [ ] Componente `GDPTrendChart.tsx` con gráfico de línea del PIB 2015-2024
- [ ] Gráfico de PIB per cápita por año
- [ ] Gráfico de crecimiento % anual (variación interanual)
- [ ] Desglose por sectores económicos (primario, secundario, terciario)
- [ ] Gráfico de composición sectorial (stacked area o donut chart)
- [ ] Filtros por año y tipo de visualización
- [ ] Tooltips informativos con valores formateados
- [ ] Datos desde API real del Banco Central

**Notas Técnicas**:

- Crear servicio `economyService.ts` con axios
- API: `GET /api/economy/gdp?start=2015&end=2024`
- API: `GET /api/economy/sectors?year=2024`
- Componentes nuevos a crear:
  - `GDPTrendChart.tsx`
  - `GDPPerCapitaChart.tsx`
  - `GDPGrowthChart.tsx`
  - `SectorCompositionChart.tsx`
- Usar Recharts para visualizaciones
- Formateo de números: Intl.NumberFormat con locale 'es-EC'
- Valores en millones de dólares

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests de componentes (>70% coverage)
- [ ] Tests de integración con API mockeada
- [ ] Responsive en móvil y desktop
- [ ] Manejo de errores y estados de carga
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Accesibilidad validada
- [ ] Demo aprobada por PO

### **Historia de Usuario: HU-F7**

**Como** analista regional  
**Quiero** comparar el PIB por provincia  
**Para** identificar disparidades económicas regionales y oportunidades  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 2 (PIB)  

**Criterios de Aceptación**:

- [ ] Mapa coroplético con PIB per cápita por provincia
- [ ] Escala de colores que represente niveles de PIB per cápita
- [ ] Gráfico de barras: Top 10 provincias por PIB total
- [ ] Tabla interactiva con todas las provincias y sus datos
- [ ] Tabla incluye: Nombre, PIB total, PIB per cápita, % contribución al PIB nacional
- [ ] Filtros por año y sector económico
- [ ] Ordenamiento en tabla (ascendente/descendente)
- [ ] Tooltip en mapa mostrando detalles al hover

**Notas Técnicas**:

- API: `GET /api/economy/gdp/by-province?year=2024&sector=all`
- Componentes a crear:
  - `GDPProvinceMap.tsx` (mapa coroplético)
  - `GDPProvinceBarChart.tsx` (gráfico de barras)
  - `GDPProvinceTable.tsx` (tabla con sorting)
- Integrar con `EcuadorMapInner.tsx` existente
- Usar react-leaflet para el mapa
- Escala de colores: gradiente verde (bajo) a azul oscuro (alto)
- Cálculo de % contribución: (PIB_provincia / PIB_nacional) * 100

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests de componentes (>70% coverage)
- [ ] Tests de integración
- [ ] Filtros funcionan correctamente
- [ ] Ordenamiento en tabla funciona
- [ ] Mapa es interactivo (hover, click)
- [ ] Responsive en diferentes pantallas
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

**HU-F8**: Como usuario, quiero ver indicadores macroeconómicos

**Tareas**:

- [ ] 6 KPIs: Inflación, Deuda pública, Reservas, Tasa de interés, Balanza comercial, IED
- [ ] Componente `MacroIndicatorsPanel.tsx`
- [ ] Comparación con países vecinos (tabla)
- [ ] Tests

**HU-F9**: Como usuario, quiero predicción del PIB

**Tareas**:

- [ ] Actualizar `PredictionSection.tsx` con toggle variable
- [ ] Gráfico con forecast 2025-2030
- [ ] Intervalos de confianza
- [ ] Llamada a `/api/predict/gdp`
- [ ] Tests

**HU-F10**: Como usuario, quiero simular políticas fiscales

**Tareas**:

- [ ] Panel de simulación con 3 políticas:
  - Reducción de impuestos (-X%)
  - Incremento de inversión pública (+$X)
  - Tratados comerciales (efecto +X%)
- [ ] Gráfico comparativo
- [ ] Llamada a `/api/simulate/gdp`
- [ ] Tests

---

#### **🔧 BACKEND: APIs de Economía**

**HU-B3**: Como sistema, necesito servir datos económicos

**Tareas**:

- [ ] Modelo de datos: `GDP`, `Province`, `MacroIndicator`, `EconomicSector`
- [ ] Endpoints:
  - `GET /api/economy/gdp?year=2024`
  - `GET /api/economy/gdp/by-province`
  - `GET /api/economy/sectors`
  - `GET /api/economy/macro-indicators`
  - `GET /api/economy/growth-rate?start=2015&end=2024`
- [ ] Seeders con datos Banco Central
- [ ] Tests

**HU-B4**: Como sistema, necesito proxy a modelos de PIB

**Tareas**:

- [ ] Endpoint `POST /api/predict/gdp`
- [ ] Endpoint `POST /api/simulate/gdp`
- [ ] Cache con Redis
- [ ] Timeout y retry logic
- [ ] Tests

---

#### **🔮 MODELO PREDICTIVO: Forecasting de PIB**

**HU-P2**: Como economista, necesito predecir PIB con precisión >80%

**Tareas**:

- [ ] Notebook `04_pib_EDA.ipynb`
- [ ] Notebook `05_pib_modelos.ipynb`
  - ARIMA (series temporales)
  - SARIMAX (con variables exógenas: petróleo, remesas)
  - Prophet
- [ ] Seleccionar mejor modelo (R² > 0.8)
- [ ] Exportar modelo: `gdp_model.pkl`
- [ ] API `/predict/gdp`
- [ ] Dockerfile
- [ ] Tests

---

#### **⚗️ MODELO PRESCRIPTIVO: Simulación de Políticas Fiscales**

**HU-PR2**: Como planificador, necesito simular políticas económicas

**Tareas**:

- [ ] Notebook `06_pib_simulacion.ipynb`
- [ ] Investigar políticas:
  - Reducción impositiva (efecto multiplicador)
  - Inversión pública (infraestructura)
  - Acuerdos comerciales (aumento exportaciones)
- [ ] Ecuaciones del modelo:

  ```python
  GDP[t+1] = C + I + G + (X - M)
  C = consumo * (1 - tax_rate)
  I = inversion_privada + inversion_publica
  G = gasto_publico
  ```

- [ ] Implementar simulador
- [ ] API `/simulate/gdp`
- [ ] Validación histórica
- [ ] Dockerfile
- [ ] Tests

---

### **📦 Entregables del Sprint 2**

✅ Módulo de PIB 100% funcional  
✅ 4 componentes nuevos (gráficos + tablas)  
✅ 6 endpoints nuevos  
✅ Modelo de predicción PIB  
✅ Simulador de políticas fiscales  
✅ **Valor entregado**: Análisis económico completo  

---

## 🚨 **Sprint 3: POBREZA COMPLETA** [1 semana]

### **Sprint Goal**
>
> "Entregar análisis de pobreza con métricas multidimensionales, mapas de calor, predicciones y simulaciones de programas sociales"

### **Tareas Resumen** (Aplicar mismo patrón)

**Frontend**:

- Gráficos de línea: Pobreza extrema y moderada 2015-2024
- Mapa de calor: Pobreza por provincia
- Tabla: Necesidades Básicas Insatisfechas (NBI)
- Panel de predicción
- Panel de simulación de programas sociales

**Backend**:

- Endpoints: `/api/poverty/*`
- Modelos: `Poverty`, `SocialProgram`, `NBI`
- Proxy a modelos ML

**Predictivo**:

- Modelos: ARIMA, XGBoost (con variables: educación, desempleo)
- API `/predict/poverty`

**Prescriptivo**:

- Simulador de:
  - Bono de Desarrollo Humano (monto + cobertura)
  - Programas de capacitación laboral
  - Mejora de acceso a servicios básicos
- API `/simulate/poverty`

---

## 💼 **Sprint 4: DESEMPLEO + SEGURIDAD COMPLETOS** [1 semana]

### **Sprint Goal**
>
> "Entregar análisis de empleo y seguridad ciudadana"

**Variables**:

- Desempleo (tasa, subempleo, empleo adecuado)
- Seguridad (homicidios, robos, percepción)

**Tareas Resumen**:

- Frontend: Gráficos de empleo por sector, mapa de delincuencia
- Backend: Endpoints `/api/employment/*`, `/api/security/*`
- Predictivo: Forecasting de desempleo
- Prescriptivo: Simulación de programas de empleo + estrategias de seguridad

---

## ✨ **Sprint 5: REFINAMIENTO + LOGIN** [1 semana]

### **Sprint Goal**
>
> "Implementar autenticación real, completar repositorio de datos y pulir UX"

**Tareas por Persona**:

**👨‍💻 Frontend**:

- [ ] Conectar `Auth.tsx` con API real de login
- [ ] Implementar interceptor JWT en axios
- [ ] Protección de rutas privadas
- [ ] Manejo de refresh token
- [ ] Sección "Repositorio de Datos" completa:
  - Tabla con todos los datasets usados
  - Filtros por categoría y fecha
  - Descarga directa de archivos
  - Metadata (fuente, última actualización)
- [ ] Mejoras UX globales:
  - Animaciones suaves en transiciones
  - Feedback visual mejorado (toasts)
  - Tooltips explicativos en KPIs
- [ ] Optimizaciones de performance
- [ ] Tests end-to-end con Playwright

**🔧 Backend**:

- [ ] Setup autenticación completa:
  - Endpoints `/auth/login`, `/auth/register`
  - Middleware JWT
  - Refresh token logic
  - Hash de passwords (bcrypt)
- [ ] Endpoint `GET /api/datasets` con metadata
- [ ] Sistema de descarga de archivos CSV/Excel
- [ ] Optimización de queries (índices en BD)
- [ ] Cache con Redis (opcional)
- [ ] Documentación Swagger completa
- [ ] Tests de carga básicos

**🔮 Modelo Predictivo**:

- [ ] Documentación final de notebooks
- [ ] README con instrucciones de uso
- [ ] Versionado de modelos (carpeta /models)
- [ ] Logs y monitoreo básico

**⚗️ Modelo Prescriptivo**:

- [ ] Documentación final de simuladores
- [ ] README con supuestos y limitaciones
- [ ] Comparación de efectividad de políticas
- [ ] Logs y monitoreo básico

**DevOps** (todos colaboran):

- [ ] Deploy a staging (Netlify + Render/Railway)
- [ ] Variables de entorno configuradas
- [ ] Monitoreo de errores (Sentry - opcional)
- [ ] Backup de BD PostgreSQL

**Entregable**: Sistema completo con autenticación, repositorio de datos y UX pulido ✅

---

## 🎯 **Siguiente Paso Inmediato: Preparación para Sprint 1**

Ahora que tienes la planificación clara aplicando Vertical Slicing correctamente:

**Sprint 1**: POBLACIÓN COMPLETA (Frontend + Backend + Predictivo + Prescriptivo) [1 semana]
**Sprint 2**: PIB COMPLETO (Frontend + Backend + Predictivo + Prescriptivo) [1 semana]
**Sprint 3**: POBREZA COMPLETA (Frontend + Backend + Predictivo + Prescriptivo) [1 semana]
**Sprint 4**: DESEMPLEO + SEGURIDAD (Frontend + Backend + Predictivo + Prescriptivo) [1 semana]
**Sprint 5**: REFINAMIENTO + LOGIN (Pulido + Autenticación + Repositorio) [1 semana]

### ✅ **Esto ES Vertical Slicing correcto**

- Cada sprint atraviesa TODAS las capas técnicas
- Cada sprint entrega valor completo y demostrable
- No hay dependencias entre sprints para mostrar funcionalidad
- Cada incremento es potencialmente liberable

**Total Proyecto**: 9 semanas (~2 meses)

---

## 📊 **Métricas de Éxito**

### Por Sprint

- ✅ **Definition of Done** cumplido
- ✅ Tests >70% coverage
- ✅ 0 bugs críticos
- ✅ Demo aprobada por PO
- ✅ Retrospectiva documentada

### Al Final del Proyecto

- ✅ **4 módulos de variables analizadas** (Población, PIB, Pobreza, Desempleo+Seguridad)
- ✅ **4 modelos predictivos** entrenados (uno por variable)
- ✅ **4 simuladores prescriptivos** funcionales (uno por variable)
- ✅ **25+ endpoints** documentados
- ✅ **40+ componentes React** con tests
- ✅ **Performance**: First Contentful Paint < 1.5s
- ✅ **Accessibility**: WCAG AA compliant
- ✅ **Tests**: E2E coverage de flujos críticos
- ✅ **Documentación**: README + API docs + Notebooks
- ✅ **Deploy**: Sistema en staging con autenticación funcional
- ✅ **Duración total**: 9 semanas (~2 meses)

---

## 🎯 **Acción Inmediata: Prepararse para Sprint 1**

> **"Prepara al equipo y comienza Sprint 1 esta semana"**

### Checklist de Inicio (Antes de Sprint 1)

**Reunión de Kick-off** (2-3 horas):

- [ ] Presentar este plan al equipo
- [ ] Definir roles claramente:
  - **Persona 1**: Frontend (tú)
  - **Persona 2**: Backend  
  - **Persona 3**: Modelos Predictivos
  - **Persona 4**: Modelos Prescriptivos
- [ ] Acordar herramientas:
  - Comunicación: Slack/Discord
  - Gestión: Jira/Trello/Linear
  - Código: GitHub con branches por feature
  - Reuniones: Zoom/Meet
- [ ] Definir horarios de Daily Standup (15 min, mismo horario)

**Setup Técnico** (Antes del Sprint 1):

- [ ] Repositorio Git configurado
- [ ] Estructura de carpetas:

  ```
  data-hub-ecuador/
  ├─ frontend/        (React + TypeScript + Vite) ✅ Ya existe
  ├─ backend/         (Node.js/FastAPI + PostgreSQL)
  ├─ ml-predictive/   (Python + FastAPI + Jupyter)
  ├─ ml-prescriptive/ (Python + FastAPI + Jupyter)
  ├─ docs/            (Documentación compartida)
  └─ docker-compose.yml (para desarrollo local)
  ```

- [ ] Docker Compose para desarrollo local
- [ ] CI/CD básico (GitHub Actions)
- [ ] Tool de gestión (Jira/Trello/Linear)
- [ ] Slack/Discord para comunicación

**Roadmap de Sprints**:

**Sprint 1** (1 semana): 3-7 marzo 2026

- POBLACIÓN COMPLETA (Frontend + Backend + ML)
- Al final: **Módulo de Población 100% funcional** 🎉

**Sprint 2** (1 semana): 10-14 marzo 2026

- PIB COMPLETO (Frontend + Backend + ML)
- Al final: **Módulo Económico 100% funcional** 📈

**Sprint 3** (1 semana): 17-21 marzo 2026

- POBREZA COMPLETA (Frontend + Backend + ML)
- Al final: **Módulo Social 100% funcional** 🏘️

**Sprint 4** (1 semana): 24-28 marzo 2026

- DESEMPLEO + SEGURIDAD (Frontend + Backend + ML)
- Al final: **Módulos Laborales y Seguridad funcionales** 👷‍♂️🚨

**Sprint 5** (1 semana): 31 marzo - 4 abril 2026

- REFINAMIENTO + LOGIN + REPOSITORIO
- Al final: **Sistema completo desplegado en producción** 🚀

---

## ✅ **Confirmación Final**

**Tu enfoque es 100% válido**:
✅ Segmentación por variable (Población, PIB, etc.)  
✅ 4 personas trabajando en paralelo  
✅ Cada sprint entrega valor completo  
✅ Esto ES vertical slicing correctamente aplicado  
✅ Cumple con principios Scrum  

**Diferencia clave**:

- ❌ **Incorrecto (Horizontal Slicing)**:

  ```
  Sprint 1: Solo Backend de Población
  Sprint 2: Solo Frontend de Población  
  Sprint 3: Solo Modelos de Población
  → Resultado: Nada funciona hasta Sprint 3 ❌
  ```

- ✅ **Correcto (Vertical Slicing)**:

  ```
  Sprint 1: TODO de Población (Back+Front+ML)
  Sprint 2: TODO de PIB (Back+Front+ML)
  → Resultado: Cada sprint hay funcionalidad completa ✅
  ```

**Resultado esperado**:
Cada semana el PO puede usar una funcionalidad completa nueva y desplegable. Eso es Scrum bien aplicado con sprints cortos e intensivos. 👏

---

## 🎓 **Resumen Ejecutivo: Lo que el Equipo DEBE Saber**

### 🎯 **Los 3 Pilares de SCRUM**

1. **Transparencia** 🔍
   - Todo el trabajo es visible para todos
   - Product Backlog público y priorizado
   - Progreso del sprint visible en herramienta
   - Impedimentos comunicados inmediatamente

2. **Inspección** 🔎
   - Daily Standup: inspeccionar progreso diario
   - Sprint Review: inspeccionar incremento
   - Sprint Retrospective: inspeccionar proceso
   - Continuous inspection en code reviews

3. **Adaptación** 🔄
   - Ajustar plan en Daily si es necesario
   - Ajustar Product Backlog basándose en feedback
   - Implementar mejoras de retrospectiva
   - Iterate, don't perfect

### ⚡ **Reglas de Oro para el Equipo**

1. **El Sprint Goal es sagrado** 🎯
   - Todo el trabajo debe contribuir al Sprint Goal
   - Si algo no aporta al goal, no se hace en este sprint
   - El equipo protege el Sprint Goal

2. **Definition of Done es obligatoria** ✅
   - No hay "casi terminado"
   - Una historia está "Done" o no está "Done"
   - Si no cumple DoD, no se cuenta en el sprint

3. **No cambiar el sprint a mitad de camino** 🚫
   - El Sprint Backlog es compromiso del equipo
   - Si hay emergencia, se cancela el sprint (raro)
   - Nuevos requests van al Product Backlog, no al sprint actual

4. **El equipo es uno solo** 👥
   - No hay "el frontend" vs "el backend"
   - Todos son responsables del Sprint Goal
   - Si alguien termina temprano, ayuda a otros

5. **Fail fast, learn faster** 💡
   - Mejor descubrir problemas el día 2 que el día 9
   - Integrar continuamente, no al final
   - Pedir ayuda temprano, no luchar solo

6. **Comunicación proactiva** 📣
   - Si estás bloqueado, dilo inmediatamente
   - Si terminaste algo, avisa
   - Si ves un problema, comunícalo
   - Daily Standup es para sincronizar, no para sorpresas

### 📋 **Checklist Diario del Developer**

**Cada Mañana**:

- [ ] Revisar el Sprint Goal
- [ ] Participar en Daily Standup (15 min)
- [ ] Actualizar status de tus tareas en la herramienta
- [ ] Revisar si hay Pull Requests esperando tu review

**Durante el Día**:

- [ ] Trabajar en tareas asignadas (auto-asignadas)
- [ ] Hacer commits frecuentes con mensajes descriptivos
- [ ] Escribir tests junto con el código
- [ ] Comunicar impedimentos inmediatamente
- [ ] Ayudar a compañeros si estás liberado

**Antes de Terminar el Día**:

- [ ] Push de código a repositorio
- [ ] Actualizar progreso en herramienta
- [ ] Crear Pull Request si feature está lista
- [ ] Preparar update para Daily de mañana

### 🚨 **Señales de Alerta (Red Flags)**

⚠️ **Si ves esto, hay un problema**:

1. **"No tenemos tiempo para tests"**
   - Testing es parte del desarrollo, no un extra
   - Sin tests, no está "Done"

2. **"Ya lo arreglamos en la próxima iteración"**
   - Cada sprint debe entregar calidad
   - No empujar bugs al siguiente sprint

3. **Daily Standup dura 30+ minutos**
   - Debe ser 15 minutos MAX
   - Discusiones técnicas van fuera del Daily

4. **Nadie habla en la retrospectiva**
   - Señal de falta de seguridad psicológica
   - O el equipo no ve valor en mejorar

5. **El Sprint Goal cambia durante el sprint**
   - Indica falta de planificación
   - O interferencia externa

6. **Siempre hay trabajo sin terminar al final del sprint**
   - El equipo está sobre-comprometiéndose
   - Necesitan ajustar estimaciones

---

## 🎬 **¿Listo para Comenzar?** 🚀

### **Próximos Pasos Inmediatos**

**Esta Semana** (Preparación):

- [ ] Reunión de Kick-off con todo el equipo
- [ ] Definir roles (PO, SM, Developers)
- [ ] Crear Product Backlog inicial
- [ ] Configurar herramientas (Git, Jira, Slack)
- [ ] Setup ambientes de desarrollo
- [ ] Acordar Definition of Done
- [ ] Programar ceremonias recurrentes

**Próxima Semana** (Sprint 1 - Día 1):

- [ ] Sprint Planning (4 horas)
- [ ] Comenzar desarrollo
- [ ] First Daily Standup

### 💪 **Compromiso del Equipo**

> "Nosotros, el equipo de Data Hub Ecuador, nos comprometemos a:
>
> - Seguir los valores y principios de SCRUM
> - Aplicar Vertical Slicing en cada sprint
> - Entregar incrementos "Done" cada semana
> - Mantener comunicación transparente y proactiva
> - Mejorar continuamente como equipo
> - Construir un producto del que estemos orgullosos"

**¡Adelante! 🎉**

- [ ] Crear `EconomySection.tsx` nueva
- [ ] Gráficos con Recharts (línea, barras, donut)
- [ ] Comparador de indicadores
- [ ] Integrar en navegación

**Modelos** (2-3 días):

- [ ] Obtener datos Banco Central del Ecuador
- [ ] Normalizar series temporales
- [ ] Crear pipeline de actualización
- [ ] Validación de consistencia

**DevOps** (1 día):

- [ ] Deploy de `economy-service`
- [ ] Configurar Redis para cache
- [ ] Monitoring con logs

#### **📦 Entregables**

- ✅ Sección económica completa
- ✅ Integración con Banco Central
- ✅ Cache optimizado
- ✅ Documentación Swagger

---

## 👥 **Sprint 3: Pobreza + Desempleo + Seguridad**

### **Objetivo del Sprint**
>
> "Como analista social, quiero entender indicadores sociales críticos para políticas públicas"

### **🎯 Épica**: Indicadores Sociales

#### **📝 Historias de Usuario**

### **Historia de Usuario: HU-301**

**Como** analista social o funcionario público  
**Quiero** ver las tasas de pobreza en Ecuador  
**Para** realizar análisis social y diseñar políticas públicas efectivas  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 3 (Indicadores Sociales)  

**Criterios de Aceptación**:

- [ ] KPIs visibles: Pobreza nacional (%), Pobreza extrema (%), Pobreza multidimensional (%)
- [ ] Gráfico histórico de evolución de pobreza 2010-2024
- [ ] Mapa coroplético de pobreza por provincia
- [ ] Desglose entre pobreza urbana vs rural (gráfico comparativo)
- [ ] Comparación con metas de Objetivos de Desarrollo Sostenible (ODS)
- [ ] Indicador visual de progreso hacia metas ODS
- [ ] Filtros por año y tipo de pobreza
- [ ] Tooltips con definiciones de cada tipo de pobreza

**Notas Técnicas**:

- API: `GET /api/social/poverty?year=2024`
- API: `GET /api/social/poverty/historical?start=2010&end=2024`
- Componentes a crear:
  - `PovertyKPIs.tsx`
  - `PovertyTrendChart.tsx`
  - `PovertyMap.tsx`
  - `UrbanRuralComparison.tsx`
- Datos fuente: INEC (Encuesta de Condiciones de Vida)
- Metas ODS: Reducir pobreza a <3% para 2030
- Definiciones en tooltips para educar usuarios

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests unitarios (>70% coverage)
- [ ] Tests de integración
- [ ] Datos correctamente formateados
- [ ] Mapa interactivo funcional
- [ ] Comparación ODS implementada
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

### **Historia de Usuario: HU-302**

**Como** analista de mercado laboral  
**Quiero** analizar tasas de desempleo en Ecuador  
**Para** entender la dinámica del mercado laboral y proponer mejoras  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 3 (Indicadores Sociales)  

**Criterios de Aceptación**:

- [ ] KPIs: Tasa de desempleo actual (%), Subempleo (%), Empleo adecuado (%)
- [ ] Gráfico de evolución histórica del desempleo
- [ ] Gráfico por sector económico (agricultura, industria, servicios)
- [ ] Comparación: Desempleo juvenil (18-29 años) vs desempleo general
- [ ] Comparación por género (hombres vs mujeres)
- [ ] Tabla con tasas por provincia
- [ ] Filtros por año, región, sector
- [ ] Exportación de datos disponible

**Notas Técnicas**:

- API: `GET /api/social/employment?year=2024`
- API: `GET /api/social/employment/by-sector?year=2024`
- Componentes a crear:
  - `EmploymentKPIs.tsx`
  - `UnemploymentTrendChart.tsx`
  - `EmploymentBySectorChart.tsx`
  - `YouthVsGeneralComparison.tsx`
  - `GenderComparisonChart.tsx`
- Datos fuente: INEC (Encuesta Nacional de Empleo, Desempleo y Subempleo - ENEMDU)
- Definiciones claras de: desempleo, subempleo, empleo adecuado

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests unitarios (>70% coverage)
- [ ] Tests de integración
- [ ] Todos los filtros funcionan
- [ ] Exportación funciona correctamente
- [ ] Gráficos son legibles y claros
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

### **Historia de Usuario: HU-303**

**Como** analista de seguridad ciudadana  
**Quiero** ver indicadores de seguridad en Ecuador  
**Para** realizar análisis de riesgo y evaluar políticas de seguridad  

**Prioridad**: Media ⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 3 (Indicadores Sociales)  

**Criterios de Aceptación**:

- [ ] KPI: Tasa de homicidios por 100,000 habitantes
- [ ] Gráfico de delitos reportados por tipo (robo, asalto, secuestro, etc.)
- [ ] Mapa de calor (heatmap) de puntos críticos de delincuencia
- [ ] Gráfico de evolución temporal de indicadores de seguridad
- [ ] Análisis de correlación entre pobreza y delincuencia (scatter plot)
- [ ] Filtros por año, provincia, tipo de delito
- [ ] Ranking de provincias más/menos seguras
- [ ] Comparación con promedios regionales (América Latina)

**Notas Técnicas**:

- API: `GET /api/social/security?year=2024`
- API: `GET /api/social/security/heatmap?year=2024`
- API: `GET /api/social/correlations/poverty-crime`
- Componentes a crear:
  - `SecurityKPIs.tsx`
  - `CrimesByTypeChart.tsx`
  - `SecurityHeatmap.tsx` (integrar con mapa de Ecuador)
  - `SecurityTrendChart.tsx`
  - `PovertyVsCrimeScatter.tsx`
- Datos fuente: Policía Nacional, Ministerio del Interior
- Nota: Datos sensibles, validar autorizaciones
- Heatmap: usar react-leaflet.heat para visualización

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests unitarios (>70% coverage)
- [ ] Tests de integración
- [ ] Heatmap funciona correctamente
- [ ] Correlación calculada correctamente (Pearson o Spearman)
- [ ] Advertencias sobre datos sensibles mostradas
- [ ] Filtros funcionan
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

#### **✅ Tareas por Equipo**

**Backend** (3-4 días):

- [ ] Crear microservicio `social-service`
- [ ] Modelos: `Poverty`, `Employment`, `Security`
- [ ] Endpoints:
  - `GET /api/social/poverty?year=2024`
  - `GET /api/social/employment?year=2024`
  - `GET /api/social/security?start=2020&end=2024`
  - `GET /api/social/correlations` (pobreza-delito)
- [ ] Cálculos de correlación estadística

**Frontend** (3-4 días):

- [ ] Servicio `socialService.ts`
- [ ] Actualizar `AnalysisSection.tsx` con correlaciones
- [ ] Heatmap de seguridad en mapa
- [ ] Gráficos comparativos multivariables
- [ ] Filtros avanzados

**Modelos** (2-3 días):

- [ ] Datos de INEC (pobreza, empleo)
- [ ] Datos de Policía Nacional (seguridad)
- [ ] Análisis de correlación Python (pandas)
- [ ] Notebook de exploración
- [ ] Scripts ETL

**DevOps** (1 día):

- [ ] Deploy de `social-service`
- [ ] Backup de datos sensibles
- [ ] Logs de auditoría

#### **📦 Entregables**

- ✅ Módulo de indicadores sociales completo
- ✅ Análisis de correlaciones
- ✅ Heatmap de seguridad
- ✅ ETL automatizado

---

## 🔮 **Sprint 4: Modelos Predictivos**

### **Objetivo del Sprint**
>
> "Como analista, quiero predicciones basadas en ML para planificación a futuro"

### **🎯 Épica**: Analítica Predictiva

#### **📝 Historias de Usuario**

### **Historia de Usuario: HU-401**

**Como** planificador económico  
**Quiero** ver predicciones del PIB basadas en modelos de machine learning  
**Para** realizar planificación económica estratégica a mediano plazo  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 13 Story Points  
**Sprint**: Sprint 4 (Modelos Predictivos)  

**Criterios de Aceptación**:

- [ ] Predicción del PIB para los próximos 3 años (2025-2027)
- [ ] Intervalos de confianza al 95% mostrados visualmente
- [ ] Gráfico comparativo: Modelo vs datos reales históricos (validación)
- [ ] Métricas de precisión mostradas: RMSE, MAE, R²
- [ ] Explicación del modelo usado (ARIMA, Prophet, etc.)
- [ ] Factores influyentes mostrados (feature importance)
- [ ] Selector de escenarios (optimista, base, pesimista)
- [ ] Botón "Actualizar Predicción" con loading state

**Notas Técnicas**:

- Backend: Entrenar modelo con datos históricos del Banco Central
- API: `POST /api/predict/gdp`
  - Body: `{ years: number, scenario: string }`
  - Response: `{ predictions: [], confidence_interval: {}, metrics: {} }`
- Frontend: Actualizar `PredictionSection.tsx` con toggle para PIB
- Componente: `GDPForecastChart.tsx`
- Modelos a considerar: ARIMA, Prophet, LSTM
- Variables exógenas: inflación, tipo de cambio, precio petróleo

**Definition of Done**:

- [ ] Código en repositorio (backend + frontend)
- [ ] Notebook de entrenamiento documentado
- [ ] Modelo entrenado y exportado
- [ ] API de predicción funcional
- [ ] Tests del modelo (accuracy, métricas)
- [ ] Tests de API (>70% coverage)
- [ ] Tests de componente frontend
- [ ] Documentación de modelo actualizada
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

### **Historia de Usuario: HU-402**

**Como** demógrafo o planificador urbano  
**Quiero** predecir la población futura de Ecuador  
**Para** realizar proyecciones demográficas y planificación de infraestructura  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 13 Story Points  
**Sprint**: Sprint 4 (Modelos Predictivos)  

**Criterios de Aceptación**:

- [ ] Predicción de población por provincia para los próximos 5 años
- [ ] Selector de provincia (todas las provincias disponibles)
- [ ] Desglose por edad y género en la predicción
- [ ] Gráfico de pirámide poblacional proyectada para año objetivo
- [ ] Comparación entre pirámide actual (2024) y proyectada (2029)
- [ ] Gráfico de precisión histórica del modelo (predicho vs real)
- [ ] Métricas de evaluación mostradas
- [ ] Intervalos de confianza por grupo etáreo

**Notas Técnicas**:

- Reutilizar modelo de HU-P1 ya entrenado
- API: Ya existe desde Sprint 1 (`POST /api/predict/population`)
- Frontend: Mejorar `PredictionSection.tsx` con desglose demográfico
- Componentes adicionales:
  - `PopulationPyramidProjected.tsx`
  - `PopulationAgeGroupChart.tsx`
- Consideraciones: migración, natalidad, mortalidad
- Validación con proyecciones oficiales del INEC

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Modelo refinado si es necesario
- [ ] Tests de componentes (>70% coverage)
- [ ] Tests de integración
- [ ] Desglose demográfico preciso
- [ ] Pirámide poblacional interactiva
- [ ] Comparación con proyecciones oficiales documentada
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

### **Historia de Usuario: HU-403**

**Como** analista de políticas de empleo  
**Quiero** predecir la tasa de desempleo futura  
**Para** diseñar políticas de empleo proactivas y efectivas  

**Prioridad**: Media ⭐⭐  
**Estimación**: 13 Story Points  
**Sprint**: Sprint 4 (Modelos Predictivos)  

**Criterios de Aceptación**:

- [ ] Predicción mensual de tasa de desempleo para los próximos 12 meses
- [ ] Gráfico de serie temporal con predicción
- [ ] Factores influyentes mostrados (feature importance: PIB, inflación, etc.)
- [ ] Gráfico de importancia de variables
- [ ] Tres escenarios: optimista, base, pesimista
- [ ] Selector de escenario interactivo
- [ ] Comparación con tendencia lineal simple (baseline)
- [ ] Métricas de accuracy del modelo

**Notas Técnicas**:

- Backend: Entrenar modelo con datos INEC (ENEMDU)
- Variables predictoras:
  - PIB (rezagado 1 trimestre)
  - Inflación
  - Tipo de cambio
  - Precio del petróleo
  - Temporalidad (mes, trimestre)
- Modelos a considerar: Random Forest, XGBoost, ARIMA multivariable
- API: `POST /api/predict/unemployment`
  - Body: `{ months: number, scenario: string }`
  - Response: `{ predictions: [], feature_importance: {}, scenarios: {} }`
- Componente: `UnemploymentForecastChart.tsx`
- Explicabilidad: usar SHAP values o feature importance

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Notebook de entrenamiento con EDA
- [ ] Modelo entrenado y validado
- [ ] Feature importance calculada
- [ ] API funcional con tests
- [ ] Tests de modelo (cross-validation)
- [ ] Componente frontend con tests
- [ ] Documentación de variables predictoras
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

#### **✅ Tareas por Equipo**

**Backend** (2-3 días):

- [ ] Crear microservicio `prediction-service` (Python/FastAPI)
- [ ] Endpoints:
  - `POST /api/predictions/gdp` (datos históricos → predicción)
  - `POST /api/predictions/population`
  - `POST /api/predictions/unemployment`
  - `GET /api/predictions/models` (metadata de modelos)
- [ ] API para servir modelos ML
- [ ] Cache de predicciones

**Frontend** (2-3 días):

- [ ] Servicio `predictionService.ts`
- [ ] Actualizar `PredictionSection.tsx` con API real
- [ ] Selector de modelo (ARIMA, Prophet, Random Forest)
- [ ] Gráfico de intervalos de confianza
- [ ] Explicaciones de IA (SHAP values simplificado)

**Modelos** (⭐ **5-6 días - Trabajo Principal**):

- [ ] Entrenamiento modelos PIB (ARIMA/Prophet)
- [ ] Modelo población (regresión)
- [ ] Modelo desempleo (Random Forest/XGBoost)
- [ ] Validación cruzada temporal
- [ ] Serialización modelos (joblib/pickle)
- [ ] Notebook con análisis
- [ ] Documentación de features

**DevOps** (1-2 días):

- [ ] Servidor GPU opcional (si DL)
- [ ] Deploy de `prediction-service`
- [ ] Volúmenes para modelos (.pkl)
- [ ] Monitoring de performance

#### **📦 Entregables**

- ✅ 3 modelos predictivos funcionando
- ✅ API de predicciones
- ✅ Intervalos de confianza
- ✅ Notebooks documentados
- ✅ Métricas de accuracy

---

## ⚗️ **Sprint 5: Laboratorio Prescriptivo + Simulaciones**

### **Objetivo del Sprint**
>
> "Como policy maker, quiero simular escenarios para evaluar políticas públicas"

### **🎯 Épica**: Analítica Prescriptiva

#### **📝 Historias de Usuario**

### **Historia de Usuario: HU-501**

**Como** economista o policy maker  
**Quiero** simular cambios en inversión pública y ver su impacto en el PIB  
**Para** evaluar políticas fiscales antes de implementarlas  

**Prioridad**: Media ⭐⭐  
**Estimación**: 13 Story Points  
**Sprint**: Sprint 5 (Modelos Prescriptivos)  

**Criterios de Aceptación**:

- [ ] Slider interactivo para ajustar incremento de inversión pública (0% - 50%)
- [ ] Input para monto específico en millones de dólares
- [ ] Cálculo de impacto en PIB usando multiplicador fiscal calibrado
- [ ] Gráfico comparativo: Escenario base vs escenario con intervención
- [ ] Tabla con impacto en KPIs: PIB total, PIB per cápita, crecimiento %
- [ ] Disclaimer sobre limitaciones del modelo y supuestos
- [ ] Información sobre el multiplicador fiscal usado
- [ ] Botón "Ejecutar Simulación" con loading state

**Notas Técnicas**:

- Backend: Implementar modelo de multiplicador fiscal
  - Multiplicador típico para Ecuador: 0.8 - 1.2 (revisar literatura)
  - Considerar efectos de corto (1 año) y mediano plazo (3 años)
- API: `POST /api/simulate/gdp/investment`
  - Body: `{ investment_increase_pct: number, years: number }`
  - Response: `{ baseline: [], simulated: [], impact: {}, multiplier: number }`
- Componente: `InvestmentSimulator.tsx`
- Validar con datos históricos de Ecuador
- Disclaimer claro: "Estimaciones basadas en modelo simplificado"

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Notebook con calibración del multiplicador
- [ ] Modelo validado con casos históricos
- [ ] API funcional con tests
- [ ] Tests del simulador (>70% coverage)
- [ ] Componente frontend con tests
- [ ] Documentación de supuestos
- [ ] Validación con economista (si disponible)
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

### **Historia de Usuario: HU-502**

**Como** diseñador de políticas sociales  
**Quiero** simular programas sociales y evaluar su efecto en la reducción de pobreza  
**Para** optimizar el uso de recursos y maximizar el impacto social  

**Prioridad**: Media ⭐⭐  
**Estimación**: 13 Story Points  
**Sprint**: Sprint 5 (Modelos Prescriptivos)  

**Criterios de Aceptación**:

- [ ] Selector de política social con al menos 3 opciones:
  - Bono de desarrollo humano (incremento de cobertura/monto)
  - Programa de empleo juvenil
  - Subsidios educativos
- [ ] Parámetros ajustables: cobertura (% población), presupuesto (millones $)
- [ ] Cálculo de predicción de reducción de pobreza
- [ ] Análisis costo-beneficio mostrado claramente
- [ ] Gráfico comparativo: tasa de pobreza base vs simulada
- [ ] Tabla con desglose por provincia (impacto diferenciado)
- [ ] Métricas: personas beneficiadas, costo por persona, % reducción pobreza
- [ ] Disclaimer sobre supuestos del modelo

**Notas Técnicas**:

- Backend: Modelo calibrado con estudios de impacto de programas existentes
  - Revisar estudios del INEC, Banco Mundial sobre efectividad de programas
  - Parámetros calibrados con evidencia empírica
- API: `POST /api/simulate/poverty/programs`
  - Body: `{ program: string, coverage_pct: number, budget: number, years: number }`
  - Response: `{ baseline: [], simulated: [], cost_benefit: {}, impact_by_province: [] }`
- Componente: `SocialProgramSimulator.tsx`
- Incluir evidencia: "Basado en impacto observado de programa X (2018-2020)"

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Notebook con revisión de literatura y calibración
- [ ] Modelo validado con estudios previos
- [ ] API funcional con tests
- [ ] Tests del simulador (>70% coverage)
- [ ] Componente frontend con tests
- [ ] Documentación de evidencia usada
- [ ] Referencias bibliográficas incluidas
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

### **Historia de Usuario: HU-503**

**Como** analista estratégico  
**Quiero** comparar múltiples escenarios de políticas simultáneamente  
**Para** realizar análisis multi-política y seleccionar la mejor combinación  

**Prioridad**: Baja ⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 5 (Modelos Prescriptivos)  

**Criterios de Aceptación**:

- [ ] Capacidad de crear hasta 3 escenarios simultáneos
- [ ] Cada escenario puede combinar múltiples políticas
- [ ] Nombres personalizables para cada escenario (ej: "Escenario Optimista")
- [ ] Tabla comparativa de KPIs entre los escenarios:
  - PIB proyectado
  - Tasa de pobreza
  - Tasa de desempleo
  - Costo total de implementación
- [ ] Gráfico radar multidimensional para comparación visual
- [ ] Ranking automático de escenarios por criterio seleccionado
- [ ] Exportación del análisis completo a PDF
- [ ] Guardado de escenarios en localStorage o backend

**Notas Técnicas**:

- API: `POST /api/scenarios/compare`
  - Body: `{ scenarios: [{ name, policies: [{type, params}] }] }`
  - Response: `{ comparison_table: {}, radar_data: {}, rankings: {} }`
- Componente: `ScenarioComparison.tsx`
- Subcomponentes:
  - `ScenarioBuilder.tsx` (crear/editar escenarios)
  - `ComparisonTable.tsx` (tabla de KPIs)
  - `RadarChart.tsx` (visualización multidimensional)
- Usar recharts para gráfico radar
- Almacenamiento: usar Zustand o localStorage
- Exportación: reutilizar `exportToPDF` de exportUtils.ts

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Tests de componentes (>70% coverage)
- [ ] Tests de API de comparación
- [ ] Hasta 3 escenarios funcionan correctamente
- [ ] Tabla comparativa clara y legible
- [ ] Gráfico radar funcional
- [ ] Exportación a PDF funciona
- [ ] Guardado/carga de escenarios funciona
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

#### **✅ Tareas por Equipo**

**Backend** (3-4 días):

- [ ] Crear microservicio `scenario-service`
- [ ] Modelos: `Scenario`, `Policy`, `Simulation`
- [ ] Endpoints:
  - `POST /api/scenarios/simulate` (parámetros → resultados)
  - `GET /api/scenarios/policies` (políticas disponibles)
  - `POST /api/scenarios/compare` (comparar escenarios)
- [ ] Lógica de simulación (modelos econométricos)
- [ ] Validación de parámetros

**Frontend** (3-4 días):

- [ ] Servicio `scenarioService.ts`
- [ ] Actualizar `PrescriptiveSection.tsx` con simulador real
- [ ] Panel de controles (sliders, selects)
- [ ] Gráficos de comparación
- [ ] Guardado de escenarios (localStorage/backend)

**Modelos** (⭐ **4-5 días - Trabajo Principal**):

- [ ] Modelo de multiplicador fiscal (PIB)
- [ ] Modelo de impacto de programas sociales
- [ ] Calibración con datos históricos
- [ ] Validación con casos conocidos
- [ ] Documentación de supuestos

**DevOps** (1 día):

- [ ] Deploy de `scenario-service`
- [ ] Rate limiting (simulaciones costosas)
- [ ] Logs de simulaciones

#### **📦 Entregables**

- ✅ Simulador de políticas funcional
- ✅ 3+ políticas simulables
- ✅ Comparador de escenarios
- ✅ Modelos econométricos calibrados

---

## ✨ **Sprint 6: Refinamiento + UX + Repositorio**

### **Objetivo del Sprint**
>
> "Como usuario, quiero una experiencia pulida y acceder al repositorio de datos"

### **🎯 Épicas**: Pulido + Datos Abiertos

#### **📝 Historias de Usuario**

### **Historia de Usuario: HU-601**

**Como** usuario final del sistema  
**Quiero** una experiencia de navegación fluida sin bugs ni errores  
**Para** usar el dashboard de manera efectiva y profesional  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 13 Story Points  
**Sprint**: Sprint 6 (Refinamiento)  

**Criterios de Aceptación**:

- [ ] Todos los bugs críticos (P0) resueltos al 100%
- [ ] Bugs de prioridad alta (P1) resueltos al >90%
- [ ] Tiempos de carga de páginas < 2 segundos
- [ ] Transiciones y animaciones suaves (60fps)
- [ ] Diseño responsive funciona en móvil, tablet y desktop
- [ ] Navegación intuitiva (máximo 3 clics para cualquier función)
- [ ] Tests End-to-End (E2E) pasando al 100%
- [ ] Accesibilidad WCAG 2.1 nivel AA cumplida
- [ ] Performance Lighthouse > 90 en todas las métricas

**Notas Técnicas**:

- Usar Playwright o Cypress para tests E2E
- Escenarios E2E a cubrir:
  - Login/Logout
  - Navegación entre secciones
  - Filtrado de datos
  - Generación de predicciones
  - Ejecutar simulaciones
  - Exportación de datos
- Performance:
  - Code splitting adicional si es necesario
  - Lazy loading de componentes pesados
  - Optimización de imágenes
  - Compresión Gzip/Brotli
- Accesibilidad:
  - ARIA labels en componentes interactivos
  - Navegación por teclado funcional
  - Contraste de colores adecuado
  - Screen reader compatible

**Definition of Done**:

- [ ] Lista de bugs actualizada y cerrada
- [ ] Tests E2E implementados y pasando
- [ ] Lighthouse score > 90 documentado
- [ ] Accesibilidad validada con herramientas (axe, WAVE)
- [ ] Performance optimizado (bundle size <500KB inicial)
- [ ] Documentación de optimizaciones realizada
- [ ] Code review aprobado
- [ ] Validado en staging en múltiples dispositivos
- [ ] Demo aprobada por PO

### **Historia de Usuario: HU-602**

**Como** investigador, analista o desarrollador externo  
**Quiero** descargar datasets del repositorio de datos  
**Para** realizar análisis propios o integrar con otras plataformas  

**Prioridad**: Alta ⭐⭐⭐  
**Estimación**: 8 Story Points  
**Sprint**: Sprint 6 (Refinamiento)  

**Criterios de Aceptación**:

- [ ] Catálogo de datasets disponibles con información clara
- [ ] Para cada dataset: nombre, descripción, tamaño, fecha última actualización
- [ ] Preview de las primeras 10 filas de cada dataset
- [ ] Botón de descarga en múltiples formatos: CSV, Excel (.xlsx), JSON
- [ ] Metadatos accesibles: fuente de datos, fecha de publicación, licencia, contacto
- [ ] Buscador de datasets por palabra clave
- [ ] Filtros por categoría (población, economía, social, etc.)
- [ ] API REST para desarrolladores documentada (Swagger)
- [ ] Rate limiting en API (100 requests/hora por usuario)

**Notas Técnicas**:

- Backend: Crear microservicio `data-repository-service`
- Endpoints:
  - `GET /api/repository/datasets` - Listado de datasets
  - `GET /api/repository/datasets/:id` - Detalle de dataset
  - `GET /api/repository/datasets/:id/preview` - Primeras 10 filas
  - `GET /api/repository/datasets/:id/download?format=csv|xlsx|json` - Descarga
- Generación dinámica de archivos desde BD
- Limpieza automática de archivos temporales (cron job)
- Frontend: Actualizar `DataRepositorySection.tsx`
- Componentes:
  - `DatasetCatalog.tsx` - Tabla con búsqueda
  - `DatasetPreviewModal.tsx` - Modal con preview
  - `APIDocumentation.tsx` - Documentación de API pública
- Licencia: Creative Commons BY 4.0 (o similar)

**Definition of Done**:

- [ ] Código en repositorio
- [ ] API funcional con tests (>70% coverage)
- [ ] Tests de generación de archivos (CSV, Excel, JSON)
- [ ] Componente frontend con tests
- [ ] Buscador funciona correctamente
- [ ] Descarga en 3 formatos funciona
- [ ] Rate limiting implementado y testeado
- [ ] Documentación API completa en Swagger
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

### **Historia de Usuario: HU-603**

**Como** administrador del sistema  
**Quiero** tener métricas de uso y analytics del dashboard  
**Para** entender el comportamiento de usuarios y mejorar el sistema continuamente  

**Prioridad**: Media ⭐⭐  
**Estimación**: 5 Story Points  
**Sprint**: Sprint 6 (Refinamiento)  

**Criterios de Aceptación**:

- [ ] Google Analytics 4 (GA4) configurado correctamente
- [ ] Dashboard de analytics accesible (solo para admins)
- [ ] Métricas mostradas:
  - Número de usuarios activos (diarios, semanales, mensuales)
  - Endpoints más usados (top 10)
  - Páginas más visitadas
  - Tiempo promedio de sesión
  - Tasa de rebote
  - Dispositivos usados (desktop/móvil)
  - Navegadores usados
- [ ] Registro de errores con Sentry o similar
- [ ] Dashboard de errores: tipo de error, frecuencia, stack trace
- [ ] Alertas automáticas cuando hay picos de errores
- [ ] Logs centralizados accesibles

**Notas Técnicas**:

- Setup Google Analytics 4:
  - Crear cuenta y property en GA4
  - Instalar gtag.js o react-ga4
  - Configurar eventos personalizados:
    - `prediction_generated`
    - `simulation_executed`
    - `dataset_downloaded`
    - `export_triggered`
- Sentry para error tracking:
  - Instalar @sentry/react
  - Configurar DSN
  - Capturar errores automáticamente
  - Enviar contexto de usuario (sin PII)
- Backend:
  - Endpoint `GET /api/admin/analytics` (solo admin)
  - Agregar logs estructurados (Winston o Pino)
  - Considerar ELK stack (Elasticsearch, Logstash, Kibana) para logs
- Frontend:
  - Página `/admin/analytics` (protegida)
  - Gráficos de métricas con Recharts

**Definition of Done**:

- [ ] Código en repositorio
- [ ] Google Analytics configurado y validando datos
- [ ] Sentry configurado y capturando errores
- [ ] Dashboard de admin funcional
- [ ] Tests de componente de analytics
- [ ] Solo admins pueden acceder (RBAC)
- [ ] Documentación de eventos rastreados
- [ ] Privacy policy actualizada (GDPR compliance)
- [ ] Code review aprobado
- [ ] Funciona en staging
- [ ] Demo aprobada por PO

#### **✅ Tareas por Equipo**

**Backend** (2-3 días):

- [ ] Crear `data-repository-service`
- [ ] Endpoints:
  - `GET /api/repository/datasets` (listado)
  - `GET /api/repository/datasets/:id/preview`
  - `GET /api/repository/datasets/:id/download`
- [ ] Generación dinámica de archivos
- [ ] Limpieza de archivos temporales

**Frontend** (2-3 días):

- [ ] Actualizar `DataRepositorySection.tsx` con API real
- [ ] Tabla de datasets con búsqueda
- [ ] Preview modal
- [ ] Botones de descarga
- [ ] Documentación de API pública

**Todos** (2-3 días):

- [ ] Bug fixing priorizado
- [ ] Optimización de queries lentas
- [ ] Reducción de bundle (code splitting adicional)
- [ ] Tests E2E con Playwright
- [ ] Performance audit (Lighthouse >90)

**DevOps** (1-2 días):

- [ ] Setup Google Analytics
- [ ] Sentry para error tracking
- [ ] Logs centralizados (ELK stack o similar)
- [ ] Documentación de deployment

#### **📦 Entregables**

- ✅ Aplicación pulida sin bugs críticos
- ✅ Repositorio de datos funcional
- ✅ Analytics configurados
- ✅ Performance optimizado

---

## 📐 **Definition of Done (DoD)**

### **Para considerar una Historia de Usuario como "Done"**

#### **Código**

- [ ] Código commiteado en rama de feature
- [ ] Code review aprobado por al menos 1 desarrollador
- [ ] Merged a rama `dev`
- [ ] Sin conflictos de merge

#### **Testing**

- [ ] Tests unitarios escritos (coverage >70%)
- [ ] Tests de integración pasando
- [ ] Tests manuales documentados
- [ ] Sin bugs críticos

#### **Documentación**

- [ ] Swagger/OpenAPI actualizado (backend)
- [ ] JSDoc en funciones complejas (frontend)
- [ ] README actualizado si aplica
- [ ] CHANGELOG actualizado

#### **Deployment**

- [ ] Desplegado en ambiente de staging
- [ ] Demo realizada al PO
- [ ] PO acepta la funcionalidad
- [ ] Desplegado en producción (al final del sprint)

---

## 👥 **Roles y Responsabilidades**

### **Product Owner (PO)**

- ✅ Priorizar backlog
- ✅ Aceptar/rechazar historias
- ✅ Participar en demos
- ✅ Clarificar requisitos

### **Scrum Master (SM)**

- ✅ Facilitar ceremonias
- ✅ Remover impedimentos
- ✅ Proteger al equipo
- ✅ Coaching en Scrum

### **Equipo de Desarrollo**

**Frontend (1-2 devs)**:

- React/TypeScript
- Integración con APIs
- UX/UI
- Tests de componentes

**Backend (1-2 devs)**:

- Node.js/Python
- Microservicios
- Base de datos
- APIs RESTful

**Data Science/ML (1-2 devs)**:

- Modelos predictivos
- Modelos prescriptivos
- ETL de datos
- Análisis exploratorio

**DevOps (0.5-1 dev)**:

- CI/CD
- Docker/Kubernetes
- Monitoring
- Infraestructura

---

## 📅 **Ceremonias Scrum**

### **Sprint Planning** (4h al inicio de cada sprint)

- Selección de historias del backlog
- Estimación con Planning Poker
- Definición de Sprint Goal
- Compromisos del equipo

### **Daily Standup** (15min, diario)

- ¿Qué hice ayer?
- ¿Qué haré hoy?
- ¿Tengo impedimentos?

### **Sprint Review/Demo** (2h al final del sprint)

- Demo de funcionalidades completadas
- Feedback del PO y stakeholders
- Ajuste del backlog

### **Sprint Retrospective** (1.5h al final del sprint)

- ¿Qué salió bien?
- ¿Qué podemos mejorar?
- Acciones concretas para próximo sprint

---

## 📊 **Métricas de Éxito**

### **Por Sprint**

- ✅ Velocity (story points completados)
- ✅ % de historias completadas vs comprometidas
- ✅ Burndown chart (trabajo restante)
- ✅ Bugs encontrados vs resueltos

### **Del Proyecto**

- ✅ Release burnup (progreso hacia MVP)
- ✅ Code coverage (>70%)
- ✅ Performance (Lighthouse >85)
- ✅ Uptime de producción (>99%)

---

## 🎯 **Épicas del Producto (Product Backlog)**

```
ÉPICA 1: Análisis Demográfico (POBLACIÓN)       [Sprint 1] ⭐⭐⭐ ALTA
         └─ Frontend + Backend + Predictivo + Prescriptivo

ÉPICA 2: Análisis Económico (PIB)               [Sprint 2] ⭐⭐⭐ ALTA
         └─ Frontend + Backend + Predictivo + Prescriptivo
         
ÉPICA 3: Indicadores Sociales (POBREZA)          [Sprint 3] ⭐⭐⭐ ALTA
         └─ Frontend + Backend + Predictivo + Prescriptivo
         
ÉPICA 4: Empleo y Seguridad                      [Sprint 4] ⭐⭐   MEDIA
         └─ Frontend + Backend + Predictivo + Prescriptivo
         
ÉPICA 5: Refinamiento + Autenticación + Datos    [Sprint 5] ⭐⭐   MEDIA
         └─ Pulido + Login + Repositorio
```

**Nota**: Cada épica 1-4 aplica **Vertical Slicing** - todas las capas técnicas en un solo sprint.

---

## 💡 **Ventajas de Este Enfoque**

### **✅ Lo que SÍ logramos**

1. **Valor incremental**: Cada sprint entrega funcionalidad end-to-end
2. **Feedback temprano**: Demos útiles desde Sprint 1
3. **Integración continua**: Front, Back y Modelos alineados
4. **Paralelización**: Equipo trabaja en sincronía
5. **Flexibilidad**: Se puede ajustar prioridad entre sprints
6. **Demos impactantes**: Siempre hay algo que mostrar

### **❌ Lo que evitamos**

1. ❌ Trabajo descoordinado por componente
2. ❌ Integración solo al final (Big Bang)
3. ❌ Demos sin valor hasta sprint final
4. ❌ Descubrimiento tardío de problemas
5. ❌ Falta de motivación en equipo

---

## 🚀 **Plan de Acción Inmediato**

### **Semana 1 (Preparación - Antes de Sprint 1)**

1. [ ] Kick-off meeting con stakeholders
2. [ ] Definir equipo y roles (PO, SM, Developers)
3. [ ] Setup de herramientas (Git, Jira/Trello, Slack/Discord)
4. [ ] Crear Product Backlog inicial
5. [ ] Sesión de Product Backlog Refinement
6. [ ] Estimación de historias Sprint 1 y 2 (Planning Poker)
7. [ ] Definir y acordar Definition of Done
8. [ ] Configurar ambientes (dev, staging)

### **Semanas 2-3 (Sprint 1: POBLACIÓN)**

- Análisis completo de población (Frontend + Backend + ML)
- Demo: Módulo Población 100% funcional ✅

### **Semanas 4-5 (Sprint 2: PIB)**

- Análisis completo económico
- Demo: Módulo PIB 100% funcional ✅

### **Semanas 6-7 (Sprint 3: POBREZA)**

- Análisis completo social
- Demo: Módulo Pobreza 100% funcional ✅

### **Semanas 8-9 (Sprint 4: DESEMPLEO + SEGURIDAD)**

- Indicadores laborales y de seguridad
- Demo: Módulos completos ✅

### **Semana 10 (Sprint 5: REFINAMIENTO)**

- Pulido final + Login + Repositorio de Datos
- Deployment a producción
- Capacitación a usuarios
- Celebración 🎉

**Total**: 10 semanas (~2.5 meses)

---

## 📖 **Recursos Recomendados**

### **Herramientas**

- **Gestión**: Jira, Azure DevOps, Linear
- **Comunicación**: Slack, Microsoft Teams
- **Repositorio**: GitHub, GitLab
- **CI/CD**: GitHub Actions, Jenkins
- **Documentación**: Notion, Confluence

### **Templates**

- User Story: "Como [rol], quiero [acción] para [beneficio]"
- Criterios de Aceptación: Lista checklist verificable
- Definition of Done: Checklist por nivel (historia/sprint)

---

## 🎓 **Conclusión**

### **¿Es buena práctica dividir por segmentación de data?**

**Respuesta: NO directamente, PERO…**

✅ **SÍ funciona si**:

- Cada sprint incluye todas las capas (vertical slicing)
- Se genera valor entregable al final
- Hay coordinación estrecha entre equipos

❌ **NO funciona si**:

- Solo se trabaja una capa (solo backend de población)
- No hay integración hasta el final
- No se puede demostrar valor al PO

### **Tu propuesta mejorada**

En lugar de:

```
Sprint 1: Solo Backend de Población
Sprint 2: Solo Frontend de Población
Sprint 3: Solo Modelos de Población
```

Hacer:

```
Sprint 1: TODO de Población (Back + Front + Modelos)
Sprint 2: TODO de PIB (Back + Front + Modelos)
Sprint 3: TODO de Pobreza (Back + Front + Modelos)
```

---

## ✅ **Checklist de Inicio de Sprint 1**

Antes de comenzar Sprint 1 (POBLACIÓN COMPLETA):

**Organizacional**:

- [ ] Product Owner designado y disponible
- [ ] Scrum Master designado
- [ ] Equipo de 4 developers confirmado
- [ ] Horarios de ceremonias agendados (Planning, Daily, Review, Retro)

**Técnico**:

- [ ] Repositorio Git configurado con estructura de carpetas
- [ ] Ambientes creados (development, staging)
- [ ] CI/CD básico funcionando
- [ ] Herramienta de gestión configurada (Jira/Trello)
- [ ] Canal de comunicación (Slack/Discord) activo

**Backlog**:

- [ ] Product Backlog creado y priorizado
- [ ] Historias de Sprint 1 refinadas y estimadas
- [ ] Definition of Done acordada por el equipo
- [ ] Sprint Goal definido

**Compromiso**:

- [ ] Equipo comprometido con el Sprint Goal
- [ ] Todos entienden qué es Vertical Slicing
- [ ] Todos conocen su rol y responsabilidades

---

## 🎓 **Conclusión Final**

### **¿Es buena práctica dividir por segmentación de data (variables)?**

**Respuesta: SÍ, PERO aplicando Vertical Slicing correctamente**

✅ **CORRECTO - Por Variable con Vertical Slicing**:

```
Sprint 1: POBLACIÓN
  ├─ 4 personas trabajando en paralelo
  ├─ Frontend: Visualizaciones de población
  ├─ Backend: APIs de población  
  ├─ ML Predictivo: Forecasting de población
  └─ ML Prescriptivo: Simulaciones de población
  → Al final: Módulo completo funcional ✅

Sprint 2: PIB
  ├─ 4 personas trabajando en paralelo
  ├─ Frontend: Visualizaciones económicas
  ├─ Backend: APIs económicas
  ├─ ML Predictivo: Forecasting económico
  └─ ML Prescriptivo: Simulaciones económicas
  → Al final: Módulo completo funcional ✅
```

❌ **INCORRECTO - Por Capa Técnica (Horizontal Slicing)**:

```
Sprint 1: Solo Backend de todas las variables
  → Al final: Solo APIs, nada usable ❌
  
Sprint 2: Solo Frontend de todas las variables
  → Al final: Solo UI, sin datos reales ❌
  
Sprint 3: Solo Modelos ML
  → Al final: Solo modelos, sin integración ❌
  
Sprint 4: Integración (Big Bang)
  → Alto riesgo, problemas al final ❌
```

### **🎯 Principios Clave**

1. **Vertical Slicing es obligatorio en Scrum**
   - Cada sprint debe entregar valor end-to-end
   - "Potencialmente liberable" no es opcional

2. **Organizar por variable/feature es válido**
   - Mientras cada sprint incluya TODAS las capas
   - No confundir con horizontal slicing

3. **El equipo trabaja como uno solo**
   - No son 4 proyectos paralelos
   - Es 1 proyecto con 4 especialidades

4. **Demos deben mostrar valor real**
   - No mockups ni "casi funciona"
   - Funcionalidad completa cada sprint

### **🚀 Resultado Esperado**

Siguiendo esta planificación:

**Después de Sprint 1** (Semana 3):

- ✅ Módulo de Población funcional y desplegable
- ✅ Usuarios pueden analizar datos demográficos
- ✅ Sistema de predicción funciona
- ✅ Simulador de políticas opera

**Después de Sprint 2** (Semana 5):

- ✅ Módulo de Población + Módulo de PIB
- ✅ Análisis demográfico Y económico

**Después de Sprint 5** (Semana 10):

- ✅ Sistema completo en producción
- ✅ 4 áreas de análisis (Población, PIB, Pobreza, Empleo/Seguridad)
- ✅ Autenticación y repositorio de datos
- ✅ Sistema pulido y optimizado

**¡Esto es Scrum bien aplicado!** 🎉

---

### **📚 Recursos de Aprendizaje SCRUM**

**Libros Recomendados**:

- "Scrum: The Art of Doing Twice the Work in Half the Time" - Jeff Sutherland
- "User Stories Applied" - Mike Cohn
- "Agile Estimating and Planning" - Mike Cohn

**Guías Oficiales**:

- Scrum Guide (scrum.org) - 13 páginas, lectura obligatoria
- Agile Manifesto (agilemanifesto.org)

**Certificaciones** (Opcionales):

- Professional Scrum Master I (PSM I) - scrum.org
- Certified ScrumMaster (CSM) - scrumalliance.org

---

**¡Éxito con el proyecto Data Hub Ecuador! 🎯🚀**

---

## 📊 **RESUMEN VISUAL: Vertical Slicing Aplicado**

```
╔═══════════════════════════════════════════════════════════════╗
║           ENFOQUE CORRECTO: VERTICAL SLICING                  ║
╚═══════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────┐
│  SPRINT 1: POBLACIÓN COMPLETA [1 semana]                    │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │  Frontend   │  │   Backend   │  │     ML      │        │
│  │             │  │             │  │             │        │
│  │ • KPIs      │  │ • APIs      │  │ • Predictivo│        │
│  │ • Gráficos  │◄─┤ • Database  │◄─┤ • Prescriptivo│      │
│  │ • Mapas     │  │ • Endpoints │  │ • APIs      │        │
│  │ • Filtros   │  │ • Modelos   │  │ • Notebooks │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
│                                                             │
│  RESULTADO: Módulo Población 100% funcional ✅              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  SPRINT 2: PIB COMPLETO [1 semana]                          │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │  Frontend   │  │   Backend   │  │     ML      │        │
│  │             │  │             │  │             │        │
│  │ • Economia  │  │ • APIs      │  │ • Predictivo│        │
│  │ • PIB       │◄─┤ • Database  │◄─┤ • Prescriptivo│      │
│  │ • Macro     │  │ • Endpoints │  │ • APIs      │        │
│  │ • Sectores  │  │ • Modelos   │  │ • Notebooks │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
│                                                             │
│  RESULTADO: Módulo PIB 100% funcional ✅                    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  SPRINT 3: POBREZA COMPLETA [1 semana]                      │
│  SPRINT 4: DESEMPLEO + SEGURIDAD [1 semana]                │
│  SPRINT 5: REFINAMIENTO + LOGIN [1 semana]                  │
└─────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════
TOTAL: 5 SEMANAS (~1.5 MESES) | 5 SPRINTS | 4 MÓDULOS COMPLETOS
═══════════════════════════════════════════════════════════════
```

### 🎯 **Reglas de Oro del Vertical Slicing**

1. ✅ **Cada sprint = Una VARIABLE completa**
   - No dividir Población en múltiples sprints
   - No hacer solo Backend en un sprint

2. ✅ **Cada sprint = TODAS las capas técnicas**
   - Frontend + Backend + ML trabajando en paralelo
   - Integración continua durante el sprint, no al final

3. ✅ **Cada sprint = Incremento DESPLEGABLE**
   - Al final del sprint, se puede usar el módulo
   - Demo muestra funcionalidad end-to-end real

4. ✅ **4 personas trabajando simultáneamente**
   - No hay "turnos" ni esperas
   - Coordinación diaria en Daily Standup

5. ✅ **Valor entregado cada semana**
   - PO puede ver progreso tangible semanalmente
   - Stakeholders pueden probar funcionalidades rápidamente
   - Feedback inmediato y adaptación ágil

---

## 🚦 **Señales de que lo Estás Haciendo Bien**

✅ En el Daily Standup, las 4 personas hablan sobre la MISMA variable  
✅ En el Sprint Review, muestras funcionalidad completa funcionando  
✅ Al final del sprint, puedes desplegar a producción si quieres  
✅ No hay frases como "esperando a que Frontend termine"  
✅ Los bugs se descubren temprano, no al final del proyecto  
✅ El equipo está motivado porque ve progreso real  
✅ El PO está contento porque puede usar las features  

---

## 🛑 **Señales de Alerta (NO Vertical Slicing)**

❌ "En este sprint solo hacemos backend"  
❌ "La integración será en el último sprint"  
❌ "Frontend está esperando a que backend termine"  
❌ "No podemos hacer demo porque falta integrar"  
❌ "Vamos a probar todo junto al final"  
❌ Sprints con nombres como "Sprint de Testing"  

**Si ves estas señales → DETENTE y reorganiza con Vertical Slicing** 🛑

---

_Generado para Data Hub Ecuador - Metodología Scrum con Vertical Slicing_  
_Actualizado: 27 de febrero de 2026_
