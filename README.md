# Frontend - Sistema de Gestión Académica (ISO 27001/27002)

## 📋 Descripción

Frontend React desarrollado para el **Sistema de Gestión Académica de la Universidad X**, implementando controles de seguridad basados en ISO 27001/27002.

## 🎯 Características Principales

### 🔐 Seguridad Implementada

1. **Control de Acceso (ISO 27002 - 5.15)**
   - Autenticación con usuario y contraseña
   - Validación en cada acceso al sistema

2. **Información de Autenticación (ISO 27002 - 5.17)**
   - Validación de contraseñas seguras:
     - Mínimo 8 caracteres
     - Al menos una mayúscula
     - Al menos un número
   - Indicador visual de fortaleza de contraseña

3. **Derechos de Acceso (ISO 27002 - 5.18)**
   - Control basado en roles: ROLE_ADMIN y ROLE_USER
   - Panel de administración exclusivo para admins

4. **Registro de Eventos (ISO 27002 - 8.15)**
   - Panel de logs para administradores
   - Histórico de eventos y actividades del sistema
   - Información de usuario, acción, detalles y timestamp

5. **Protección CAPTCHA**
   - Verificación matemática simple en login y registro
   - Prevención de ataques automatizados

## 🚀 Inicio Rápido

### Instalación

```bash
cd ISO-27001-FRONT
npm install
```

### Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Compilación para Producción

```bash
npm run build
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Login.jsx              # Página de inicio de sesión
│   ├── Login.css
│   ├── Register.jsx           # Página de registro
│   ├── Register.css
│   ├── Dashboard.jsx          # Dashboard principal
│   ├── Dashboard.css
│   ├── SimpleCaptcha.jsx      # Componente CAPTCHA
│   ├── SimpleCaptcha.css
│   └── Router.js              # Sistema de enrutamiento
├── context/
│   └── AuthContext.jsx        # Contexto de autenticación
├── services/
│   └── api.js                 # Servicios API REST
├── App.jsx                    # Componente principal
├── App.css
├── index.css                  # Estilos globales
└── main.jsx                   # Punto de entrada
```

## 🔑 Roles de Usuario

### Usuario Normal (ROLE_USER)
- Inicio de sesión
- Visualizar perfil propio
- Acceso a información personal

### Administrador (ROLE_ADMIN)
- Todas las funciones del usuario normal
- Gestión de usuarios (crear, eliminar)
- Acceso a panel de administración
- Visualización de logs de auditoría
- Control total del sistema

## 📊 Endpoints API Utilizados

| Método | Endpoint | Descripción | Requiere Autenticación |
|--------|----------|-------------|------------------------|
| POST | `/auth/register` | Registro de nuevo usuario | No |
| POST | `/auth/login` | Iniciar sesión | No |
| GET | `/users` | Listar todos los usuarios | Sí |
| DELETE | `/users/{id}` | Eliminar usuario (Solo Admin) | Sí (Admin) |

## 🔒 Controles de Seguridad en Detalle

### Autenticación
- JWT (JSON Web Token) para mantener sesiones seguras
- Token almacenado en localStorage
- Token incluido en todas las solicitudes autenticadas

### Validación de Contraseña
```
- Mínimo 8 caracteres
- Al menos 1 letra mayúscula (A-Z)
- Al menos 1 número (0-9)
- Validación en cliente y servidor
```

### CAPTCHA
- Pregunta matemática aleatoria
- Regeneración en cada intento fallido
- Obligatorio para login y registro

### Control de Acceso
- Rutas protegidas que requieren autenticación
- Validación de roles en el backend
- Interfaz de usuario diferenciada por rol

## 🛠️ Tecnologías Utilizadas

- **React 18.2.0** - Framework UI
- **Vite** - Build tool
- **JavaScript (ES6+)** - Lenguaje

## 🌐 Configuración CORS

Por defecto, el frontend intenta conectar con el backend en `http://localhost:8080`.

Configurar en `vite.config.js`:
```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true
    }
  }
}
```

## 📱 Responsividad

La aplicación es completamente responsive:
- Escritorio (1200px+)
- Tablet (768px - 1200px)
- Móvil (< 768px)

## ⚠️ Notas Importantes

1. **Desarrollo**: El CAPTCHA es una validación matemática simple
2. **Producción**: Reemplazar con reCAPTCHA v3 o similar
3. **Token JWT**: Se almacena en localStorage (considerar usar httpOnly cookies en producción)
4. **Logs**: Actualmente simulados en el frontend; integrar con endpoint real del backend

## 🔄 Sincronización con Backend

El backend debe estar ejecutándose en `http://localhost:8080`:

```bash
cd ../ISO-27001-27002
mvn spring-boot:run
```

## 📞 Soporte

Para problemas de conexión con el backend:
1. Verificar que el backend esté ejecutándose
2. Verificar puerto 8080
3. Revisar headers CORS en el backend
4. Consultar logs del navegador (F12 > Console y Network)

## 📄 Créditos

Desarrollado como demostración de controles de seguridad ISO 27001/27002 para un Sistema de Gestión Académica.

---

**Versión:** 1.0.0  
**Última actualización:** 2024
