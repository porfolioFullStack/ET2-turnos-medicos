# 🏥 Plataforma de Turnos Médicos (MVP — Etapa 2)

SPA Vanilla (HTML / CSS / JavaScript) orientada a interactividad, estado y flujos reales de usuario.

---

## 🎯 Visión del Producto

La Plataforma de Turnos Médicos es una aplicación frontend que permite gestionar turnos entre pacientes y especialistas, organizados por áreas médicas, simulando un sistema real de atención sin depender de frameworks ni backend.

El objetivo es **construir una aplicación del lado del cliente**, donde la UI responda completamente al estado y a las acciones del usuario.

---

## 🧭 Objetivo Pedagógico

Este proyecto integra todos los conceptos clave de la **Etapa 2 – Frontend Moderno**:

- SPA real sin recarga
- Manejo de estado centralizado
- Enrutado con URL como estado
- Formularios complejos con validaciones
- Render dinámico y reactivo
- Arquitectura frontend modular Vanilla

---

## 👥 Roles del Sistema (simulados)

### Paciente
- Navega especialidades médicas
- Visualiza especialistas disponibles
- Solicita turnos por fecha y horario
- Consulta y cancela sus turnos

### Especialista
- Visualiza su agenda diaria/semanal
- Confirma o cancela turnos solicitados
- Bloquea horarios no disponibles

### Administrador *(opcional en MVP)*
- Alta y baja de especialistas
- Asignación de especialidades
- Vista general del sistema

---

## 🧩 Funcionalidades Principales

### Navegación SPA
- Navegación sin recargar la página
- Uso de hash o History API
- URLs compartibles y navegables

---

### Especialidades Médicas
- Listado de áreas (clínica, pediatría, cardiología, etc.)
- Filtros dinámicos por especialidad
- Navegación desde especialidad a especialistas

---

### Especialistas
- Perfil con información básica
- Especialidades asociadas
- Horarios disponibles
- Agenda personal

---

### Solicitud de Turnos
- Selección de especialista
- Selección de fecha y horario
- Validación de disponibilidad
- Creación del turno en estado “pendiente”

---

### Gestión de Turnos
- Estados posibles: pendiente / confirmado / cancelado
- Actualización dinámica del estado
- Impacto directo en la agenda

---

### Estado Global
- Estado único del frontend que contenga:
  - Usuario activo y rol
  - Especialidades
  - Especialistas
  - Turnos
- Persistencia en LocalStorage

---

## 🗺️ Rutas Principales (SPA)

- `#/home` — presentación
- `#/specialties` — listado de áreas médicas
- `#/specialists/:id` — perfil del especialista
- `#/appointments/new` — solicitud de turno
- `#/dashboard` — panel según rol
- `#/agenda` — agenda del especialista

---

## 🧠 Patrones Aplicados

- SPA Vanilla
- URL como fuente de estado
- Arquitectura modular por responsabilidades
- Render basado en estado
- Separación clara entre vista, lógica y datos

---

## ⚠️ Alcance y Consideraciones

- No hay backend real
- No hay pagos ni datos sensibles
- No es un sistema clínico productivo
- Enfoque exclusivo en frontend

---

## ✅ Resultado Esperado

Capacidad de construir una **aplicación frontend completa**, organizada y escalable, comprendiendo:

- cómo fluye el estado,
- cómo se conectan vistas,
- cómo se modelan interacciones reales,
- y cómo se piensa una arquitectura frontend moderna sin frameworks.
