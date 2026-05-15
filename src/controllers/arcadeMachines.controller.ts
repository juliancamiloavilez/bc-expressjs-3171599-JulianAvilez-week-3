import type { Request, Response } from "express";

import { arcadeService } from "../services/arcadeMachines.service";

export const arcadeController = {

  async getAll(req: Request, res: Response) {

    try {

      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 5;

      const result = await arcadeService.getAll(
        page,
        limit
      );

      res.status(200).json(result);

    } catch (error) {

      res.status(500).json({
        error: "Internal Server Error",
      });
    }
  },

  async getById(req: Request, res: Response) {

    try {

      const id = Number(req.params.id);

      const result = await arcadeService.getById(id);

      res.status(200).json(result);

    } catch (error) {

      res.status(404).json({
        error: "Not Found",
        message: (error as Error).message,
      });
    }
  },

  async create(req: Request, res: Response) {

    try {

      const result = await arcadeService.create(
        req.body
      );

      res.status(201).json(result);

    } catch (error) {

      res.status(500).json({
        error: "Internal Server Error",
      });
    }
  },

  async update(req: Request, res: Response) {

    try {

      const id = Number(req.params.id);

      const result = await arcadeService.update(
        id,
        req.body
      );

      res.status(200).json(result);

    } catch (error) {

      res.status(404).json({
        error: "Not Found",
        message: (error as Error).message,
      });
    }
  },

  async delete(req: Request, res: Response) {

    try {

      const id = Number(req.params.id);

      await arcadeService.delete(id);

      res.status(204).send();

    } catch (error) {

      res.status(404).json({
        error: "Not Found",
        message: (error as Error).message,
      });
    }
  },
};