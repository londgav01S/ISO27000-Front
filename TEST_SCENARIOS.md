# 🧪 Casos de Uso y Ejemplos de Prueba

## Escenarios de Prueba para ISO 27001/27002

---

## 📋 Caso de Uso 1: Registro de Nueva Cuenta

### Objetivo
Verificar que se implementan políticas de contraseña segura (ISO 27002 - 5.17)

### Pasos

1. **Abre la aplicación**
   - URL: `http://localhost:3000`
   - Verás la página de login

2. **Haz clic en "Regístrate aquí"**
   - Se debe mostrar el formulario de registro

3. **Prueba con contraseña débil: "123456"**
   ```
   Usuario: test_user
   Contraseña: 123456
   Resultado esperado: Error ❌
   ```

4. **Prueba con contraseña sin mayúscula: "password123"**
   ```
   Usuario: test_user
   Contraseña: password123
   Resultado esperado: Error ❌
   ```

5. **Prueba con contraseña válida: "TestUser123"**
   ```
   Usuario: test_user
   Contraseña: TestUser123
   Confirmar: TestUser123
   Resultado esperado: Éxito ✓
   ```

### Control Verificado
✅ **5.17 - Información de Autenticación:** Validación de contraseñas seguras

---

## 📋 Caso de Uso 2: Protección CAPTCHA

### Objetivo
Verificar protección contra ataques automatizados

### Pasos

1. **En el formulario de registro o login**
   - Observa la sección "Verificación de Seguridad"

2. **Intenta responder incorrectamente**
   ```
   Pregunta: 5 + 3 = ?
   Respuesta: 10
   Resultado esperado: Error, nueva pregunta ❌
   ```

3. **Responde correctamente**
   ```
   Pregunta: 5 + 3 = ?
   Respuesta: 8
   Resultado esperado: Verificado ✓
   ```

4. **Intenta enviar el formulario sin CAPTCHA**
   - El botón debe estar deshabilitado

### Control Verificado
✅ **5.15 - Control de Acceso:** Protección CAPTCHA activa

---

## 📋 Caso de Uso 3: Acceso Denegado Sin Autenticación

### Objetivo
Verificar que solo usuarios autenticados acceden (ISO 27002 - 5.15)

### Pasos

1. **Intenta acceder directamente a la URL**
   - URL: `http://localhost:3000/dashboard`

2. **Resultado esperado**
   - Serás redirigido a login automáticamente
   - No verás el contenido del dashboard

3. **En DevTools, inspecciona localStorage**
   - Abre F12 → Application → localStorage
   - No debe haber token guardado

### Control Verificado
✅ **5.15 - Control de Acceso:** Rutas protegidas

---

## 📋 Caso de Uso 4: Roles y Acceso Diferenciado

### Objetivo
Verificar control basado en roles (ISO 27002 - 5.18)

### Pasos - Usuario Normal

1. **Inicia sesión con usuario normal**
   ```
   Usuario: student1
   Contraseña: Student123
   ```

2. **En el dashboard, observa**
   - ✓ Mostrado: Información personal
   - ✗ No visible: Pestañas de "Gestión de Usuarios"
   - ✗ No visible: Pestaña de "Logs"

### Pasos - Usuario Admin

1. **Inicia sesión con admin**
   ```
   Usuario: admin
   Contraseña: Admin123
   ```

2. **En el dashboard, observa**
   - ✓ Visible: Badge "👮 ADMIN"
   - ✓ Visible: Tres pestañas (Dashboard, Usuarios, Logs)
   - ✓ Acceso: Panel de administración completo

3. **Intenta eliminar un usuario**
   - Solo como admin está permitido
   - Los usuarios normales no ven el botón

### Control Verificado
✅ **5.18 - Derechos de Acceso:** Control basado en roles

---

## 📋 Caso de Uso 5: Gestión de Usuarios (Admin)

### Objetivo
Verificar funcionalidades administrativas

### Pasos

1. **Inicia sesión como admin**
   ```
   Usuario: admin
   Contraseña: Admin123
   ```

2. **Ve a la pestaña "Gestión de Usuarios"**
   - Debes ver una tabla con todos los usuarios registrados
   - Columnas: ID, Usuario, Rol, Acciones

3. **Verifica botones de eliminar**
   - Cada usuario tiene un botón "🗑️ Eliminar"
   - Solo admin puede hacer esto

4. **Intenta eliminar un usuario**
   - Aparece confirmación: "¿Estás seguro?"
   - Si confirmas: Usuario se elimina
   - Se actualiza la lista automáticamente

### Control Verificado
✅ **5.18 - Derechos de Acceso:** Solo admin puede gestionar usuarios

---

## 📋 Caso de Uso 6: Registros de Auditoría (Logs)

### Objetivo
Verificar registro de eventos (ISO 27002 - 8.15)

### Pasos

1. **Inicia sesión como admin**
   ```
   Usuario: admin
   Contraseña: Admin123
   ```

2. **Ve a la pestaña "Registros de Auditoría"**
   - Debes ver un historial de eventos

3. **Observa la estructura de cada log**
   ```
   Acción: LOGIN
   Usuario: admin
   Detalles: Inicio de sesión exitoso
   Timestamp: [fecha y hora exacta]
   Estado: SUCCESS
   ```

4. **Tipos de eventos registrados**
   - LOGIN: Inicio de sesión exitoso
   - LOGIN_FAILED: Fallo en la autenticación
   - USER_CREATED: Nuevo usuario registrado
   - USER_DELETED: Usuario eliminado
   - USER_MODIFIED: Usuario modificado

5. **Realiza acciones y observa los logs**
   - Registra un nuevo usuario (desde otra ventana)
   - Vuelve al panel admin
   - Observa el nuevo evento

