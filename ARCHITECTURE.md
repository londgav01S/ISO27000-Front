# 🏗️ Arquitectura de la Aplicación

## Diagrama General

```
┌─────────────────────────────────────────────────────────────────┐
│                    NAVEGADOR DEL USUARIO                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │               FRONTEND REACT (Puerto 3000)              │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │           COMPONENTES UI                        │   │  │
│  │  │ ┌──────────────┐  ┌──────────────┐ ┌────────┐ │   │  │
│  │  │ │    Login     │  │   Register   │ │Captcha │ │   │  │
│  │  │ └──────────────┘  └──────────────┘ └────────┘ │   │  │
│  │  │ ┌──────────────────────────────────────────┐   │   │  │
│  │  │ │    Dashboard (Usuario/Admin)            │   │   │  │
│  │  │ └──────────────────────────────────────────┘   │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │           CONTEXTO Y ESTADO                     │   │  │
│  │  │ ┌──────────────────────────────────────────┐   │   │  │
│  │  │ │    AuthContext (Gestión de sesión)      │   │   │  │
│  │  │ │ - user (datos del usuario)               │   │   │  │
│  │  │ │ - token (JWT)                            │   │   │  │
│  │  │ │ - isAuthenticated                        │   │   │  │
│  │  │ │ - isAdmin                                │   │   │  │
│  │  │ └──────────────────────────────────────────┘   │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │           SERVICIOS API                         │   │  │
│  │  │ ┌──────────────────────────────────────────┐   │   │  │
│  │  │ │ authService:                             │   │   │  │
│  │  │ │ - register()                             │   │   │  │
│  │  │ │ - login()                                │   │   │  │
│  │  │ │ - logout()                               │   │   │  │
│  │  │ │                                          │   │   │  │
│  │  │ │ userService:                             │   │   │  │
│  │  │ │ - listUsers()                            │   │   │  │
│  │  │ │ - deleteUser()                           │   │   │  │
│  │  │ └──────────────────────────────────────────┘   │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │         GESTIÓN DE ALMACENAMIENTO              │   │  │
│  │  │ ┌──────────────────────────────────────────┐   │   │  │
│  │  │ │          localStorage                    │   │   │  │
│  │  │ │ - token (JWT)                            │   │   │  │
│  │  │ │ - user (datos de usuario)                │   │   │  │
│  │  │ └──────────────────────────────────────────┘   │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           ▲                                     │
│                    SOLICITUDES HTTP                            │
│                    Headers con JWT                             │
│                           │                                     │
│                           ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  CONECTOR API (Proxy Vite)                              │  │
│  │  Puerto 3000 → 8080                                     │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           │                                     │
└───────────────────────────┼─────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│              BACKEND SPRING BOOT (Puerto 8080)                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              CONTROLADORES (API REST)                   │  │
│  │ ┌─────────────────┐  ┌─────────────────────────────┐   │  │
│  │ │ AuthController  │  │   UserController            │   │  │
│  │ │ POST /auth/     │  │   GET /users                │   │  │
│  │ │   register      │  │   DELETE /users/{id}        │   │  │
│  │ │ POST /auth/     │  │                             │   │  │
│  │ │   login         │  │                             │   │  │
│  │ └─────────────────┘  └─────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           ▲                                     │
│                           │                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │         CAPAS DE SEGURIDAD                              │  │
│  │ ┌─────────────────────────────────────────────────────┐ │  │
│  │ │ SecurityConfig: Configuración de seguridad         │ │  │
│  │ │ - Filtros JWT                                      │ │  │
│  │ │ - Autenticación                                    │ │  │
│  │ │ - Autorización por roles                           │ │  │
│  │ └─────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           ▲                                     │
│                           │                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              SERVICIOS DE NEGOCIO                       │  │
│  │ ┌──────────────────┐  ┌──────────────────────────────┐  │  │
│  │ │  AuthService     │  │   UserService               │  │  │
│  │ │ - register()     │  │   - findAll()               │  │  │
│  │ │ - login()        │  │   - deleteById()            │  │  │
│  │ │ - validar pass   │  │   - validatePassword()      │  │  │
│  │ └──────────────────┘  └──────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           ▲                                     │
│                           │                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │            CAPAS DE DATOS                              │  │
│  │ ┌────────────────────────────────────────────────────┐  │  │
│  │ │ Repositorios (JPA)                                │  │  │
│  │ │ - UserRepository                                  │  │  │
│  │ │   - findByUsername()                              │  │  │
│  │ │   - save()                                        │  │  │
│  │ │   - delete()                                      │  │  │
│  │ └────────────────────────────────────────────────────┘  │  │
│  │                        ▲                                 │  │
│  │                        │                                 │  │
│  │ ┌────────────────────────────────────────────────────┐  │  │
│  │ │ Modelos (Entidades JPA)                           │  │  │
│  │ │ - User (username, password, role)                 │  │  │
│  │ │ - Role (ROLE_ADMIN, ROLE_USER)                    │  │  │
│  │ │ - DTOs (LoginRequest, RegisterRequest, etc.)      │  │  │
│  │ └────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           ▲                                     │
│                           │                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              BASE DE DATOS (H2)                         │  │
│  │ ┌────────────────────────────────────────────────────┐  │  │
│  │ │ Tabla: users                                      │  │  │
│  │ │ - id (Long)                                       │  │  │
│  │ │ - username (String, unique)                       │  │  │
│  │ │ - password (String, hasheada)                     │  │  │
│  │ │ - role (Role enum)                                │  │  │
│  │ └────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flujos de Datos

### Flujo 1: Registro de Usuario

```
Usuario                Frontend                Backend
   │                     │                        │
   │─────Register───────>│                        │
   │   (form data)       │                        │
   │                     │─────POST /auth/───────>│
   │                     │  register              │
   │                     │  {user, pass}          │
   │                     │                        │
   │                     │         Valida contraseña
   │                     │         Hash de contraseña
   │                     │         Crea usuario
   │                     │         Guarda en BD
   │                     │<────UserResponse───────│
   │<────Success────────│  {id, user, role}     │
   │                    │
   │  [Usuario creado exitosamente]
