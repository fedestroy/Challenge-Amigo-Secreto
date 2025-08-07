# Lista de Amigos

Este proyecto es una aplicación sencilla en **JavaScript**, **HTML** y **CSS** (opcional) que permite agregar nombres de amigos a una lista en la página web.  
El objetivo es practicar la manipulación del DOM y el manejo de arrays en JavaScript.

## Funcionalidades

- Capturar el nombre de un amigo desde un campo de texto.
- Validar que el campo no esté vacío.
- Agregar el nombre al array `amigos`.
- Mostrar la lista actualizada de amigos en un `<ul>`.
- Limpiar el campo de texto después de cada inserción.

## Estructura de archivos

```
.
├── index.html     # Estructura principal de la página
├── script.js      # Lógica en JavaScript
└── README.md      # Documentación del proyecto
```

## Tecnologías utilizadas

- **HTML5**: Estructura del contenido.
- **JavaScript**: Lógica y manipulación del DOM.
- *(Opcional)* **CSS3**: Estilos visuales.

## Uso

1. Abrir el archivo `index.html` en el navegador.
2. Escribir el nombre de un amigo en el campo de texto.
3. Presionar el botón **Agregar**.
4. El nombre aparecerá en la lista de amigos.

## Código principal

### agregarAmigo()
- Captura el valor del campo de texto con `document.getElementById()`.
- Valida que el campo no esté vacío (`if (nombre === "")`).
- Agrega el nombre al array `amigos` con `.push()`.
- Llama a `mostrarLista()` para actualizar la interfaz.
- Limpia el campo de entrada.

### mostrarLista()
- Selecciona el elemento `<ul>` donde se mostrarán los amigos.
- Limpia su contenido con `innerHTML = ""` para evitar duplicados.
- Recorre el array `amigos` con un bucle `for`.
- Crea un `<li>` por cada amigo y lo añade al `<ul>`.

## Notas
- El código está preparado para ejecutarse localmente sin configuración adicional.
- No se utiliza almacenamiento persistente; si se recarga la página, la lista se borra.
- Puede ampliarse para agregar:
  - Eliminación de amigos.
  - Edición de nombres.
  - Guardado en `localStorage`.

## Licencia
Este proyecto es de uso libre con fines educativos.
