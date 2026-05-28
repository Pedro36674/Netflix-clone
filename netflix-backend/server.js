const express = require("express");
const cors = require("cors");
const movies = require("./data/movies");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API DevFlix funcionando 🚀");
});

app.get("/movies", (req, res) => {
  res.json(movies);
});

app.get("/featured", (req, res) => {
  const featuredMovie = movies.find(
    (movie) => movie.featured === true
  );

  res.json(featuredMovie);
});

app.get("/movies/:id", (req, res) => {
  const id = Number(req.params.id);

  const movie = movies.find(
    (item) => item.id === id
  );

  if (!movie) {
    return res.status(404).json({
      message: "Filme não encontrado"
    });
  }

  res.json(movie);
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (
    email === "user@devflix.com" &&
    password === "123456"
  ) {
    return res.json({
      success: true,
      message: "Login realizado com sucesso",
      user: {
        name: "Usuário DevFlix",
        email: email
      }
    });
  }

  res.status(401).json({
    success: false,
    message: "Email ou senha inválidos"
  });
});

app.listen(3000, () => {
  console.log(
    "Servidor rodando em http://localhost:3000"
  );
});