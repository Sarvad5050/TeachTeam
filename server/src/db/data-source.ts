import 'reflect-metadata';
import { DataSource, DataSourceOptions } from 'typeorm';
import { env } from '../config/env';
import { User } from '../entities/User';

const entities = [User];

function buildOptions(): DataSourceOptions {
  if (env.db.driver === 'mysql') {
    return {
      type: 'mysql',
      host: env.db.host,
      port: env.db.port,
      username: env.db.user,
      password: env.db.password,
      database: env.db.name,
      entities,
      synchronize: true,
      logging: false,
    };
  }
  return {
    type: 'sqlite',
    database: env.db.path,
    entities,
    synchronize: true,
    logging: false,
  };
}

export const AppDataSource = new DataSource(buildOptions());
