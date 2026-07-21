# Guía de despliegue en Vercel y evidencias del proyecto

## 1. Información del proyecto

Proyecto: Biblioteca Digital Juan QUimbiulco

- Estudiante: Juan QUimbiulco
- NRC: 30730
- Tecnologías: Node.js, Express, Jest, ESLint, Vercel, GitHub Actions

## 2. ¿Cómo conecté este proyecto a Vercel?

### Paso 1: Crear una cuenta en Vercel
1. Ingresa a https://vercel.com
2. Inicia sesión con tu cuenta de GitHub

### Paso 2: Importar el repositorio
1. En el dashboard de Vercel, presiona “Add New…”
2. Selecciona “Project”
3. Elige el repositorio del proyecto
4. Haz clic en “Import”

### Paso 3: Configurar el proyecto en Vercel
- Nombre del proyecto: `biblioteca-digital-juan-quimbiulco`
- Framework Preset: `Other`
- Root Directory: raíz del proyecto
- Build Command: no es necesario completar si usas el archivo `vercel.json`
- Output Directory: no se llena

### Paso 4: Verificar el archivo `vercel.json`
El proyecto ya debe contener un archivo `vercel.json` con una configuración similar a esta:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "index.js"
    }
  ]
}
```

Esto permite que Vercel entienda que el punto de entrada de la aplicación es `index.js`.

### Paso 5: Variables de entorno
Si el proyecto no usa variables de entorno, no es necesario agregarlas.

Si las usas, debes configurarlas en:
- Vercel > Project > Settings > Environment Variables

### Paso 6: Realizar el despliegue
1. Haz clic en “Deploy”
2. Espera a que termine la compilación
3. Vercel te entregará una URL pública, por ejemplo:
   `https://tu-proyecto.vercel.app`

## 3. Endpoints que deben quedar desplegados

Una vez publicado, debes verificar que funcionen estos endpoints:

### Endpoint `/`
Debe devolver un JSON con el perfil del estudiante:

```json
{
  "mensaje": "Biblioteca Digital ESPE",
  "estudiante": "Juan QUimbiulco",
  "nrc": "30730"
}
```

### Endpoint `/book/:code`
Ejemplo:

```text
/book/CAS101
```

Debe devolver un JSON con el código del libro y disponibilidad.

### Endpoint `/fine`
Ejemplo:

```text
/fine?daysLate=5
```

Debe devolver la multa calculada según la lógica del proyecto.

## 4. Comandos que se deben ejecutar

### Instalar dependencias
```bash
npm install
```

### Ejecutar lint
```bash
npm run lint
```

### Ejecutar pruebas
```bash
npm test
```

### Iniciar la aplicación localmente
```bash
npm start
```

### Probar la API localmente
```bash
curl http://localhost:3000/
curl http://localhost:3000/book/CAS101
curl http://localhost:3000/fine?daysLate=5
```

## 5. Comandos para subir el proyecto a GitHub

```bash
git add .
git commit -m "Proyecto listo para CI/CD"
git push origin main
```

Si trabajas con rama de desarrollo:

```bash
git checkout -b feature/library-juanito
git push origin feature/library-juanito
```

## 6. ¿Qué captura tomar para la evidencia?

### Evidencia 1
- Captura de la estructura completa del proyecto

### Evidencia 2
- Captura del archivo `package.json`
- Debe mostrar `scripts`, `dependencies` y `devDependencies`

### Evidencia 3
- Captura del archivo `book.js`

### Evidencia 4
- Captura del archivo `book.test.js`

### Evidencia 5
- Captura de la ejecución de:

```bash
npm run lint
```

Debe salir sin errores.

### Evidencia 6
- Captura de la ejecución de:

```bash
npm test
```

Debe mostrar que las pruebas se ejecutaron correctamente.

### Evidencia 7
- Captura del porcentaje de cobertura generado por Jest

### Evidencia 8
- Captura del archivo `.github/workflows/ci.yml`

### Evidencia 9
- Captura del Pull Request mostrando la ejecución del workflow

### Evidencia 10
- Captura del pipeline fallido
- Para esto se provoca intencionalmente una prueba fallida
- Luego se hace push y se muestra en GitHub Actions que:
  - el workflow falla
  - el despliegue no se ejecuta

### Evidencia 11
- Captura del arreglo de la prueba
- Nuevo push
- Mostrar que:
  - CI finaliza correctamente
  - CD se ejecuta automáticamente

### Evidencia 12
- Captura de la aplicación desplegada en Vercel mostrando:
  - `/`
  - `/book/...`
  - `/fine?daysLate=...`

## 7. Recomendación para provocar el fallo intencional

Para demostrar el fallo del pipeline, modifica temporalmente una prueba para que falle, por ejemplo:

- cambia el valor esperado en un `expect`
- guarda, hace commit y push
- revisa en GitHub Actions que el workflow falle

Después, corrige la prueba y vuelve a hacer push para comprobar que CI pasa y el deployment se ejecuta.

## 8. Resumen del flujo correcto

1. Subir el proyecto a GitHub
2. Crear un Pull Request
3. GitHub Actions ejecuta:
   - `npm ci`
   - `npm run lint`
   - `npm test`
4. Si todo pasa, Vercel despliega la aplicación automáticamente

## 9. Resultado esperado final

El proyecto debe quedar desplegado en Vercel y debe poder responder correctamente a:

- `/`
- `/book/CAS101`
- `/fine?daysLate=5`

## 10. Nota final

Esta guía sirve como referencia para documentar la conexión del proyecto a Vercel y las evidencias necesarias para la entrega del trabajo.
