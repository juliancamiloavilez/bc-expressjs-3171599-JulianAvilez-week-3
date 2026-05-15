import type { ArcadeMachine } from "../types.js";

let arcadeMachines: ArcadeMachine[] = [
  {
    id: 1,
    name: "Neo Arcade",
    game: "Street Fighter",
    tokensRequired: 2,
    status: "available",
    createdAt: new Date().toISOString(),
  },

  {
    id: 2,
    name: "Retro Blast",
    game: "Pac-Man",
    tokensRequired: 1,
    status: "maintenance",
    createdAt: new Date().toISOString(),
  },
];

export const arcadeRepository = {

  async findAll(): Promise<ArcadeMachine[]> {
    return [...arcadeMachines];
  },

  async findById(
    id: number
  ): Promise<ArcadeMachine | undefined> {

    return arcadeMachines.find(
      machine => machine.id === id
    );
  },

  async create(
    data: Omit<ArcadeMachine, "id">
  ): Promise<ArcadeMachine> {

    const newMachine: ArcadeMachine = {
      id: arcadeMachines.length + 1,
      name: data.name,
      game: data.game,
      tokensRequired: data.tokensRequired,
      status: data.status,
      createdAt: data.createdAt,
    };

    arcadeMachines.push(newMachine);

    return { ...newMachine };
  },

  async update(
    id: number,
    data: Partial<ArcadeMachine>
  ): Promise<ArcadeMachine | null> {

    const machine = arcadeMachines.find(
      machine => machine.id === id
    );

    if (!machine) {
      return null;
    }

    const updatedMachine: ArcadeMachine = {
      id: machine.id,
      name: data.name ?? machine.name,
      game: data.game ?? machine.game,
      tokensRequired:
        data.tokensRequired ?? machine.tokensRequired,
      status: data.status ?? machine.status,
      createdAt:
        data.createdAt ?? machine.createdAt,
    };

    arcadeMachines = arcadeMachines.map(machine =>
      machine.id === id ? updatedMachine : machine
    );

    return { ...updatedMachine };
  },

  async delete(id: number): Promise<boolean> {

    const machineExists = arcadeMachines.some(
      machine => machine.id === id
    );

    if (!machineExists) {
      return false;
    }

    arcadeMachines = arcadeMachines.filter(
      machine => machine.id !== id
    );

    return true;
  },
};
