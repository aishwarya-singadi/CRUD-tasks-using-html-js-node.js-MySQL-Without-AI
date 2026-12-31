const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crudnodejs"
});

db.connect((err) => {
    if (err) {
        console.error("MySQL connection failed:", err.message);
    } else {
        console.log("MySQL connected");
    }
});

app.post("/register", (req, res) => {
    const { firstname, lastname, email, password } = req.body;
    const fields = [firstname, lastname, email, password];

    if (fields.some((field) => typeof field !== "string" || field.trim() === "")) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const insSql = "INSERT INTO users(firstname, lastname, email, password) VALUES (?, ?, ?, ?)";
    db.query(insSql, fields, (err) => {
        if (err) {
            console.error("Error inserting data:", err);

            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({ message: "Email already registered" });
            }

            if (["ECONNREFUSED", "PROTOCOL_CONNECTION_LOST"].includes(err.code)) {
                return res.status(503).json({ message: "Database unavailable" });
            }

            return res.status(500).json({ message: "Unable to register user" });
        }

        return res.status(201).json({ message: "User registered successfully" });
    });
});

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ message: "Invalid JSON request" });
    }

    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
