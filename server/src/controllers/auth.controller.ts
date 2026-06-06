import { Request, Response } from 'express';
import { z } from 'zod';
import * as authService from '../services/auth.service';
import { AuthError } from '../services/auth.service';

export const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
  name: z.string().min(1).max(120),
  role: z.enum(['candidate', 'lecturer', 'admin']),
});

export const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

function handle(res: Response, err: unknown) {
  if (err instanceof AuthError) {
    return res.status(err.status).json({ error: err.code });
  }
  console.error(err);
  return res.status(500).json({ error: 'InternalServerError' });
}

export async function signUp(req: Request, res: Response) {
  try {
    const result = await authService.signUp(req.body);
    res.status(201).json(result);
  } catch (err) {
    handle(res, err);
  }
}

export async function signIn(req: Request, res: Response) {
  try {
    const result = await authService.signIn(req.body);
    res.json(result);
  } catch (err) {
    handle(res, err);
  }
}

export async function me(req: Request, res: Response) {
  try {
    const user = await authService.getById(req.user!.sub);
    res.json({ user });
  } catch (err) {
    handle(res, err);
  }
}
