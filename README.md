# Plataforma de Turnos Medicos - Etapa 2

SPA Vanilla (HTML, CSS, JavaScript) enfocada en arquitectura modular, estado global y navegacion por rutas.

## Objetivo

Construir una aplicacion del lado del cliente donde la UI responde al estado global y a la navegacion SPA, sin frameworks ni backend.

## Alcance del MVP

- SPA real con rutas por hash y render dinamico.
- Estado global unico con datos mockeados.
- Navegacion por especialidades y perfiles de especialistas.
- Solicitud de turnos con validaciones basicas.
- Estados de turnos: pendiente, confirmado, cancelado.
- Paneles contextuales por rol (paciente, especialista, administrador).
- Persistencia en localStorage.

## Roles simulados

- Paciente: solicita turnos y cancela.
- Especialista: confirma o cancela turnos.
- Administrador: vista global y seguimiento.

El rol activo se selecciona desde la UI y no hay autenticacion real.

## Rutas principales (SPA)

- #/home
- #/specialties
- #/specialists/:id
- #/appointments/new
- #/dashboard
- #/agenda

## Arquitectura

- HTML: estructura y layout base.
- CSS: estilos y layout responsive.
- JavaScript: router, store, vistas, servicios y logica de negocio.

Separacion por capas y modulos, sin dependencias externas.

## Estructura del proyecto

- index.html
- css/styles.css
- js/app.js
- js/router.js
- js/routes.js
- js/store.js
- js/views/
- js/services/
- data/

## Estado global (store)

El estado central incluye:

- role (paciente, especialista, admin)
- specialties, specialists, appointments
- ui (loading, filtros, estados de formularios)

Las vistas consumen el store y se re-renderizan sin recargar la pagina.

## Datos y persistencia

- data/*.json contiene datos mock iniciales.
- Al iniciar, los datos se cargan y se persisten en localStorage.
- Los cambios de turnos se guardan en localStorage para mantener el estado.

## Etapas completadas

- Etapa 1: Shell SPA con rutas y vistas base.
- Etapa 2: Store global y estado inicial.
- Etapa 3: Especialidades/especialistas con filtros y URL como estado.
- Etapa 4: Turnos con formulario, validaciones y estados.
- Etapa 5: Dashboards y agenda por rol.

## Como ejecutar

1. Abrir el proyecto con Live Server.
2. Navegar a las rutas con hash para verificar la SPA.

## Despliegue estatico (GitHub Pages)

1. Crear un repositorio en GitHub.
2. Subir este proyecto (rama main/master).
3. En Settings > Pages, seleccionar la rama y carpeta raiz.
4. Abrir la URL publicada por GitHub Pages.

## Notas de desarrollo

- No hay backend ni autenticacion real.
- El router usa hash routing con query para mantener el estado de filtros.
- La arquitectura prioriza claridad y escalabilidad por sobre productividad.
