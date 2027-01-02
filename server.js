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
}).promise();

async function connectToDatabase() {
    try {
        await db.connect();
        console.log("MySQL connected");
    } catch (error) {
        console.error("MySQL connection failed:", error.message);
    }
}

connectToDatabase();

app.post("/register", async (req, res) => {
    try {
        const { firstname, lastname, email, password } = req.body;
        const fields = [firstname, lastname, email, password];

        if (fields.some((field) => typeof field !== "string" || field.trim() === "")) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const sql = "INSERT INTO users(firstname, lastname, email, password) VALUES (?, ?, ?, ?)";
        await db.query(sql, fields);

        return res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        console.error("Error inserting data:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ message: "Email already registered" });
        }

        return res.status(500).json({ message: "Unable to register user" });
    }
});

app.get("/users", async (req, res) => {
    try {
        const [users] = await db.query(
            "SELECT id, firstname, lastname, email FROM users ORDER BY id"
        );
        return res.status(200).json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        return res.status(500).json({ message: "Unable to fetch users" });
    }
});

app.put("/users/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { firstname, lastname, email, password } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid user id" });
        }

        if (
            typeof firstname !== "string" ||
            typeof lastname !== "string" ||
            typeof email !== "string" ||
            firstname.trim() === "" ||
            lastname.trim() === "" ||
            email.trim() === ""
        ) {
            return res.status(400).json({ message: "Firstname, lastname, and email are required" });
        }

        let sql;
        let values;

        if (typeof password === "string" && password.trim() !== "") {
            sql = "UPDATE users SET firstname = ?, lastname = ?, email = ?, password = ? WHERE id = ?";
            values = [firstname.trim(), lastname.trim(), email.trim(), password, id];
        } else {
            sql = "UPDATE users SET firstname = ?, lastname = ?, email = ? WHERE id = ?";
            values = [firstname.trim(), lastname.trim(), email.trim(), id];
        }

        const [result] = await db.query(sql, values);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({ message: "User updated successfully" });
    } catch (error) {
        console.error("Error updating user:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ message: "Email already registered" });
        }

        return res.status(500).json({ message: "Unable to update user" });
    }
});

app.delete("/users/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid user id" });
        }

        const [result] = await db.query("DELETE FROM users WHERE id = ?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Error deleting user:", error);
        return res.status(500).json({ message: "Unable to delete user" });
    }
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
