const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const filePath = "./tasks.json";

app.get("/tasks", (req, res) => {
    const data = fs.readFileSync(filePath);
    res.json(JSON.parse(data));
});

app.post("/tasks", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filePath));

    const newTask = {
        id: Date.now(),
        text: req.body.text
    };

    data.push(newTask);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    res.json(newTask);
});

app.delete("/tasks/:id", (req, res) => {
    let data = JSON.parse(fs.readFileSync(filePath));

    data = data.filter(task => task.id != req.params.id);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    res.json({ message: "Deleted" });
});

app.put("/tasks/:id", (req, res) => {
    let data = JSON.parse(fs.readFileSync(filePath));

    data = data.map(task => {
        if(task.id == req.params.id){
            task.text = req.body.text;
        }
        return task;
    });

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    res.json({ message: "Updated" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});