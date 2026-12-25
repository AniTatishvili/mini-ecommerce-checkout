import { Request, Response, NextFunction } from "express";
import { z } from "zod";

import * as orderService from "../services/order.service";
import { createOrderSchema } from "../validators/order.schema";

export const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = createOrderSchema.parse(req.body);

    const order = await orderService.createOrder(data);

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = z.string().uuid().parse(req.params.id);

    const order = await orderService.getOrderById(id);

    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};
