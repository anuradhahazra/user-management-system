const db = require("../config/db");

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, changes: this.changes });
    });
  });

const getQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });

const allQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });

const findAllUsers = async ({ search, sortBy, sortOrder, limit, offset }) => {
  const whereClauses = [];
  const params = [];

  if (search) {
    whereClauses.push("(name LIKE ? OR email LIKE ?)");
    params.push(`%${search}%`, `%${search}%`);
  }

  const whereSQL = whereClauses.length ? `WHERE ${whereClauses.join(" AND ")}` : "";
  const listSQL = `
    SELECT id, name, email, created_at
    FROM users
    ${whereSQL}
    ORDER BY ${sortBy} ${sortOrder}
    LIMIT ? OFFSET ?
  `;
  const countSQL = `SELECT COUNT(*) as total FROM users ${whereSQL}`;

  const listParams = [...params, limit, offset];
  const [users, totalResult] = await Promise.all([
    allQuery(listSQL, listParams),
    getQuery(countSQL, params),
  ]);

  return { users, total: totalResult?.total || 0 };
};

const findUserById = async (id) => {
  return getQuery("SELECT id, name, email, created_at FROM users WHERE id = ?", [id]);
};

const findUserByEmail = async (email) => {
  return getQuery("SELECT id, name, email, created_at FROM users WHERE email = ?", [email]);
};

const createUser = async ({ name, email }) => {
  const result = await runQuery("INSERT INTO users (name, email) VALUES (?, ?)", [name, email]);
  return findUserById(result.id);
};

const updateUser = async (id, { name, email }) => {
  await runQuery("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, id]);
  return findUserById(id);
};

const deleteUser = async (id) => {
  return runQuery("DELETE FROM users WHERE id = ?", [id]);
};

module.exports = {
  findAllUsers,
  findUserById,
  findUserByEmail,
  createUser,
  updateUser,
  deleteUser,
};
