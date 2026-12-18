const path = require('path');
const mysql = require('mysql2/promise.js');

require('dotenv').config({ path: path.join(__dirname, '../../Security/.env') });


const database = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: 'studentdashboard',
});



module.exports = database;