# PROYECTO_FINAL_CINDY_MORALES

## Automatización de pruebas con Playwright – AutomationExercise

Proyecto de pruebas end-to-end (E2E) con Playwright sobre el sitio [automationexercise.com](https://automationexercise.com). Usa el patrón **Page Object Model (POM)**, **fixtures personalizados** y **pruebas dirigidas por datos** (archivos JSON) para mantener las pruebas ordenadas, reutilizables y fáciles de mantener.

---

## Estructura del proyecto

```
├── pages/                        # Page Objects
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── ProductPage.js
│   ├── CartPage.js
│   ├── CheckoutCartPage.js       # Inicio del checkout desde el carrito
│   ├── CheckoutLoginPage.js      # Login / continuación dentro del flujo de checkout
│   └── PaymentPage.js            # Datos de pago y confirmación de la orden
├── test-data/                    # Datos de prueba (JSON)
│   ├── data-login.json           # Casos negativos de login
│   └── checkout-data.json        # Producto y datos de pago para checkout
├── tests/
│   ├── fixtures.js               # Fixtures personalizados (test y expect)
│   └── shop/                     # Especificaciones de pruebas
│       ├── login.spec.js
│       ├── loginold.spec.js      # Versión inicial (sin POM), de referencia
│       ├── cart.spec.js
│       └── checkout.spec.js
├── playwright.config.js          # Configuración de Playwright
├── .env                          # Variables de entorno (no se sube al repositorio)
├── package.json
└── README.md
```

> Las rutas de `tests/` siguen los imports actuales de los archivos (`../fixtures`, `../../test-data/...`). Ajusta el árbol si moviste alguna carpeta.

---

## Requisitos previos

- Node.js 20 o superior (requerido por Playwright 1.64)
- npm
- Git

## Instalación

```bash
# 1. Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>
cd <NOMBRE_DEL_PROYECTO>

# 2. Instalar dependencias
npm install

# 3. Instalar los navegadores de Playwright
npx playwright install
```

---

## Configuración de variables de entorno

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
BASE_URL=https://automationexercise.com
LOGIN_USER=tu_correo@ejemplo.com
LOGIN_PASSWORD=tu_contraseña
SHOP_URL=https://automationexercise.com
SHOP_USER=tu_correo@ejemplo.com
SHOP_PASSWORD=tu_contraseña
```

| Variable         | Descripción                                                        |
| ---------------- | ------------------------------------------------------------------ |
| `BASE_URL`       | URL base del sitio bajo prueba                                     |
| `LOGIN_USER`     | Correo de un usuario registrado (pruebas de autenticación)         |
| `LOGIN_PASSWORD` | Contraseña de ese usuario                                          |
| `SHOP_URL`       | URL base de la tienda para el contexto con sesión guardada         |
| `SHOP_USER`      | Correo del usuario usado para guardar la sesión de la tienda       |
| `SHOP_PASSWORD`  | Contraseña de ese usuario                                          |

> ⚠️ No subas el archivo `.env` al repositorio. Agrégalo al `.gitignore`.

---

## Ejecución de las pruebas

```bash
# Ejecutar todas las pruebas (todos los navegadores)
npx playwright test

# Ejecutar en un navegador específico
npx playwright test --project=chromium

# Ejecutar un archivo específico
npx playwright test tests/shop/login.spec.js

# Ejecutar con el navegador visible
npx playwright test --headed

# Ejecutar en modo UI (interactivo)
npx playwright test --ui

# Ejecutar en modo debug
npx playwright test --debug

# Ver el reporte HTML
npx playwright show-report
```

---

## Casos de prueba

### Autenticación (`login.spec.js`)

| ID         | Caso de prueba                    | Resultado esperado                                                                                   |
| ---------- | --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| CP-AUTH-01 | Inicio de sesión exitoso          | El usuario inicia sesión con credenciales válidas, es redirigido al inicio y ve el botón Logout.     |
| CP-AUTH-02 | Usuario inválido                  | Se muestra el mensaje "Your email or password is incorrect!".                                        |
| CP-AUTH-03 | Contraseña inválida               | Se muestra el mensaje "Your email or password is incorrect!".                                        |
| CP-AUTH-04 | Cerrar sesión                     | Tras iniciar sesión se visualiza Logout; al usarlo, el usuario regresa a `/login`.                   |
| CP-AUTH-05 | Usuario vacío                     | La validación nativa HTML5 marca el campo como obligatorio y el usuario permanece en `/login`.       |
| CP-AUTH-06 | Contraseña vacía                  | La validación nativa HTML5 marca el campo como obligatorio y el usuario permanece en `/login`.       |

Los casos CP-AUTH-02, 03, 05 y 06 se generan a partir de `test-data/data-login.json`, que define el tipo de validación (`application` o `native`), el mensaje de error y el campo a validar.

### Tienda virtual (`cart.spec.js`)

| ID           | Caso de prueba                          | Resultado esperado                                                                                                                                  |
| ------------ | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| CP-TIENDA-01 | Agregar producto al carrito             | Para cada producto (Blue Top, Stylish Dress, Sleeveless Dress, Madame Top For Women) se valida el título, aparece "Added!" y en el carrito se muestra con cantidad 1. |
| CP-TIENDA-02 | Agregar dos productos distintos         | Ambos productos aparecen en el carrito, cada uno con cantidad 1.                                                                                    |

### Checkout (`checkout.spec.js`)

| ID             | Caso de prueba                                   | Resultado esperado                                                                                  |
| -------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| CP-CHECKOUT-01 | Completar la orden de compra                     | Se confirma el pedido y se muestra "Congratulations! Your order has been confirmed!".               |
| CP-CHECKOUT-02 | Pago con datos bancarios completos               | Se llenan los datos de la tarjeta y el botón "Pay and Confirm Order" queda habilitado.              |
| CP-CHECKOUT-03 | Completar el pedido con la sesión guardada       | Sin pasar por el formulario de login, se paga, se muestra el mensaje de éxito y se confirma la orden. |

---

## Arquitectura

### Page Object Model (POM)

Cada página del sitio se representa con una clase que encapsula sus localizadores y acciones, de modo que las pruebas no dependen de selectores directos.

| Page Object         | Responsabilidad                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| `HomePage`          | Navegar al inicio y abrir el detalle de un producto (`openProduct`).                                  |
| `LoginPage`         | Abrir `/login`, iniciar sesión (`login`) y cerrar sesión (`logout`).                                  |
| `ProductPage`       | Agregar al carrito, continuar comprando y abrir el carrito.                                           |
| `CartPage`          | Localizar la fila de un producto (`rowFor`) y su cantidad (`quantityOf`).                             |
| `CheckoutCartPage`  | Iniciar el checkout desde el carrito (`startCheckout`).                                               |
| `CheckoutLoginPage` | Iniciar sesión dentro del flujo de compra y continuar hasta "Place Order" (`login`, `continueAfterLogin`). |
| `PaymentPage`       | Llenar los datos de pago (`fillBankTransfer`), pagar (`checkPayment`) y confirmar la orden (`confirmOrder`). |

### Fixtures personalizados (`tests/fixtures.js`)

El archivo extiende `test` de Playwright e inyecta automáticamente los Page Objects, las credenciales y la sesión guardada en cada prueba:

- `loginPage`: instancia `LoginPage` y navega a `/login`.
- `homePage`: instancia `HomePage` y navega a `/`.
- `productPage`, `cartPage`: instancias listas para usar.
- `checkoutCartPage`, `checkoutLoginPage`, `paymentPage`: Page Objects del flujo de checkout.
- `credentials`: usuario y contraseña tomados desde las variables de entorno (`LOGIN_USER`, `LOGIN_PASSWORD`).
- `shopStorageState` (alcance `worker`): inicia sesión una sola vez por worker y guarda el `storageState`, que se reutiliza en las pruebas con sesión.

Ejemplo de uso en una prueba:

```js
import { test, expect } from '../fixtures';

test('Inicio de Sesion Exitoso', async ({ loginPage, credentials }) => {
  await loginPage.login(credentials.username, credentials.password);
  await expect(loginPage.page).toHaveURL(process.env.BASE_URL);
});
```

### Datos de prueba (`test-data/`)

- `data-login.json`: lista de casos negativos de login (título, usuario, contraseña, tipo de validación, error esperado). Se recorre con un `for...of` para generar una prueba por caso.
- `checkout-data.json`: producto a comprar y datos de pago (`bankTransfer`) usados en el checkout.

---

## Configuración (`playwright.config.js`)

- `testDir`: `./tests`
- `baseURL`: tomado de `BASE_URL`
- Ejecución en paralelo (`fullyParallel`)
- En CI: 2 reintentos y 1 worker; se bloquea `test.only` (`forbidOnly`)
- Trazas (`trace`) activadas en el primer reintento
- Proyectos: Chromium, Firefox y WebKit
- Reporte: HTML

## Reportes

Al finalizar la ejecución se genera el reporte HTML en la carpeta `playwright-report/`. Para abrirlo:

```bash
npx playwright show-report
```

---

## Buenas prácticas aplicadas

- Patrón Page Object Model para separar la lógica de la página de las pruebas.
- Fixtures para reutilizar la preparación de cada prueba y compartir la sesión entre pruebas.
- Pruebas dirigidas por datos con archivos JSON (`test-data/`).
- Localizadores semánticos (`getByRole`, `getByText`, `getByLabel`) y `data-qa` cuando están disponibles.
- Credenciales y URL fuera del código mediante variables de entorno.
- Identificadores de casos de prueba (`CP-...`) para dar trazabilidad.
