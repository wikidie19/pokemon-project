import mysql from 'mysql2/promise';

// MySQL connection configuration
const mysqlConfig = {
  host: process.env.MYSQL_HOST || 'localhost',
  port: parseInt(process.env.MYSQL_PORT || '2010'),
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || 'root',
  database: process.env.MYSQL_DATABASE || 'pokemon_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
};

// Create connection pool
let pool: mysql.Pool | null = null;

export function getMySQLPool(): mysql.Pool {
  if (!pool) {
    pool = mysql.createPool(mysqlConfig);
  }
  return pool;
}

// Helper function to execute queries
export async function executeQuery<T = any>(query: string, params?: any[]): Promise<T[]> {
  const connection = getMySQLPool();
  try {
    const [results] = await connection.execute(query, params);
    return results as T[];
  } catch (error) {
    console.error('MySQL Query Error:', error);
    throw error;
  }
}

// Helper function for INSERT queries that returns insertId
export async function executeInsert(query: string, params?: any[]): Promise<number> {
  const connection = getMySQLPool();
  try {
    const [result] = await connection.execute(query, params);
    return (result as mysql.ResultSetHeader).insertId;
  } catch (error) {
    console.error('MySQL Insert Error:', error);
    throw error;
  }
}

// Helper function for transactions
export async function executeTransaction<T>(
  callback: (connection: mysql.PoolConnection) => Promise<T>
): Promise<T> {
  const connection = getMySQLPool();
  const conn = await connection.getConnection();

  try {
    await conn.beginTransaction();
    const result = await callback(conn);
    await conn.commit();
    return result;
  } catch (error) {
    await conn.rollback();
    console.error('Transaction Error:', error);
    throw error;
  } finally {
    conn.release();
  }
}

// Close pool (useful for cleanup)
export async function closeMySQLPool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}

