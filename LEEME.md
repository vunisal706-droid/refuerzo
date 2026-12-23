# Gestor de Refuerzo · puesta en marcha

Usa el **mismo proyecto de Firebase que el Gestor PT y AL** (`gestorpt-7946b`), en una rama
propia: `refuerzo/`. Los datos de PT no se tocan.

## 1 · Crear el repositorio y subir los archivos
1. En GitHub crea un repositorio nuevo llamado **`refuerzo`** (público).
2. Sube **todo el contenido de esta carpeta** (también la carpeta oculta `.github`, `lib/` e `img/`).
3. Settings → Pages → Branch `main` → Save.
4. La app quedará en: `https://vunisal706-droid.github.io/refuerzo/`

No hay que tocar nada en «Dominios autorizados» de Firebase: ya está `vunisal706-droid.github.io`.

## 2 · Dar de alta a las tres maestras
Consola de Firebase → proyecto **gestorpt** → Authentication → Users → **Add user**,
igual que con el Gestor PT.


Los usuarios y las contraseñas no se escriben aquí, porque este repositorio es público. Están en Firebase → Authentication → Users.


## 3 · Añadir las reglas de Refuerzo
Realtime Database → Reglas. **No borres lo que hay**: añade el bloque `"refuerzo"` dentro de
`"rules"`, junto a `"gestorpe"`, `"gestorpe_encarna"`, etc. (cuidado con las comas).

Los `CORREO_…` son de muestra: las reglas de verdad están en Firebase.

```json
"refuerzo": {
  "maria":    { ".read": "auth != null && auth.token.email == 'CORREO_MARIA'",    ".write": "auth != null && auth.token.email == 'CORREO_MARIA'" },
  "miriam":   { ".read": "auth != null && (auth.token.email == 'CORREO_MIRIAM' || auth.token.email == 'CORREO_MARIA')", ".write": "auth != null && (auth.token.email == 'CORREO_MIRIAM' || auth.token.email == 'CORREO_MARIA')" },
  "cristina": { ".read": "auth != null && (auth.token.email == 'CORREO_CRISTINA' || auth.token.email == 'CORREO_MARIA')", ".write": "auth != null && (auth.token.email == 'CORREO_CRISTINA' || auth.token.email == 'CORREO_MARIA')" },
  "estela":   { ".read": "auth != null && (auth.token.email == 'CORREO_ESTELA' || auth.token.email == 'CORREO_MARIA')", ".write": "auth != null && (auth.token.email == 'CORREO_ESTELA' || auth.token.email == 'CORREO_MARIA')" },
  "banco": {
    ".read":  "auth != null && (auth.token.email == 'CORREO_MARIA' || auth.token.email == 'CORREO_MIRIAM' || auth.token.email == 'CORREO_CRISTINA' || auth.token.email == 'CORREO_ESTELA')",
    ".write": "auth != null && (auth.token.email == 'CORREO_MARIA' || auth.token.email == 'CORREO_MIRIAM' || auth.token.email == 'CORREO_CRISTINA' || auth.token.email == 'CORREO_ESTELA')"
  }
}
```

Cada maestra solo ve su alumnado, salvo María, que puede abrir los datos de todas (selector «📂 Datos de…» arriba) para subir los programas de todos los cursos. El **banco** de criterios y saberes es común a las tres.

## Qué guarda la app
- Alumnado **solo por siglas**. Del programa de Séneca se lee el nombre únicamente para calcular las siglas; no se guarda ni la fecha de nacimiento.
- `refuerzo/<maestra>/cursos/<2026-27>/` → alumnos, quincenas, observaciones de evaluación.
- Seguimiento diario: `alumnos/<id>/seg/<fecha>/<LCL|MAT>` = { s: saber, o: objetivo, a: actividad, n: C/EP/NI, t: lo que escribe la maestra, rep: repetir }. No necesita reglas nuevas.
- Sesiones en grupo (`grupo.js`, desde el 2.º trimestre de 2026-27): mismo curso y área, mismo objetivo. Los cambios de la maestra van en `config/grupo/<curso>/<fecha>/<área>`. No necesita reglas nuevas.
- Qué trabajar cada día sale de `objetivos.js` (objetivos y actividades por ciclo, de menos a más).
- `refuerzo/banco/` → criterios y saberes aprendidos de los programas de Séneca.
