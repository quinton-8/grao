import { Pool } from "pg";

export function createDbPool(connectionString = process.env.DATABASE_URL): Pool {
  const url =
    connectionString ??
    "postgresql://grao:grao_dev_password@localhost:5432/grao_dev";

  return new Pool({ connectionString: url });
}
