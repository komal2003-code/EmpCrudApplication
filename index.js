let express = require("express");
let app = express();
let db = require("./db"); // MySQL connection
let path = require("path");
let bodyParser = require("body-parser");

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// -------------------- Routes --------------------

// Home page
app.get("/", (req, res) => {
    res.render("nav.ejs");
});

// Add employee page
app.get("/addmp", (req, res) => {
    res.render("addmp.ejs", { msg: "" });
});

// Save new employee
app.post("/save", (req, res) => {
    let { name, email, contact } = req.body;

    db.query(
        "INSERT INTO empdata (name, email, contact) VALUES (?, ?, ?)",
        [name, email, contact],
        (err, result) => {
            if (err) {
                console.log("DB error:", err);
                return res.render("addmp.ejs", { msg: "Error adding employee" });
            }
            res.render("addmp.ejs", { msg: "Employee added successfully!" });
        }
    );
});

// View all employees
app.get("/viewemp", (req, res) => {
    db.query("SELECT * FROM empdata", (err, result) => {
        if (err) {
            console.log("DB error:", err);
            return res.render("viewemp.ejs", { data: [] });
        }
        res.render("viewemp.ejs", { data: result });
    });
});

// Delete employee by ID
app.get("/delEmpById", (req, res) => {
    let eid = parseInt(req.query.eid);
    if (isNaN(eid)) return res.send("Invalid Employee ID!");

    db.query("DELETE FROM empdata WHERE empid = ?", [eid], (err, result) => {
        if (err) {
            console.log("DB error:", err);
            return res.render("viewemp.ejs", { data: [], message: "Error deleting employee." });
        }
        res.redirect("/viewemp");
    });
});

// GET /update - load employee data in form
app.get("/update", (req, res) => {
    let eid = parseInt(req.query.eid);
    if (isNaN(eid)) return res.send("Invalid Employee ID!");

    db.query("SELECT * FROM empdata WHERE empid = ?", [eid], (err, result) => {
        if (err) return res.send("DB error: " + err);
        if (result.length === 0) return res.send("Employee not found");

        res.render("updateemp.ejs", { erecord: result[0] });
    });
});

// POST /finalupdate - update employee
app.post("/finalupdate", (req, res) => {
    let empid = parseInt(req.body.empid);
    let { name, email, contact } = req.body;

    if (isNaN(empid)) return res.send("Invalid Employee ID!");

    db.query(
        "UPDATE empdata SET name=?, email=?, contact=? WHERE empid=?",
        [name, email, contact, empid],
        (err, result) => {
            if (err) {
                console.log("Update error:", err);
                return res.render("viewemp.ejs", { data: [] });
            }
            res.redirect("/viewemp");
        }
    );
});

// AJAX search route
app.get("/search", (req, res) => {
    let searchStr = req.query.sd;
    db.query(
        "SELECT * FROM empdata WHERE name LIKE ? OR email LIKE ? OR contact LIKE ?",
        [`%${searchStr}%`, `%${searchStr}%`, `%${searchStr}%`],
        (err, result) => {
            if (err) {
                console.log("DB search error:", err);
                return res.json([]);
            }
            res.json(result);
        }
    );
});

// Start server
app.listen(3000, () => {
    console.log("Server started on port 3000");
});
