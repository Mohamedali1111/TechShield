const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '',
    waitForConnections: true,
    connectionLimit: 1000, // Set a high number for "unlimited" connections
    queueLimit: 0,
    multipleStatements: true,  // Number of connections

});




// Export pool to use in other files
module.exports = pool.promise();
