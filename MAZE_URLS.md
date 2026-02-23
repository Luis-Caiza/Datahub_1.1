# 🎯 Guía Completa de URLs para Maze Testing

## ✅ Sistema Implementado

Cada interacción significativa en la aplicación ahora genera una **URL única** que Maze puede detectar y trackear correctamente.

---

## 📋 URLs Disponibles por Sección

### 1. **Overview** (`/` o `/?filter=...`)

#### URL Base

```
https://tu-dominio.netlify.app/
```

#### Filtros de Variables (KPIs)

```
/?filter=todos                  → Resumen General
/?filter=poblacion              → Población Total
/?filter=alfabetizacion         → Tasa de Alfabetización
/?filter=esperanzaVida          → Esperanza de Vida
/?filter=pib                    → PIB
/?filter=idh                    → Índice de Desarrollo Humano
/?filter=desempleo              → Tasa de Desempleo
```

**Ejemplo de ruta en Maze:**

1. Usuario inicia en `/`
2. Click en "Población" → Navega a `/?filter=poblacion`
3. Click en "IDH" → Navega a `/?filter=idh`

---

### 2. **Repositorio de Datos** (`/data?...`)

#### URL Base

```
https://tu-dominio.netlify.app/data
```

#### Filtros de Categoría

```
/data?category=Economía
/data?category=Educación
/data?category=Salud
/data?category=Demografía
```

#### Filtros de Estado

```
/data?status=all                → Todos los datasets
/data?status=processed          → Datos procesados
/data?status=unprocessed        → Datos no procesados
```

#### Combinación de Filtros

```
/data?category=Economía&status=processed
```

#### Modal de Descarga

```
/data?modal=download&dataset=DS001               → Abre modal para dataset específico
/data?modal=download&dataset=DS001&email-filled=true    → Email ingresado
/data?modal=download&dataset=DS001&action=submitting    → Enviando formulario
/data?modal=download&dataset=DS001&action=success      → Descarga exitosa ✅
```

**Ejemplo de ruta completa en Maze (TU CASO DE USO):**

1. Usuario inicia en `/` (Overview)
2. Click en "Repositorio de Datos" → `/data`
3. Click en filtro "Economía" → `/data?category=Economía`
4. Click en botón "Descargar" del dataset → `/data?category=Economía&modal=download&dataset=DS001`
5. Escribe email válido → `/data?category=Economía&modal=download&dataset=DS001&email-filled=true`
6. Click en "Enviar documento" → `/data?category=Economía&modal=download&dataset=DS001&action=submitting`
7. **✅ ÉXITO**: URL cambia a `/data?category=Economía&modal=download&dataset=DS001&action=success`

---

### 3. **Lab. Prescriptivo** (`/scenarios?...`)

#### URL Base

```
https://tu-dominio.netlify.app/scenarios
```

#### Selección de Escenarios

```
/scenarios?scenario=Escenario%20Optimista
/scenarios?scenario=Escenario%20Base
/scenarios?scenario=Escenario%20Adverso
```

#### Ajuste de Sliders

```
/scenarios?edu=60                              → Inversión en educación al 60%
/scenarios?salud=70                            → Inversión en salud al 70%
/scenarios?petroleo=90                         → Precio del petróleo $90/barril
/scenarios?interes=5                           → Tasa de interés al 5%
```

#### Combinación Completa

```
/scenarios?scenario=Escenario%20Optimista&edu=65&salud=70&petroleo=85&interes=6
```

**Ejemplo de ruta en Maze:**

1. Usuario inicia en `/` (Overview)
2. Click en "Lab. Prescriptivo" → `/scenarios`
3. Click en "Escenario Optimista" → `/scenarios?scenario=Escenario%20Optimista`
4. Ajusta slider de educación → `/scenarios?scenario=Escenario%20Optimista&edu=65`
5. Ajusta slider de salud → `/scenarios?scenario=Escenario%20Optimista&edu=65&salud=70`

---

### 4. **Análisis Geográfico** (`/geographic?...`)

#### URL Base

```
https://tu-dominio.netlify.app/geographic
```

#### Selección de Indicador

```
/geographic?indicator=poblacion          → Población Total
/geographic?indicator=densidad           → Densidad Poblacional
/geographic?indicator=pobreza            → Índice de Pobreza
/geographic?indicator=analfabetismo      → Tasa de Analfabetismo
/geographic?indicator=seguridad          → Índice de Seguridad
```

#### Selector de Período

