let mysql = require("mysql");

let conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "julyjava"
});

conn.connect((err) => {
    if (err) {
        console.log("Database connection failed", err);
    } else {
        console.log("Database is connected");
    }
});

module.exports = conn;
