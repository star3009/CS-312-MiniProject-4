// config/pools.js
const { Pool } = require("pg");

const pool = new Pool({
  user: "estrellaperez",     // or whatever your mac username is (check with: whoami)
  host: "localhost",
  database: "blog_db",  // the name of your database from earlier
  password: "1234",          // leave blank unless you set a password
  port: 5432,
});

module.exports = pool;
