# 🤖 AGENTS.md — Plataforma de Turnos Médicos (Etapa 2)

Este archivo define el **contrato operativo** para el agente CODEX.

Describe:
- qué proyecto se está construyendo
- cómo debe organizarse
- en qué etapas avanzar
- cómo versionar el trabajo

El enfoque es **Frontend Moderno con Arquitectura Vanilla (HTML / CSS / JS)**, sin frameworks.

---

## 🎯 Contexto General

Proyecto educativo correspondiente a la **Etapa 2 – Frontend Moderno**.

El objetivo es pasar de páginas HTML a una **aplicación del lado del cliente (SPA)**, incorporando:

- Interactividad
- Estado centralizado
- Navegación por rutas
- Render dinámico
- Arquitectura modular

El foco está en **criterio técnico y arquitectónico**, no en productividad comercial.

---

## 🧱 Arquitectura Base

Arquitectura **Frontend Vanilla Modular por Capas**:

- **HTML** → estructura y semántica
- **CSS / SCSS** → layout, estilos y experiencia visual
- **JavaScript** → estado, lógica, navegación e interacción

Cada responsabilidad debe estar **claramente separada**.

---

## 📁 Estructura Inicial del Proyecto

El agente debe crear y respetar una estructura base como la siguiente:

```txt
/
├── index.html
├── AGENTS.md
├── README.md
├── .gitignore
├── LICENSE
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── router.js
│   ├── routes.js
│   ├── store.js
│   ├── views/
│   ├── features/
│   ├── services/
│   └── utils/
├── data/
│   ├── specialties.json
│   ├── specialists.json
│   └── appointments.json
```

La estructura puede evolucionar, pero no debe romper la separación por responsabilidades.

---

## 🗃️ Control de Versiones (Git)

### Inicialización del Repositorio

El proyecto debe:

- inicializar un repositorio Git local
- preparar el proyecto para ser publicado en GitHub
- permitir despliegue estático (GitHub Pages o Live Server)

---

## 📄 .gitignore

Debe existir un archivo `.gitignore` acorde a un proyecto frontend vanilla, excluyendo por ejemplo:

- configuraciones locales de editor
- carpetas temporales
- archivos de sistema

---

## 📜 Licencia

El proyecto debe incluir un archivo `LICENSE` con:

- Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International
- Uso educativo
- Redistribución permitida con atribución
- Sin uso comercial

---

## 🧾 Estrategia de Commits

El agente debe trabajar con commits pequeños y semánticos.

Reglas:

- un commit por unidad lógica de avance
- mensajes claros y descriptivos
- evitar commits masivos

Formato sugerido:

```txt
feat: estructura inicial del proyecto
feat: router SPA y navegación base
feat: store global y estado inicial
feat: vista de especialidades
feat: flujo de turnos
style: ajustes de layout y UI
docs: actualización de README
```

No se deben mezclar:

- lógica
- estilos
- documentación

en un mismo commit salvo que sea necesario.

---

## 👥 Roles del Sistema (Simulados)

- Paciente
- Especialista
- Administrador (opcional)

El rol activo determina:

- vistas visibles
- acciones disponibles
- datos renderizados

No existe autenticación real; el rol se simula desde la UI o el estado.

---

## 🔄 Flujo General de la Aplicación

- El usuario navega por rutas SPA
- El router decide qué vista renderizar
- Las vistas leen el estado global
- Las acciones modifican el estado
- El render se actualiza sin recargar la página

---

## 🧪 Fuente de Datos

- Datos mockeados en archivos `.json`
- Cargados al iniciar la app
- Persistidos en `localStorage`

No hay backend ni llamadas reales a APIs.

---

## 🧭 Etapas de Construcción

### 🟦 Etapa 1 — Shell de la Aplicación

Objetivo: tener una SPA navegable.

Incluye:

- `index.html` base
- layout general
- router funcional
- vistas placeholder

✔ Lista cuando:

- la URL cambia
- la vista se re-renderiza
- no hay recarga de página

---

### 🟦 Etapa 2 — Estado Global

Objetivo: centralizar la información.

Incluye:

- store único
- estado inicial
- funciones de lectura/escritura

✔ Lista cuando:

- la UI depende del estado
- no hay lógica duplicada en vistas

---

### 🟦 Etapa 3 — Especialidades y Especialistas

Objetivo: navegación por dominio funcional.

Incluye:

- especialidades médicas
- especialistas por área
- filtros dinámicos

✔ Lista cuando:

- los filtros funcionan sin reload
- la navegación refleja el estado

---

### 🟦 Etapa 4 — Turnos y Formularios

Objetivo: interacción avanzada.

Incluye:

- solicitud de turno
- validaciones básicas
- estados de turno

✔ Lista cuando:

- el formulario impacta el estado
- la UI refleja los cambios

---

### 🟦 Etapa 5 — Dashboards por Rol

Objetivo: comportamiento contextual.

Incluye:

- panel del paciente
- agenda del especialista
- acciones según rol

✔ Lista cuando:

- cambiar rol cambia la app
- las acciones son coherentes

---

## 🎨 Lineamientos UI / UX

- priorizar claridad y legibilidad
- layouts simples (cards, grillas)
- consistencia visual
- sin librerías externas

La estética acompaña, no lidera.

---

## ⚠️ Restricciones

❌ No frameworks (React, Vue, Angular)

❌ No backend

❌ No autenticación real

❌ No dependencias externas

Debe ejecutarse con:

- Live Server
- GitHub Pages

---

## ✅ Criterios de Éxito

El proyecto se considera completo cuando:

- funciona como SPA real
- el estado gobierna la UI
- las rutas son navegables
- la arquitectura es clara
- el código se entiende por lectura

---

## 🧠 Principio Rector

Este proyecto no busca “hacer una app”,
busca formar criterio profesional en frontend moderno.

La prioridad es:

- orden
- claridad
- escalabilidad
- decisión técnica consciente

---