```

### Flujo 2: Inicio de Sesión

```
Usuario                Frontend                Backend
   │                     │                        │
   │─────Login───────────>│                        │
   │   (user, pass)      │                        │
   │                     │─────POST /auth/───────>│
   │                     │   login                │
   │                     │  {user, pass}          │
   │                     │                        │
   │                     │      Busca usuario
   │                     │      Verifica password
   │                     │      Genera JWT
   │                     │<────AuthResponse──────│
   │<────Success────────│  {token, user}         │
   │                    │
   │  [Guardado token en localStorage]
```

### Flujo 3: Solicitud Autenticada

```
Usuario                Frontend                Backend
   │                     │                        │
   │─Request data────────>│                        │
   │  (e.g., GET users)  │                        │
   │                     │─GET /users───────────>│
   │                     │  Header: Bearer JWT   │
   │                     │                        │
   │                     │    Verifica JWT
   │                     │    Valida rol
   │                     │    Consulta BD
   │                     │<────Usuarios─────────│
   │<────Respuesta──────│  [{id, name, role}]   │
   │                    │
   │  [Datos mostrados]
```

---

## 📦 Componentes Principales

### 1. **AuthContext.jsx**
- Gestiona autenticación global
- Maneja login/logout
- Proporciona hooks useAuth()

### 2. **Router.js**
- Sistema de enrutamiento simple
- Rutas protegidas
- Navegación sin recargar página

### 3. **Login.jsx**
- Formulario de login
- Validación en cliente
- Integración con CAPTCHA

### 4. **Register.jsx**
- Formulario de registro
- Validación de contraseña
- Indicador de fortaleza

### 5. **SimpleCaptcha.jsx**
- CAPTCHA matemático
- Regeneración en fallos
- Protección contra bots

### 6. **Dashboard.jsx**
- Panel de usuario normal
- Panel de admin con 3 pestañas
- Gestión de usuarios (admin)
- Visualización de logs (admin)

### 7. **api.js**
- Servicios HTTP
- Manejo de tokens
- Métodos GET, POST, DELETE

---

## 🔐 Flujo de Seguridad

```
┌──────────────────┐
│   Solicitud      │
└────────┬─────────┘
         │
         ▼
    ┌─────────────────────┐
    │ ¿Token presente?    │
    └────┬───────┬────────┘
    No   │       │   Sí
        ▼       ▼
    ├──────┐  ┌──────────────────┐
    │Error │  │ ¿Token válido?   │
    │401   │  └────┬────────┬────┘
    └──────┘  No   │        │  Sí
               ▼    ▼        ▼
            ├────┐  ├────────────────────┐
            │Err │  │ ¿Rol correcto?     │
            │403 │  └────┬────────┬──────┘
            └────┘  No   │        │  Sí
                   ▼      ▼        ▼
                ├─────┐  ✓ Acceso
                │Error│  Aprobado
                │403  │
                └─────┘