```
/geographic?period=past                  → Período Pasado
/geographic?period=present               → Período Actual
/geographic?period=future                → Proyección Futura
```

#### Selección de Provincia

```
/geographic?province=Pichincha           → Ver datos de Pichincha
/geographic?province=Guayas              → Ver datos de Guayas
/geographic?province=Azuay               → Ver datos de Azuay
```

#### Combinación Completa

```
/geographic?indicator=poblacion&period=present&province=Pichincha
/geographic?indicator=densidad&period=future&province=Guayas
/geographic?indicator=seguridad&period=present&province=Azuay
```

**Ejemplo de ruta en Maze:**

1. Usuario inicia en `/` (Overview)
2. Click en "Análisis Geográfico" → `/geographic`
3. Cambia indicador a "Densidad" → `/geographic?indicator=densidad`
4. Cambia período a "Futuro" → `/geographic?indicator=densidad&period=future`
5. Click en provincia en Top 5 → `/geographic?indicator=densidad&period=future&province=Guayas`
6. Click en otra provincia en el mapa → `/geographic?indicator=densidad&period=future&province=Pichincha`

---

### 5. **Análisis & Drivers** (`/analysis`)

```
https://tu-dominio.netlify.app/analysis
```

### 6. **Centro de Predicción** (`/prediction?...`)

#### URL Base

```
https://tu-dominio.netlify.app/prediction
```

#### Selección de Indicador

```
/prediction?indicator=pib              → PIB Nacional
/prediction?indicator=pobreza          → Índice de Pobreza
/prediction?indicator=poblacion        → Población
/prediction?indicator=inseguridad      → Tasa de Inseguridad
/prediction?indicator=desempleo        → Tasa de Desempleo
```

#### Toggle XAI (Explicabilidad)

```
/prediction?xai=true                   → Mostrar análisis SHAP
/prediction?xai=false                  → Ocultar análisis SHAP
```

#### Combinación Completa

```
/prediction?indicator=pobreza&xai=true
/prediction?indicator=desempleo&xai=false
```

**Ejemplo de ruta en Maze:**

1. Usuario inicia en `/` (Overview)
2. Click en "Centro de Predicción" → `/prediction`
3. Click en tarjeta KPI "Pobreza" → `/prediction?indicator=pobreza`
4. Click en botón "XAI" → `/prediction?indicator=pobreza&xai=false`
5. Selecciona "Desempleo" en dropdown → `/prediction?indicator=desempleo&xai=false`
6. Click en tarjeta KPI "PIB" → `/prediction?indicator=pib&xai=false`

---

## 🎬 Ejemplos de Tests en Maze

### Test 1: Descarga de Dataset (Tu caso de uso)

```
Tarea: "Descarga el dataset de indicadores económicos"

Paso 1: / → Overview (inicio)
Paso 2: /data → Click en "Repositorio de Datos"
Paso 3: /data?category=Economía → Filtrar por Economía
Paso 4: /data?category=Economía&modal=download&dataset=DS001 → Click "Descargar"
Paso 5: /data?...&email-filled=true → Ingresa email
Paso 6: /data?...&action=success → Click "Enviar documento" ✅ ÉXITO
```

### Test 2: Filtrado de KPIs en Overview

```
Tarea: "Consulta los indicadores de población"

Paso 1: / → Overview
Paso 2: /?filter=poblacion → Click en filtro "Población" ✅ ÉXITO
```

### Test 3: Simulación de Escenarios

```
Tarea: "Simula el escenario optimista ajustando inversión en educación"

Paso 1: / → Overview
Paso 2: /scenarios → Click en "Lab. Prescriptivo"
Paso 3: /scenarios?scenario=Escenario%20Optimista → Selecciona escenario
Paso 4: /scenarios?scenario=...&edu=75 → Ajusta slider a 75% ✅ ÉXITO
```

### Test 4: Análisis Geográfico por Provincia

```
Tarea: "Analiza la densidad poblacional de Guayas"

Paso 1: / → Overview
Paso 2: /geographic → Click en "Análisis Geográfico"
Paso 3: /geographic?indicator=densidad → Selecciona indicador "Densidad"
Paso 4: /geographic?indicator=densidad&province=Guayas → Click en provincia ✅ ÉXITO
```

### Test 5: Predicción con Explicabilidad AI

