# Rastreador de Hábitos

Aplicación web moderna para trackear hábitos diarios con categorías. Desarrollada con React + Vite + TypeScript y Tailwind CSS.

## 🚀 Características

- ✅ Agregar, editar y eliminar hábitos con nombre y categoría
- 📁 Categorías: Salud, Estudio, Trabajo, Hogar, Bienestar, Otros
- 🔍 Filtro por categoría (Todas + categorías individuales)
- ✅ Marcar/desmarcar hábitos como completados para el día actual
- 📊 Historial interactivo de los últimos 7 días
- 🔥 Sistema de rachas (streaks) de días consecutivos
- 💾 Persistencia con localStorage
- 🌙 Modo claro/oscuro con toggle persistente
- 📱 Diseño mobile-first
- 🎨 UI limpia y moderna con microinteracciones

## 🛠️ Stack Tecnológico

- **React 18** - Librería de UI
- **Vite** - Build tool y dev server
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **localStorage** - Persistencia de datos

## 📦 Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Abre tu navegador en `http://localhost:5173`

## 🏗️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 📁 Estructura del Proyecto

```
Lab10/
├── src/
│   ├── components/       # Componentes React
│   │   ├── CategoryFilter.tsx
│   │   ├── HabitForm.tsx
│   │   ├── HabitHistory.tsx
│   │   ├── HabitItem.tsx
│   │   ├── HabitList.tsx
│   │   └── ThemeToggle.tsx
│   ├── constants/        # Constantes
│   │   └── categories.ts
│   ├── types/           # Tipos TypeScript
│   │   └── habit.ts
│   ├── utils/           # Utilidades
│   │   ├── date.ts
│   │   └── storage.ts
│   ├── App.tsx          # Componente principal
│   ├── main.tsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 🎯 Uso

1. **Agregar un hábito**: Haz clic en "Agregar Nuevo Hábito", completa el formulario y presiona "Agregar".

2. **Marcar como completado**: Haz clic en el botón de check (✓) en cualquier hábito para marcarlo como completado para hoy.

3. **Editar un hábito**: Haz clic en el ícono de editar (✏️) para modificar el nombre o categoría de un hábito.

4. **Eliminar un hábito**: Haz clic en el ícono de eliminar (🗑️) y confirma la acción.

5. **Filtrar por categoría**: Usa los botones de filtro en la parte superior para ver hábitos de una categoría específica o todos.

6. **Ver historial**: Cada hábito muestra un gráfico de los últimos 7 días con los días completados destacados en verde.

7. **Rachas (Streaks)**: Cuando completas un hábito varios días consecutivos, se muestra un ícono de rayo con el número de días.

8. **Modo oscuro**: Usa el botón de tema en la esquina superior derecha para alternar entre modo claro y oscuro.

## 💾 Persistencia

Todos los datos se guardan automáticamente en `localStorage` del navegador. Los hábitos y preferencias de tema se mantienen entre sesiones.

## 📝 Notas

- Los hábitos se agrupan por categoría cuando se selecciona "Todas"
- El historial muestra los últimos 7 días desde hoy hacia atrás
- Las rachas solo cuentan si el hábito está completado HOY
- La preferencia de tema se guarda y se aplica automáticamente al cargar la página

## 📄 Licencia

Este proyecto es parte de un laboratorio educativo.
