# Guía rápida de cierre en Git — Semana 1

Ejecutar desde la raíz del repositorio.

## 1. Revisar el alcance

- Confirmar que los acuerdos de entrevistas y los RF pendientes se actualizaron en `docs/semana-1/01-levantamiento-y-requerimientos.md`.
- Revisar con Backend los campos, enums, payloads y decisiones abiertas en `docs/semana-1/02-contrato-datos-v1.md`.
- Verificar que la documentación coincide con `mesa-ayuda-ia/frontend/src/types/models.js`, `mesa-ayuda-ia/frontend/src/services/mock/tickets.js` y los componentes de `/prototipo`.
- Confirmar que esta entrega solo incorpora documentación; no debe cambiar la interfaz ni la lógica aprobada del prototipo.
- Revisar que no se incluyan datos reales de entrevistas, secretos, credenciales ni información personal innecesaria.

## 2. Validar antes del commit

```powershell
git status --short
git diff --check
Set-Location mesa-ayuda-ia\frontend
npm run build
Set-Location ..\..
```

El build puede mostrar la advertencia conocida de tamaño del chunk JavaScript; verificar que termine correctamente. Revisar el diff y confirmar que solo se agregarán los documentos acordados y, si aplica, el enlace desde el README.

## 3. Preparar y cerrar

Desde la raíz, agregar rutas explícitas para no incluir otros cambios que ya existan en la rama:

```powershell
git add mesa-ayuda-ia\docs\semana-1
git add mesa-ayuda-ia\README.md
git diff --cached --check
git diff --cached --stat
git commit -m "docs(semana-1): documentar levantamiento y contrato inicial"
```

Si no se modificó `mesa-ayuda-ia/README.md`, omitir esa ruta del `git add`.

Después del commit:

```powershell
git status --short
git log -1 --oneline
```

Publicar la rama y abrir/actualizar el PR según el flujo del equipo. Integrar y eliminar la rama solo después de revisión y CI exitosos; no borrar una rama que aún contenga trabajo sin integrar.