```
Tarea: "Consulta la predicción de pobreza con análisis XAI"

Paso 1: / → Overview
Paso 2: /prediction → Click en "Centro de Predicción"
Paso 3: /prediction?indicator=pobreza → Click en tarjeta KPI "Pobreza"
Paso 4: /prediction?indicator=pobreza&xai=true → Activa XAI ✅ ÉXITO
```

---

## 🔍 Cómo Verificar que Funciona

### En tu navegador local o en producción

1. **Abre DevTools** (F12)
2. **Navega por la aplicación** haciendo clics
3. **Observa la barra de direcciones** - debe cambiar con cada interacción

**Ejemplo:**

- Click en botón → URL cambia de `/data` a `/data?category=Economía`
- Maze detecta esto como **navegación nueva** ✅

### Comando de verificación

```javascript
// En consola del navegador
console.log(window.location.href);
// Debería mostrar URL con query params después de cada click
```

---

## 📊 Tabla de Referencia Rápida

| Acción | URL Generada | Detectable por Maze |
|--------|--------------|---------------------|
| Click en "Repositorio de Datos" | `/data` | ✅ Sí |
| Filtrar por categoría | `/data?category=Economía` | ✅ Sí |
| Click en "Descargar" | `/data?...&modal=download&dataset=DS001` | ✅ Sí |
| Escribir email | `/data?...&email-filled=true` | ✅ Sí |
| Click en "Enviar documento" | `/data?...&action=success` | ✅ Sí |
| Filtrar KPI en Overview | `/?filter=poblacion` | ✅ Sí |
| Seleccionar escenario | `/scenarios?scenario=...` | ✅ Sí |
| Mover slider | `/scenarios?...&edu=65` | ✅ Sí |
| Cambiar indicador geográfico | `/geographic?indicator=densidad` | ✅ Sí |
| Cambiar período temporal | `/geographic?...&period=future` | ✅ Sí |
| Click en provincia (mapa/modal) | `/geographic?...&province=Guayas` | ✅ Sí |
| Seleccionar indicador predicción | `/prediction?indicator=pobreza` | ✅ Sí |
| Click en tarjeta KPI predicción | `/prediction?indicator=desempleo` | ✅ Sí |
| Toggle XAI explicabilidad | `/prediction?...&xai=true` | ✅ Sí |

---

## 🎯 Ventajas de este Sistema

1. **✅ Cada clic genera URL única** → Maze lo detecta como navegación
2. **✅ URLs descriptivas** → Fácil de entender qué hace cada paso
3. **✅ Compartibles** → Puedes compartir estados específicos
4. **✅ Historial funcional** → Botones atrás/adelante funcionan
5. **✅ SEO friendly** → Los query params son indexables

---

## 🚨 Importante para Maze

### Maze ahora podrá

- ✅ Detectar cada click en botones
- ✅ Detectar cada cambio de filtro
- ✅ Detectar cada paso en modales
- ✅ Crear rutas con múltiples pasos
- ✅ Medir tiempo entre pasos
- ✅ Ver donde se quedan los usuarios

### Ya NO verás

- ❌ "We didn't detect any clicks on this page"
- ❌ "Navigating to a new page creates a new step"

---

## 📝 Notas Técnicas

### Parámetros de Query String

- `?filter=` → Filtros de variables en Overview
- `?category=` → Categoría de dataset
- `?status=` → Estado de procesamiento
- `?modal=` → Modal abierto
- `?dataset=` → ID del dataset
- `?email-filled=` → Email ingresado
- `?action=` → Acción en progreso
- `?scenario=` → Escenario seleccionado
- `?edu=`, `?salud=`, `?petroleo=`, `?interes=` → Valores de sliders
- `?indicator=` → Indicador geográfico activo (poblacion, densidad, pobreza, analfabetismo, seguridad) o indicador de predicción (pib, pobreza, poblacion, inseguridad, desempleo)
- `?period=` → Período temporal (past, present, future)
- `?province=` → Provincia seleccionada en el mapa
- `?xai=` → Mostrar/ocultar explicabilidad AI (true/false)

### Codificación URL

- Espacios → `%20`
- Ejemplo: `Escenario Optimista` → `Escenario%20Optimista`

---

## 🎉 Resultado Final

**Antes:** Maze no detectaba clics → ❌  
**Ahora:** Maze detecta TODAS las interacciones → ✅

Tu aplicación está completamente optimizada para pruebas de usabilidad con Maze. Cada click, cada filtro, cada modal genera una URL única que Maze puede trackear.

---

**Fecha de implementación:** 15 de febrero de 2026  
**Versión:** 2.0 - Sistema completo de rutas con query parameters
