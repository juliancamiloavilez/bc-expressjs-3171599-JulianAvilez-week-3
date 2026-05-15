# 🎮 Arcade Machines API

API REST desarrollada con Node.js, Express y TypeScript aplicando arquitectura en capas.

## 📌 Dominio

Sala de videojuegos / Arcade Machines

La API permite administrar máquinas arcade usando operaciones CRUD.

---

# 🏗️ Arquitectura

El proyecto implementa arquitectura en 4 capas:

- Routes
- Controllers
- Services
- Repositories

---

# 🚀 Tecnologías

- Node.js
- Express
- TypeScript
- PNPM

---

# 📁 Estructura del proyecto

src/
├── controllers/
├── repositories/
├── routes/
├── services/
├── app.ts
├── server.ts
└── types.ts

---

# 🎮 Modelo ArcadeMachine

```ts
interface ArcadeMachine {
  id: number;
  name: string;
  game: string;
  tokensRequired: number;
  status: "available" | "maintenance";
  createdAt: string;
}


Imagen prueba: 
https://docs.google.com/document/d/1ziM8CGdxnaHBxM1J_Xsy7OA53JiFQmOr_DeEiA5KZ7I/edit?usp=sharing

Julian Avilez 
3171599
