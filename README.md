# API de jestion de bibliotheque
API REST simple permetant de gerer les livre(CRUD) dans une bibliotheque

---

## Installation du projet:
Pour installer ce project il suffit d'executer la commande :
```bash
npm install
```
Assurez que le package JSON est present et contient des dependances
[Documentation npm](https://www.npmjs.com/)
Comment lancer le project? executer:
```bash
npm run dev
```
## Route et fonctionnalité
### GET/books
Retourne la liste des livres.
### POST/books
Permet d'ajouter des livre dans la bibliotheque.
Exemple de body:
```json
{
  "id":1,
  "title":"Le document",
  "author":"L'auteur"
}
```
### PUT/books/:id
Permet de modifier un livre
### DELETE/books/:id
Pour suprimer un livre
