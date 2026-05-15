import { arcadeRepository } from "../repositories/arcadeMachines.repository";

export const arcadeService = {

  async getAll(page = 1, limit = 5) {

    const machines = await arcadeRepository.findAll();

    const start = (page - 1) * limit;
    const end = start + limit;

    return {
      data: machines.slice(start, end),
      total: machines.length,
      page,
      limit,
    };
  },

  async getById(id: number) {

    const machine = await arcadeRepository.findById(id);

    if (!machine) {
      throw new Error(`Machine ${id} not found`);
    }

    return {
      data: machine,
    };
  },

  async create(data: any) {

    const newMachine = await arcadeRepository.create({
      name: data.name,
      game: data.game,
      tokensRequired: data.tokensRequired,
      status: data.status,
      createdAt: new Date().toISOString(),
    });

    return {
      data: newMachine,
    };
  },

  async update(id: number, data: any) {

    const updatedMachine = await arcadeRepository.update(
      id,
      data
    );

    if (!updatedMachine) {
      throw new Error(`Machine ${id} not found`);
    }

    return {
      data: updatedMachine,
    };
  },

  async delete(id: number) {

    const deleted = await arcadeRepository.delete(id);

    if (!deleted) {
      throw new Error(`Machine ${id} not found`);
    }
  },
};