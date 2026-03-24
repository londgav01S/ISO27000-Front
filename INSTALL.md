# 📖 Guía de Instalación y Uso - Frontend ISO 27001/27002

## ✅ Requisitos Previos

- **Node.js** 16+ y **npm** 8+ instalados
- **Backend** ejecutándose en `http://localhost:8080`

Verifica las versiones:
```bash
node --version
npm --version
```

---

## 🚀 Instalación Paso a Paso

### 1. Navega a la carpeta del frontend

```bash
cd ISO-27001-FRONT
```

### 2. Instala las dependencias

```bash
npm install
```

Esto descargará e instalará:
- React 18.2.0
- Vite 4.3.9
- Y sus dependencias

---

## 💻 Desarrollo Local

### Inicia el servidor de desarrollo

```bash
npm run dev
```

Output esperado:
```
VITE v4.3.9  ready in 345 ms

➜  Local:   http://localhost:3000/
```

### Accede a la aplicación

Abre tu navegador en: **http://localhost:3000**

---

## 🧪 Usuarios de Prueba

### Admin User
- **Usuario:** `admin`
- **Contraseña:** `Admin123`

### Regular User
- **Usuario:** `student1`
- **Contraseña:** `Student123`

> **Nota:** Estos usuarios se crean automáticamente al iniciar el backend

---

## 🔑 Flujo de Uso

### 1️⃣ Registro de Nueva Cuenta

1. En la página de inicio, haz clic en **"Regístrate aquí"**
2. Completa el formulario:
   - **Usuario:** Nombre único (ej: `juan_perez`)
   - **Contraseña:** Mínimo 8 caracteres, una mayúscula, un número (ej: `MiPassword123`)
   - **Confirmar Contraseña:** Debe coincidir
3. Completa el **CAPTCHA** (pregunta matemática)
4. Haz clic en **"Crear Cuenta"**
5. Se te redirigirá a login

### 2️⃣ Inicio de Sesión

1. Ingresa tus credenciales:
   - **Usuario:** Tu usuario registrado
   - **Contraseña:** Tu contraseña
2. Completa el **CAPTCHA**
3. Haz clic en **"Iniciar Sesión"**
4. Serás redirigido al **Dashboard**

### 3️⃣ Panel de Usuario Normal

En el dashboard verás:
- **Bienvenida personalizada**
- **Información de tu perfil**
- **Controles de seguridad implementados**

### 4️⃣ Panel de Administrador (Solo Admin)

Acceso a tres pestañas:

#### 📊 Dashboard
- Estadísticas generales
- Total de usuarios
- Eventos registrados
- Resumen de controles

#### 👥 Gestión de Usuarios
- Lista completa de usuarios
- Roles asignados
- Botón para eliminar usuarios
- Confirmación antes de eliminar

#### 📋 Registros de Auditoría (Logs)
- Histórico de eventos del sistema
- Información de:
  - Acción realizada
  - Usuario responsable
  - Detalles de la acción
  - Timestamp exacto
  - Estado (éxito/fallo)

---

## 🔐 Controles de Seguridad Demostrables

### ✓ Control de Acceso (ISO 27002 - 5.15)
```
Intenta acceder directamente a /dashboard sin login
→ Te redirigirá a la página de login
```

### ✓ Validación de Contraseña (ISO 27002 - 5.17)
```
Intenta registrarte con:
- "123456" → Error (menos de 8 caracteres)
- "password123" → Error (sin mayúscula)
- "PASSWORD" → Error (sin número)
- "Password123" → ✓ Aceptado
```

### ✓ Derechos de Acceso (ISO 27002 - 5.18)
```
1. Inicia sesión como usuario normal
2. Intenta acceder a gestión de usuarios
   → No ves la pestaña (acceso denegado)
3. Inicia sesión como admin
   → Ves todas las opciones
```

