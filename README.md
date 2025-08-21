# Visor de Clima 🌤️

**Descripción:**  
Aplicación móvil híbrida desarrollada con **Ionic React** que permite consultar el clima de cualquier ciudad usando la API de **OpenWeatherMap**.  
Muestra la temperatura actual, descripción del clima y un ícono representativo.  
Cuenta con diseño centrado, fondo dinámico y tarjeta elegante.

---

## Características

- Consulta el clima por ciudad.
- Muestra temperatura y descripción del clima.
- Íconos animados según el clima.
- Fondo degradado dinámico según condiciones climáticas.
- Manejo de errores si la ciudad no es encontrada.

---

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/joserodrigojimenez/visor-de-clima.git
```

2. Entrar a la carpeta del proyecto:

```bash
cd visor-de-clima
```

3. Instalar dependencias:

```bash
npm install
```

---

## Configuración de la API

1. Obtén tu **API Key** en [OpenWeatherMap](https://openweathermap.org/api).  
2. Abre `src/App.tsx` y reemplaza la línea:

```ts
const API_KEY = "TU_API_KEY"; // Reemplaza con tu clave
```

por tu propia API Key.

---

## Ejecución de la aplicación

```bash
ionic serve
```

- La app se abrirá en el navegador en `http://localhost:8100`.  
- También puede ejecutarse en dispositivos móviles usando Capacitor.

---

## Estructura del proyecto

```
visor-de-clima/
├── src/
│   ├── App.tsx       # Lógica principal
│   ├── index.tsx
│   └── pages/        # Páginas adicionales
├── package.json
├── ionic.config.json
└── README.md
```

---

## Enlace al repositorio

[https://github.com/joserodrigojimenez/visor-de-clima](https://github.com/joserodrigojimenez/visor-de-clima)

---


