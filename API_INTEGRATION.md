# API Integration Guide - Frontend ISO 27001/27002

## 🔗 Integración con Backend

El frontend se conecta con el backend de Spring Boot a través de una API REST.

---

## 📡 Configuración Base

### URL Base del API
```javascript
// src/services/api.js
const API_BASE_URL = 'http://localhost:8080';
```

### Headers por Defecto
Todas las solicitudes incluyen:
```javascript
{
  'Content-Type': 'application/json',
  'Authorization': 'Bearer {token}' // Solo si está autenticado
}
```

---

## 🔐 Endpoints Disponibles

### 1. REGISTRO DE USUARIO

**POST** `/auth/register`

#### Request
```json
{
  "username": "juan_perez",
  "password": "MiPassword123",
  "role": "ROLE_USER"
}
```

#### Response (201 Created)
```json
{
  "id": 1,
  "username": "juan_perez",
  "role": "ROLE_USER"
}
```

#### Errores
- `400 Bad Request`: Datos inválidos (contraseña débil, etc.)
- `409 Conflict`: Usuario ya existe

---

### 2. INICIO DE SESIÓN

**POST** `/auth/login`

#### Request
```json
{
  "username": "juan_perez",
  "password": "MiPassword123"
}
```

#### Response (200 OK)
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "juan_perez",
    "role": "ROLE_USER"
  }
}
```

#### Errores
- `401 Unauthorized`: Credenciales incorrectas
- `400 Bad Request`: Datos inválidos

---

### 3. LISTAR USUARIOS

**GET** `/users`

#### Headers Requeridos
```
Authorization: Bearer {token}
Content-Type: application/json
```

#### Response (200 OK)
```json
[
  {
    "id": 1,
    "username": "juan_perez",
    "role": "ROLE_USER"
  },
  {
    "id": 2,
    "username": "maria_garcia",
    "role": "ROLE_ADMIN"
  }
]
```

#### Errores
- `401 Unauthorized`: Token no válido o expirado
- `403 Forbidden`: Sin permisos

---

### 4. ELIMINAR USUARIO

**DELETE** `/users/{id}`

#### Headers Requeridos
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Restricción:** Solo `ROLE_ADMIN` puede eliminar usuarios

#### Response (200 OK)
```json
{
  "message": "User deleted successfully"
}
```

#### Errores
- `401 Unauthorized`: Token no válido
- `403 Forbidden`: No es admin
- `404 Not Found`: Usuario no encontrado

---

## 🔑 Autenticación con JWT

### Flujo de Token

1. **Login:** Usuario envia credenciales
2. **Backend:** Valida y retorna JWT
3. **Frontend:** Almacena token en `localStorage`
4. **Requests:** Incluye token en header `Authorization: Bearer {token}`
5. **Validación:** Backend verifica token en cada solicitud

### Estructura del Token JWT

```
Header.Payload.Signature

Payload contiene:
{
  "sub": "juan_perez",
  "iat": 1704067200,
  "exp": 1704070800
}
```

### Expiración
- **Duración:** 1 hora (3600000 ms)
- **Al expirar:** Usuario debe volver a iniciar sesión

---

## 💾 Almacenamiento Local

El frontend almacena en `localStorage`:

```javascript
// Token JWT
localStorage.setItem('token', 'eyJhbGciOi...');

// Información del usuario
localStorage.setItem('user', JSON.stringify({
  id: 1,
  username: 'juan_perez',
  role: 'ROLE_USER'
}));

// Lecturas
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user'));

// Limpieza al logout
localStorage.removeItem('token');
localStorage.removeItem('user');
```

---

## 🔄 Manejo de Errores

### Casos Comunes

#### Error 401 - No Autenticado
```javascript
// Acción: Redirigir a login
logout();
navigate('/');
```

#### Error 403 - Sin Permisos
```javascript
// Acción: Mostrar mensaje de error
"No tienes permisos para realizar esta acción"
```

#### Error 500 - Error del Servidor
```javascript
// Acción: Mostrar error y reintentar
"Error del servidor. Intenta nuevamente."
```

---

## 📝 Ejemplos de Código

### Registrar Nueva Cuenta

```javascript
// src/services/api.js
export const authService = {
  register: (username, password) => {
    return apiPost('/auth/register', { 
      username, 
      password, 
      role: 'ROLE_USER' 
    });
  },
};

// Uso en componente
try {
  const response = await authService.register('juan_perez', 'MiPassword123');
  console.log('Cuenta creada:', response);
} catch (error) {
  console.error('Error:', error.message);
}
```

### Iniciar Sesión

```javascript
// src/services/api.js
export const authService = {
  login: (username, password) => {
    return apiPost('/auth/login', { username, password });
  },
};

