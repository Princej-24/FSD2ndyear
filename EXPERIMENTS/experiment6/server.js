import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// HOME ROUTE
app.get('/', (req, res) => {

    fs.readFile(
        path.join(__dirname, 'public', 'index.html'),
        'utf8',
        (err, data) => {

            if (err) {
                return res.status(500).send("Error loading Home Page");
            }

            res.send(data);
        }
    );
});

// ABOUT ROUTE
app.get('/about', (req, res) => {

    fs.readFile(
        path.join(__dirname, 'public', 'about.html'),
        'utf8',
        (err, data) => {

            if (err) {
                return res.status(500).send("Error loading About Page");
            }

            res.send(data);
        }
    );
});

// CONTACT ROUTE
app.get('/contact', (req, res) => {

    fs.readFile(
        path.join(__dirname, 'public', 'contact.html'),
        'utf8',
        (err, data) => {

            if (err) {
                return res.status(500).send("Error loading Contact Page");
            }

            res.send(data);
        }
    );
});

// START SERVER
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
