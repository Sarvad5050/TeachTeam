import { AppDataSource } from '../db/data-source';
import { User, UserRole } from '../entities/User';
import { signToken } from '../utils/jwt';
import { hashPassword, verifyPassword } from '../utils/password';

const repo = () => AppDataSource.getRepository(User);

export class AuthError extends Error {
  constructor(public status: number, public code: string) {
    super(code);
  }
}

export interface SignUpInput {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}

export interface SignInInput {
  email: string;
  password: string;
}

function toPublicUser(u: User) {
  return { id: u.id, email: u.email, name: u.name, role: u.role };
}

export async function signUp(input: SignUpInput) {
  const existing = await repo().findOne({ where: { email: input.email } });
  if (existing) throw new AuthError(409, 'EmailAlreadyRegistered');

  const user = repo().create({
    email: input.email,
    name: input.name,
    role: input.role,
    passwordHash: await hashPassword(input.password),
  });
  await repo().save(user);

  const token = signToken({ sub: user.id, role: user.role });
  return { token, user: toPublicUser(user) };
}

export async function signIn(input: SignInInput) {
  const user = await repo().findOne({ where: { email: input.email } });
  if (!user) throw new AuthError(401, 'InvalidCredentials');

  const ok = await verifyPassword(input.password, user.passwordHash);
  if (!ok) throw new AuthError(401, 'InvalidCredentials');

  const token = signToken({ sub: user.id, role: user.role });
  return { token, user: toPublicUser(user) };
}

export async function getById(id: string) {
  const user = await repo().findOne({ where: { id } });
  if (!user) throw new AuthError(404, 'UserNotFound');
  return toPublicUser(user);
}
