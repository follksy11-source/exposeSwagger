const express = require("express");
const fs = require("fs");
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const swaggerSpect = require("./swagger");

const app = express();
app.use(express.json());

const DATA_PATH = path.join(__dirname, "database.json");

//lire les donnée dans la base
const readData = () => {
  const data = fs.readFileSync(DATA_PATH);
  return JSON.parse(data);
};

//ecrire les donnée
const writeData = (data) => {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
};

/**
 * @swagger
 * /books:
 *    get:
 *      summary: Récuperer tout les livre
 *      responses:
 *        200:
 *          description: Liste des Utilisateurs
 */
app.get("/books", (req, res) => {
  const books = readData();
  res.status(200).json({ message: "liste des utilisateur", ...books });
});

/**
 * @swagger
 * /books:
 *    post:
 *      summary: Créer un nouveau livre
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                id:
 *                  type: integer
 *                title:
 *                  type: string
 *                author:
 *                  type: string
 *      responses:
 *        201:
 *          description: Livre créer
 */
app.post("/books", (req, res) => {
  const books = readData();
  const newBook = {
    id: req.body.id,
    title: req.body.title,
    author: req.body.author,
  };
  books.push(newBook);
  writeData(books);
  res.status(201).json({ message: "Livre créer avec succes", ...newBook });
});

/**
 * @swagger
 * /books/{id}:
 *    put:
 *      summary: Mettre a jour un livre
 *      parameters:
 *        - in: path
 *          name: id
 *          required: true
 *          schema:
 *            type: integer
 *      requestBody:
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                title:
 *                  type: string
 *                author:
 *                  type: string
 *      responses:
 *        200:
 *          description: Livre modifié
 */
app.put("/books/:id", (req, res) => {
  const books = readData();
  const id = parseInt(req.params.id);
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) return res.status(404).json({ messge: "Livre non trouvé" });
  books[index] = { ...books[index], ...req.body };
  writeData(books);
  res.status(200).json("livre modifié avec succes");
});

/**
 * @swagger
 * /books/{id}:
 *    delete:
 *      summary: suprimer un livre
 *      parameters:
 *        - in: path
 *          name: id
 *          required: true
 *          schema:
 *            type: integer
 *      responses:
 *        200:
 *          description: Livre suprimé
 */
app.delete("/books/:id", (req, res) => {
  const books = readData();
  const id = parseInt(req.params.id);

  const filterBook = books.filter((book) => book.id !== id);
  writeData(filterBook);
  res.status(200).json({ message: "Livre suprimé avec succes", ...readData() });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpect));
app.listen(3000, () => {
  console.log("server running on http://localhost:3000");
});
