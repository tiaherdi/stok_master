const db = require('../db');
async function createUser({ email, password_hash, name }) {
const res = await db.query(
'INSERT INTO users (email, password_hash, name) VALUES ($1,$2,$3) RETURNING id,email,name',
[email, password_hash, name]
);
return res.rows[0];
}
async function findByEmail(email) {
const res = await db.query('SELECT * FROM users WHERE email=$1', [email]);
return res.rows[0];
}
module.exports = { createUser, findByEmail };
