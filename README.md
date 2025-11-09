# TERRALIX - Chatbot Agrícola

## Descripción General

**TERRALIX** es un chatbot web interactivo desarrollado para brindar asesoría agrícola a pequeños y medianos agricultores del corregimiento **Retiro de los Pérez** (Chinú, Córdoba, Colombia).
El sistema proporciona información técnica, cultural y práctica sobre el **cultivo de maíz**, utilizando un modelo de lenguaje local ejecutado con **Ollama** y el modelo **Gemma 3 (1B)**.

El proyecto integra un **frontend en React + Vite** y un **backend en Node.js con Express y SQLite**, conectados localmente para operar incluso sin conexión a internet.

---

## Objetivos del Proyecto

* Proporcionar un asistente agrícola virtual que brinde información confiable y adaptada al contexto local.
* Permitir la comunicación interactiva entre el usuario y el chatbot en lenguaje natural.
* Almacenar y consultar el historial de conversaciones.
* Facilitar una interfaz clara, adaptable y accesible tanto en escritorio como en dispositivos móviles.

---

## Características Principales

* **Chat interactivo** con procesamiento de lenguaje natural mediante **Ollama** y modelo local **terralix (Gemma 3:1B)**.
* **Base de datos SQLite** para almacenar usuarios e historial de conversación.
* **Frontend moderno** con React + Vite, responsivo y con soporte de modo claro/oscuro.
* **Backend en Node.js (Express)** con soporte de streaming en tiempo real.
* **Diseño adaptable** tipo mensajería (similar a WhatsApp Web).
* **Modal de historial** para revisar conversaciones pasadas.
* **Ejecución completamente local**, sin dependencia de servidores externos.

---

## Requisitos Previos

Antes de ejecutar el proyecto asegúrate de tener instalado:

1. **Node.js** versión 18 o superior
   [Descargar Node.js](https://nodejs.org/)

2. **npm** (instalado junto con Node.js)

3. **Ollama** instalado y en ejecución
   [Instalar Ollama](https://ollama.ai/)

4. **Visual Studio Code** u otro editor de código.

---

## Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd chat-agro-web
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Iniciar el backend

Abre una nueva terminal dentro del directorio **backend**:

```bash
cd backend
node server.js
```

Deberías ver un mensaje como:

```
TERRALIX backend escuchando en http://localhost:3001
 Modelo: terralix
 Base de datos lista (Retiro de los Pérez)
```

### 4. Iniciar el frontend

En otra terminal:

```bash
npm run dev
```

Abre el navegador en:

```
http://localhost:5173
```

---

## Ejemplo de Inicio de Sesión (modo de prueba)

Utiliza el siguiente mock para acceder al sistema:

* **Correo:** [usuario@ejemplo.com](mailto:usuario@ejemplo.com)
* **Contraseña:** 1234

---

## Estructura del Proyecto

```
chat-agro-web/
│
├── backend/
│   ├── server.js             # Servidor Node.js con Express y SQLite
│   ├── terralix.db           # Base de datos local SQLite
│   └── models/               # Carpeta con Modelfile (modelo Ollama)
│
├── src/
│   ├── components/           # Componentes React (Chat, Login, etc.)
│   ├── assets/               # Imágenes y estilos
│   ├── App.jsx               # Componente principal
│   └── main.jsx              # Punto de entrada React
│
├── .env                      # Variables de entorno
├── package.json              # Configuración de dependencias
└── README.md                 # Documentación del proyecto
```

---

## Tecnologías Utilizadas

* **Frontend:** React + Vite
* **Estilos:** Bootstrap 5 y React Icons
* **Backend:** Node.js, Express
* **Base de Datos:** SQLite
* **Modelo de lenguaje:** Ollama (Gemma 3:1B)
* **Lenguaje:** JavaScript ES6+

---

## Equipo de Desarrollo

Este proyecto fue desarrollado como parte del curso de **Proyecto de Investigación** por:

* **Melisa Sierra**
* **Mevis Causil**

---

## Licencia

Este proyecto es de uso académico y educativo.
Cualquier implementación o redistribución debe mantener los créditos correspondientes a los autores originales.
