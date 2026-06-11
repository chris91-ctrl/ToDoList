# 🚀 To-Do List con POO y LocalStorage

Una aplicación de lista de tareas diseñada con un enfoque de ingeniería, aplicando Programación Orientada a Objetos (POO) en JavaScript, persistencia de datos local y un diseño adaptable para dispositivos móviles.

## 🎯 Características Principales

* **Arquitectura basada en Clases (POO):** Separación clara entre la estructura de la entidad (`Tareas`) y la lógica de manipulación del DOM (`GestorTareas`).
* **Persistencia de Datos (LocalStorage):** Las tareas no se pierden al recargar el navegador; el estado actual se lee y escribe dinámicamente.
* **Validación de Datos con Expresiones Regulares:** Control estricto de entradas para evitar registros vacíos o caracteres no deseados en el flujo.
* **Interfaz Dinámica y Responsive:** Diseño controlado mediante CSS (Flexbox) que se adapta automáticamente a pantallas de escritorio y móviles sin romper los elementos interactivos generados por JS.

## 🛠️ Tecnologías Utilizadas

* **HTML5** (Estructura semántica)
* **CSS3** (Layout dinámico, Flexbox, Media Queries)
* **JavaScript (ES6+)** (Clases, Manipulación del DOM, Métodos de Arrays como `filter` y `some`)

## 💡 Aprendizajes Clave en este Proyecto

1.  **Manipulación Dinámica del DOM:** Manejo del flujo visual al inyectar elementos interactivos (`li`, `buttons`, `inputs`) directamente desde clases de JS.
2.  **Validación Robusta:** Sustitución de validaciones ambiguas por Expresiones Regulares para asegurar la integridad de los textos.
3.  **Lógica del Estado:** Control de estados mediante operadores lógicos y de negación para el tachado (`line-through`) y bloqueo de botones al completar tareas.

---
*Desarrollado con enfoque de optimización y código limpio.*