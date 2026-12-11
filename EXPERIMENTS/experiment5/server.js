import express from 'express';

const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Prince" },
    { id: 2, name: "Rahul" }
];

// GET
app.get('/students', (req, res) => {
    res.json(students);
});

// POST
app.post('/students', (req, res) => {
    const newStudent = {
        id: Date.now(),
        name: req.body.name
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
});

// PUT
app.put('/students/:id', (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).send("Student not found");
    }

    student.name = req.body.name;

    res.json(student);
});

// DELETE
app.delete('/students/:id', (req, res) => {
    students = students.filter(
        s => s.id !== Number(req.params.id)
    );

    res.json({
        message: "Student deleted successfully"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
