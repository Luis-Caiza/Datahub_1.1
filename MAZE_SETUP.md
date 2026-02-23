# Configuración de Maze para Analytics EC

## 🎯 Resumen

Este documento explica cómo Maze está configurado en la aplicación y qué mejoras se han implementado para garantizar un tracking correcto de las interacciones del usuario.

## ✅ Cambios Implementados

### 1. **Sistema de Rutas Individuales**

Se implementó un sistema de rutas específicas para cada sección del dashboard:

```
/                → Overview
/geographic      → Análisis Geográfico
/analysis        → Análisis & Drivers
/prediction      → Centro de Predicción
/scenarios       → Laboratorio Prescriptivo
/data            → Repositorio de Datos
```

**Problema resuelto:** Maze ahora detecta cada cambio de sección como una navegación real, permitiendo crear paths de prueba efectivos.

### 2. **Atributos data-maze en Elementos Interactivos**

Se agregaron atributos `data-maze` y `data-maze-label` a todos los elementos clickeables:

#### Sidebar Navigation

- ✅ Botones de navegación principal (`data-maze="navigation-button"`)
- ✅ Botón de colapsar/expandir sidebar (`data-maze="toggle-sidebar"`)
- ✅ Botones de navegación secundaria (`data-maze="secondary-button"`)

#### Header

- ✅ Botón de menú móvil (`data-maze="menu-button"`)
- ✅ Campo de búsqueda (`data-maze="search-input"`)
- ✅ Botón de notificaciones (`data-maze="notifications-button"`)
- ✅ Menú de usuario (`data-maze="user-menu"`)
- ✅ Botón de logout (`data-maze="logout-button"`)

#### Sección Prescriptiva

- ✅ Tarjetas de escenarios (`data-maze="scenario-card"`)
- ✅ Sliders de simulación (`data-maze="slider"`)
- ✅ Controles de simulación (`data-maze="simulation-control"`)

### 3. **Configuración de Seguridad (CSP)**

El archivo `netlify.toml` está configurado para permitir scripts de Maze:

```toml
Content-Security-Policy = """
  script-src 'self' 'unsafe-inline' 'unsafe-eval' https://snippet.maze.co https://*.maze.co;
  connect-src 'self' https://snippet.maze.co https://*.maze.co https://api.maze.co wss://*.maze.co;
  frame-src 'self' https://*.maze.co;
"""
```

## 🧪 Cómo Crear Tests en Maze

### Paso 1: Verificar la Instalación

1. Abre las DevTools del navegador (F12)
2. En la consola, ejecuta: `console.log(window.mazeUniversalSnippetApiKey)`
3. Deberías ver tu API key: `d01feb75-9b26-43f3-9043-89419a554e3a`

### Paso 2: Crear un Path de Prueba

En Maze, crea un nuevo test con estas opciones:

**Ejemplo de Flow:**

1. **Inicio:** `https://tu-dominio.netlify.app/`
2. **Tarea:** "Navega al Centro de Predicción"
3. **Click esperado:** Botón con `data-maze-label="Centro de Predicción"`
4. **Destino:** `https://tu-dominio.netlify.app/prediction`

### Paso 3: Probar Interacciones Específicas

#### Test de Navegación

```
1. Click en "Lab. Prescriptivo" (detectado por data-maze-section="scenarios")
2. Espera navegación a /scenarios
3. Éxito: Usuario llega a la sección correcta
```

#### Test de Simulación

```
1. Navega a /scenarios
2. Click en tarjeta "Escenario Optimista" (data-maze-label="Escenario Optimista")
3. Interacción con slider (data-maze="slider")
4. Observa cambios en métricas
```

#### Test de Usuario

```
1. Click en menú de usuario (data-maze="user-menu")
2. Click en "Cerrar sesión" (data-maze="logout-button")
3. Espera navegación a /auth
```

## 🔍 Elementos Trackeables por Maze

### Navegación Principal

- **Overview** → `[data-maze-section="overview"]`
- **Análisis Geográfico** → `[data-maze-section="geographic"]`
- **Análisis & Drivers** → `[data-maze-section="analysis"]`
- **Centro de Predicción** → `[data-maze-section="prediction"]`
- **Lab. Prescriptivo** → `[data-maze-section="scenarios"]`
- **Repositorio de Datos** → `[data-maze-section="data"]`

### Controles Interactivos

- **Sliders de Simulación** → `[data-maze="slider"]`
- **Tarjetas de Escenario** → `[data-maze="scenario-card"]`
- **Botón de Logout** → `[data-maze="logout-button"]`
- **Búsqueda** → `[data-maze="search-input"]`

## 🐛 Troubleshooting

### Maze no detecta clics

**Solución 1:** Verifica los atributos `data-maze`

```javascript
// En DevTools
document.querySelectorAll('[data-maze]')
// Debería mostrar todos los elementos trackeables
```

**Solución 2:** Verifica que la CSP no esté bloqueando Maze

```javascript
// En la pestaña Network, busca:
// - maze-universal-loader.js (debe cargar correctamente)
// - Conexiones a snippet.maze.co (deben ser exitosas)
```

**Solución 3:** Verifica que los eventos se propaguen

- Asegúrate de que no hay `e.stopPropagation()` en elementos importantes
- Los clics deben llegar hasta el DOM root para que Maze los capture

### Maze no detecta cambios de página

**Verificar:**

1. ¿La URL cambió? (Debe cambiar de `/` a `/scenarios`, etc.)
2. ¿React Router está funcionando? (Verifica en la barra de direcciones)
3. ¿Maze está escuchando eventos de navegación? (Verifica en Network tab)

## 📊 Métricas Sugeridas para Maze

### User Flow Tests

- ✅ Tiempo para completar navegación a una sección específica
- ✅ Tasa de éxito en encontrar "Lab. Prescriptivo"
- ✅ Número de clics para acceder a datos específicos

### Usability Tests

- ✅ Comprensión de las tarjetas de escenarios
- ✅ Facilidad de uso de los sliders de simulación
- ✅ Claridad del análisis en tiempo real (campo con IA)

### A/B Tests

- ✅ Sidebar colapsada vs expandida (impacto en navegación)
- ✅ Posición de elementos clave
- ✅ Texto de botones y labels

## 🚀 Próximos Pasos

1. **Desplegar en Netlify** con todos los cambios
2. **Crear tests base** en Maze para validar la configuración
3. **Invitar usuarios** para pruebas de usabilidad
4. **Analizar resultados** y optimizar la UX

## 📞 Soporte

Si Maze sigue sin detectar interacciones correctamente, contacta a:

- Soporte de Maze: <https://maze.co/support>
- Verifica la documentación: <https://help.maze.co/>

---

**Última actualización:** 15 de febrero de 2026
**API Key:** `d01feb75-9b26-43f3-9043-89419a554e3a`