```

---

## 💾 Almacenamiento Local

```
localStorage
├── token: "eyJhbGciOiJIUzI1..."
└── user: "{
    "id": 1,
    "username": "admin",
    "role": "ROLE_ADMIN"
  }"
```

---

## 🔌 Endpoints API

```
AUTENTICACIÓN:
├── POST   /auth/register      → Crear cuenta
├── POST   /auth/login         → Iniciar sesión

USUARIOS:
├── GET    /users              → Listar usuarios
└── DELETE /users/{id}         → Eliminar usuario (solo admin)
```

---

## 🎯 Capas de Abstracción

```
┌─────────────────────┐
│   UI (Componentes)  │
├─────────────────────┤
│  State Management   │
│  (Context)          │
├─────────────────────┤
│  Servicios API      │
│  (api.js)           │
├─────────────────────┤
│  HTTP Client        │
│  (fetch)            │
├─────────────────────┤
│  Red                │
│  (localhost:8080)   │
└─────────────────────┘
```

---

## 🚀 Flujo de Usuario Completo

```
1. Usuario abre la app
   │
   ├─> ¿Hay token en localStorage?
   │   ├─ Sí → Va a /dashboard
   │   └─ No → Muestra Login/Register
   │
2. Usuario hace login/registro
   │
   ├─> Frontend valida datos
   │
   ├─> Envía a Backend (POST)
   │
   ├─> Backend valida y genera JWT
   │
   ├─> Frontend guarda token y usuario
   │
   ├─> Redirige a /dashboard
   │
3. En Dashboard
   │
   ├─> React renderiza componentes
   │
   ├─> Si es admin, muestra 3 pestañas
   │
   ├─> Si es usuario normal, muestra perfil
   │
4. Usuario realiza acciones
   │
   ├─> Frontend incluye JWT en header
   │
   ├─> Backend verifica token y rol
   │
   ├─> Backend ejecuta acción
   │
   ├─> Frontend actualiza UI
   │
5. Usuario cierra sesión
   │
   ├─> Frontend limpia localStorage
   │
   ├─> Redirige a login
   │
   └─> Cierta de sesión completada
```

---

## 📊 Estados de la UI

```
┌────────────────────────┐
│   LOGIN NOT VERIFIED   │
│  - Mostrar formulario  │
│  - Botón deshabilitado │
└───────────────┬────────┘
                │
                ▼
        ┌──────────────┐
        │ CAPTCHA OK   │
        └───────┬──────┘
                │
                ▼
        ┌──────────────┐
        │ FORM SUBMIT  │
        └───────┬──────┘
                │
                ▼
        ┌──────────────────┐
        │  LOADING STATE   │
        │ - Botón loading  │
        │ - Campos disabled│
        └───────┬──────────┘
                │
        ┌───────┴──────────┐
        │                  │
        ▼                  ▼
    Success            Error
    │                  │
    ├─> Guarda token  └─> Muestra error
    └─> Redirige         └─> Reset CAPTCHA
```

---

**Arquitectura:** Componenta  
**Patrón:** Context API + Servicios  
**Estado:** LocalStorage + React Context  
**Comunicación:** REST API con JWT  

Versión: 1.0.0