// Uso en componente
try {
  const response = await authService.login('juan_perez', 'MiPassword123');
  
  // Guardar datos en contexto y localStorage
  login(response.user, response.token);
  
  // Redirigir al dashboard
  navigate('/dashboard');
} catch (error) {
  console.error('Error:', error.message);
}
```

### Listar Usuarios (Con Token)

```javascript
// src/services/api.js
export const userService = {
  listUsers: () => apiGet('/users'),
};

// Uso en componente
useEffect(() => {
  (async () => {
    try {
      const users = await userService.listUsers();
      console.log('Usuarios:', users);
    } catch (error) {
      console.error('Error:', error.message);
    }
  })();
}, []);
```

### Eliminar Usuario (Solo Admin)

```javascript
// src/services/api.js
export const userService = {
  deleteUser: (id) => apiDelete(`/users/${id}`),
};

// Uso en componente (solo disponible para admin)
try {
  await userService.deleteUser(5);
  console.log('Usuario eliminado');
  // Recargar lista
  loadUsers();
} catch (error) {
  console.error('Error:', error.message);
}
```

---

## 🛡️ Seguridad

### Headers de Seguridad
El backend debe enviar:
```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

### Validación de Contraseña

El backend valida:
- ✓ Mínimo 8 caracteres
- ✓ Al menos 1 mayúscula
- ✓ Al menos 1 número

### Protección de Token
- Almacenado de forma segura
- Incluido en cada solicitud autenticada
- Verificado en el backend

---

## 🔗 CORS Configuration

### En Frontend (vite.config.js)
```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, '')
    }
  }
}
```

### En Backend (SecurityConfig.java)
```java
@Configuration
public class SecurityConfig {
  @Bean
  public SecurityFilterChain filterChain(HttpSecurity http) {
    http.cors().and()...
  }
}
```

---

## 📊 Casos de Uso

### Registrarse
1. Usuario completa formulario
2. Frontend valida en cliente
3. Frontend envía POST a `/auth/register`
4. Backend valida y crea usuario
5. Frontend redirige a login

### Iniciar Sesión
1. Usuario completa login
2. Frontend envía POST a `/auth/login`
3. Backend verifica credenciales
4. Backend retorna JWT y datos de usuario
5. Frontend guarda token y redirige

### Listar Usuarios
1. Usuario accede a dashboard
2. Frontend envía GET a `/users` con token
3. Backend verifica token
4. Backend retorna lista de usuarios
5. Frontend muestra usuarios

### Eliminar Usuario (Admin)
1. Admin selecciona usuario a eliminar
2. Frontend envía DELETE a `/users/{id}` con token
3. Backend verifica token y rol
4. Backend valida que sea admin
5. Backend elimina usuario y retorna confirmación
6. Frontend refresca la lista

---

## ⚙️ Configuración Recomendada

### Desarrollo
```javascript
const API_BASE_URL = 'http://localhost:8080';
const TOKEN_EXPIRY = 3600000; // 1 hora
```

### Producción
```javascript
const API_BASE_URL = 'https://tu-dominio.com/api';
const TOKEN_EXPIRY = 1800000; // 30 minutos
// Usar httpOnly cookies en lugar de localStorage
```

---

## 🔍 Debugging

### Ver Solicitudes en DevTools

1. Abre DevTools (F12)
2. Ve a pestaña "Network"
3. Realiza una acción en la app
4. Haz clic en la solicitud
5. Ve "Headers" para ver token
6. Ve "Response" para ver respuesta

### Console Logging

```javascript
// En api.js
if (process.env.NODE_ENV === 'development') {
  console.log('Request:', endpoint, data);
  console.log('Response:', response);
}
```

---

## 📞 Resolución de Problemas

### "Cannot GET /users"
- Verificar que backend está corriendo
- Verificar puerto 8080
- Verificar ruta exacta `/users`

### "401 Unauthorized"
- Token expirado: Volver a iniciar sesión
- Token inválido: Limpiar localStorage y refrescar
- Token no incluido: Verificar localStorage

### "403 Forbidden"
- No tienes permiso
- Necesitas rol de admin
- Verificar rol en localStorage

### "500 Internal Server Error"
- Error en el backend
- Revisar logs del backend
- Contactar administrador

---

## 📚 Recursos

- [Backend Documentation](../ISO-27001-27002/README.md)
- [JWT.io](https://jwt.io)
- [REST API Best Practices](https://restfulapi.net)
- [CORS Documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

**Última actualización:** 2024  
**Versión:** 1.0.0
