const express = require('express')

// Appel de la fonction expresss() pour creer une instance de notre application
// La variable app represente notre serveur web
const app = express()

// indique sur quel port le serveur ecoute les requetes envoyees par les clients
const port = 3000

// Definit la route GET '/'
app.get('/', (req, res) => {
    // Le corps de la fonction / Renvoie une chaine de caractere au navigateur
    res.send('Hello, Express2')
})

// Demarre le serveur
app.listen(port, () => {
    console.log(`Serveur demarre sur http://localhost:${port}`)
})