### Control Verificado
✅ **8.15 - Registro de Eventos:** Auditoría de actividades

---

## 📋 Caso de Uso 7: Seguridad del Token JWT

### Objetivo
Verificar que el token se gestiona de forma segura

### Pasos

1. **Inicia sesión**
   ```
   Usuario: admin
   Contraseña: Admin123
   ```

2. **Abre DevTools (F12)**
   - Ve a Application → localStorage

3. **Busca el token guardado**
   ```
   Clave: token
   Valor: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

4. **Inspecciona en Network**
   - Recarga la página
   - En pestaña Network, selecciona cualquier solicitud GET a `/users`
   - En Headers → Request Headers
   - Busca: `Authorization: Bearer {token}`

5. **Prueba expiración**
   - El token expira después de 1 hora
   - Intenta acceder después de expirar
   - Serás redirigido a login

### Control Verificado
✅ **5.15 y 5.17:** Token JWT seguro y validado

---

## 📋 Caso de Uso 8: Auditoría de Login Fallido

### Objetivo
Verificar registro de intentos de login fallidos

### Pasos

1. **Intenta iniciar sesión con datos incorrectos**
   ```
   Usuario: admin
   Contraseña: WrongPassword
   Resultado: Error de autenticación ❌
   ```

2. **Como admin, verifica los logs**
   - Ve a "Registros de Auditoría"
   - Busca evento: LOGIN_FAILED
   - Detalles: "Credenciales inválidas"
   - Estado: FAILED

3. **Observa datos registrados**
   - Hora exacta del intento
   - Usuario que intentó
   - Razón del fallo

### Control Verificado
✅ **8.15 - Registro de Eventos:** Se registran fallos de autenticación

---

## 📋 Caso de Uso 9: Cierre de Sesión

### Objetivo
Verificar limpieza de tokens y sesiones

### Pasos

1. **Inicia sesión**
   ```
   Usuario: admin
   Contraseña: Admin123
   ```

2. **En el navbar, haz clic en "Cerrar Sesión"**

3. **Verifica que el token se elimine**
   - localStorage vacío
   - Te redirige a login
   - No puedes acceder a /dashboard

4. **Intenta acceder a URLs protegidas**
   - `/dashboard`: Te redirige a login
   - No hay token en las solicitudes

### Control Verificado
✅ **5.15 - Control de Acceso:** Cierre de sesión seguro

---

## 📋 Caso de Uso 10: Prevención de Acceso XSS

### Objetivo
Verificar que los datos se escapen correctamente

### Pasos

1. **Intenta registrarse con script**
   ```
   Usuario: <script>alert('XSS')</script>
   Contraseña: Test123
   ```

2. **Resultado esperado**
   - No se ejecuta script
   - El usuario se crea con nombre literal
   - El texto se muestra escapado

### Control Verificado
✅ **5.15:** Prevención de ataques XSS

---

## 🔍 Matriz de Controles ISO 27001/27002

| Control | Código | Caso de Uso | Estado |
|---------|--------|------------|--------|
| Control de Acceso | 5.15 | 3, 7, 9 | ✅ Implementado |
| Info. de Autenticación | 5.17 | 1, 8 | ✅ Implementado |
| Derechos de Acceso | 5.18 | 4, 5 | ✅ Implementado |
| Registro de Eventos | 8.15 | 6, 8 | ✅ Implementado |

---

## 🧮 Datos de Prueba Predefinidos

### Admin
```
Usuario: admin
Contraseña: Admin123
Rol: ROLE_ADMIN
```

### Usuario Normal
```
Usuario: student1
Contraseña: Student123
Rol: ROLE_USER
```

### Usuario Adicional
```
Usuario: student2
Contraseña: Student456
Rol: ROLE_USER
```

---

## 📊 Checklist de Validación

- [ ] Registro con validación de contraseña
- [ ] CAPTCHA funcional en login/registro
- [ ] Acceso denegado sin autenticación
- [ ] Interfaz diferenciada por rol
- [ ] Solo admin ve gestión de usuarios
- [ ] Solo admin ve logs
- [ ] Logs registran eventos importantes
- [ ] Token se guarda en localStorage
- [ ] Token se incluye en solicitudes
- [ ] Logout limpia sesión
- [ ] No se puede acceder a rutas protegidas sin token

---

## ⚙️ Configuración de Ambiente de Prueba

### Backend
```bash
cd ISO-27001-27002
mvn spring-boot:run
# Debe estar en http://localhost:8080
```

### Frontend
```bash
cd ISO-27001-FRONT
npm install
npm run dev
# Abierto en http://localhost:3000
```

### Base de Datos
- H2 en memoria
- http://localhost:8080/h2-console para inspeccionar

---

## 📝 Reporte de Pruebas

Puedes generar un reporte:

```markdown
# Reporte de Pruebas ISO 27001/27002

## Fecha: [fecha]
## Entorno: [desarrollo/producción]

### Controles Probados

1. ✅ Control de Acceso (5.15)
   - [x] Login requerido
   - [x] Rutas protegidas
   - [x] Logout funcional

2. ✅ Información de Autenticación (5.17)
   - [x] Validación de contraseña
   - [x] CAPTCHA
   - [x] Fortaleza de contraseña

3. ✅ Derechos de Acceso (5.18)
   - [x] Roles diferenciados
   - [x] Permisos validados
   - [x] Acceso denegado

4. ✅ Registro de Eventos (8.15)
   - [x] Logs de login
   - [x] Logs de operaciones
   - [x] Timestamps exactos

### Resultado Final
✅ TODAS LAS PRUEBAS PASADAS
```

---

**¡Listo para pruebas en tu ambiente!** 🚀

Última actualización: 2024