### ✓ Registro de Eventos (ISO 27002 - 8.15)
```
1. Inicia sesión como admin
2. Ve a la pestaña "Registros de Auditoría"
3. Observa el historial de eventos:
   - Logins exitosos
   - Fallos de autenticación
   - Creación de usuarios
   - Eliminación de usuarios
```

### ✓ Protección CAPTCHA
```
1. En cualquier intento de login deficiente
2. Debes resolver una operación matemática
3. Si fallas, se genera una nueva pregunta
```

---

## 📦 Construcción para Producción

### Compila los archivos

```bash
npm run build
```

Output:
```
dist/
├── index.html
├── assets/
│   ├── main.[hash].js
│   └── style.[hash].css
```

### Despliega la carpeta `dist/`

- En un servidor web (Nginx, Apache, etc.)
- En un servicio en la nube (Vercel, Netlify, etc.)
- En un contenedor Docker

---

## 🛠️ Solución de Problemas

### ❌ Error: "Cannot reach localhost:8080"

**Solución:**
```bash
# Asegúrate de que el backend está corriendo
cd ../ISO-27001-27002
mvn spring-boot:run

# El backend debe estar en http://localhost:8080
```

### ❌ Error: "npm: command not found"

**Solución:**
- Instala Node.js desde https://nodejs.org/
- Reinicia la terminal

### ❌ La página no se actualiza

**Solución:**
```bash
# Limpia cacé del navegador
# O abre en modo incógnito
# O ejecuta con flag de no caché
npm run dev -- --force
```

### ❌ CAPTCHA siempre falla

**Solución:**
- Verifica que JavaScript esté habilitado
- Intenta en otro navegador
- Recarga la página (F5)

### ❌ Token expirado pero seguía conectado

**Solución:**
- El JWT actual dura 1 hora (3600000 ms)
- Al expirar, necesitarás volver a iniciar sesión
- En producción, implementar refresh tokens

---

## 📊 Funcionalidades por Rol

| Funcionalidad | Usuario Normal | Admin |
|---------------|:---------------:|:-----:|
| Login | ✓ | ✓ |
| Registro | ✓ | ✓ |
| Ver Perfil | ✓ | ✓ |
| Listar Usuarios | ✓ | ✓ |
| Crear Usuario | ✗ | ✓ |
| Eliminar Usuario | ✗ | ✓ |
| Ver Logs | ✗ | ✓ |
| Panel Admin | ✗ | ✓ |

---

## 🔍 Debugging

### Abre DevTools

```
Windows/Linux: F12 o Ctrl+Shift+I
Mac: Cmd+Option+I
```

### Pestaña Console
- Busca errores en rojo
- Verifica mensajes de log

### Pestaña Network
- Mira las solicitudes al backend
- Verifica status codes (200, 401, 403, 500)
- Inspecciona headers y payloads

### Pestaña Application
- Verifica que el token se guarde en localStorage
- Busca la clave `token`

---

## 📚 Recursos Útiles

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [ISO 27002 Overview](https://www.iso.org/standard/75652.html)
- [JWT Authentication](https://jwt.io)

---

## ❓ Preguntas Frecuentes

### ¿Puedo cambiar el puerto?
Sí, en `vite.config.js`:
```javascript
server: {
  port: 5000  // Cambia a 5000
}
```

### ¿Cómo cambio la URL del backend?
En `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://tu-servidor:puerto';
```

### ¿Es seguro guardar el token en localStorage?
En desarrollo: Sí, está bien.
En producción: Considerar httpOnly cookies.

### ¿Cómo integro un CAPTCHA real?
Instala: `npm install react-google-recaptcha`
Reemplaza el componente `SimpleCaptcha` con Google reCAPTCHA v3

---

## 📞 Soporte

Para más ayuda:
1. Revisa la carpeta `/src` para entender la estructura
2. Lee los comentarios en el código
3. Consulta el README.md principal
4. Verifica los logs del backend

---

**¡Gracias por usar el Sistema de Gestión Académica ISO 27001/27002!** 🎓  
**Versión:** 1.0.0
