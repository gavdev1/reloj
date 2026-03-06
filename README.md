# 🕒 Digital Clock & Date Widget

Una implementación sencilla y eficiente de un **reloj digital en tiempo real** con detección automática de cambio de día, construida con JavaScript vanilla.

## 🚀 Características

* **Reloj en tiempo real:** Formato de 24 horas con segundos.
* **Fecha dinámica:** Muestra la fecha larga en español (ej. "Hoy es 6 de marzo de 2026").
* **Optimización de rendimiento:** La función de fecha solo se actualiza cuando el día cambia realmente, evitando renders innecesarios.
* **Formateo inteligente:** Uso de `padStart` para mantener la estética de dos dígitos ($00:00:00$).

---

## 🛠️ Estructura del Código

El script se divide en tres responsabilidades principales para mantener el código limpio y mantenible:

### 1. Gestión de la Hora (`getHour`)

Captura los componentes del objeto `Date` y los formatea como una cadena de texto.

* **Input:** Objeto `Date` actual.
* **Output:** Actualización del DOM en el elemento `#clock`.

### 2. Gestión de la Fecha (`getDate`)

Utiliza `toLocaleString` para obtener el nombre del mes en español de forma nativa, sin necesidad de arrays manuales.

* **Persistencia:** Almacena el `lastDay` para comparar cambios de ciclo.

### 3. Ciclo de Actualización (`updateClock`)

Se ejecuta cada **1000ms** (1 segundo). Incluye una validación lógica para la fecha:

```javascript
lastDay !== currentDate.getDate() && getDate(currentDate)

```

> **Nota:** Esta línea asegura que la función de fecha (más pesada que la del reloj) solo se ejecute una vez al día o al cargar la página.

---

## 📦 Instalación y Uso

1. Asegúrate de tener en tu HTML los elementos con los IDs correspondientes:
```html
<div id="clock"></div>
<div id="date"></div>

```


2. Copia el código JavaScript en tu archivo `.js` o dentro de etiquetas `<script>`.
3. ¡Listo! El reloj comenzará a correr automáticamente.

---
