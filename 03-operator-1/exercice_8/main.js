// Exercice 8
// Écrivez votre code ici
// Déclaration initiale des variables

// 1. Attribuer la valeur 500 à la variable salaireMensuel.
let salaireMensuel = 500;

// 5. Initialisation de autresDepenses
let autresDepenses = 50;

// ------------------------------------------
// Calcul des dépenses
// ------------------------------------------

// 2. Calculer la valeur de loyer en prenant 30% de salaireMensuel.
// Calcul : 500 * 0.30 = 150
let loyer = salaireMensuel * 0.30;

// 3. Calculer la valeur de nourriture en prenant 20% de salaireMensuel.
// Calcul : 500 * 0.20 = 100
let nourriture = salaireMensuel * 0.20;

// 4. Calculer la valeur de transport en prenant 10% de salaireMensuel.
// Calcul : 500 * 0.10 = 50
let transport = salaireMensuel * 0.10;

// 5. (Suite) Ajouter 25 à la variable autresDepenses.
// Calcul : 50 + 25 = 75
autresDepenses = autresDepenses + 25; 
// Une autre syntaxe courante est : autresDepenses += 25;

// ------------------------------------------
// Calcul du total et du reste
// ------------------------------------------

// 6. Calculer la somme des dépenses et l'attribuer à totalDepenses.
// Calcul : 150 + 100 + 50 + 75 = 375
let totalDepenses = loyer + nourriture + transport + autresDepenses;

// 7. Calculer le reste (salaireMensuel - totalDepenses) et l'attribuer à la variable reste.
// Calcul : 500 - 375 = 125
let reste = salaireMensuel - totalDepenses;


// Affichage des résultats (pour votre vérification personnelle)
console.log(`Salaire Mensuel: ${salaireMensuel}`);
console.log("--------------------");
console.log(`Total Dépenses: ${totalDepenses}`);
console.log(`Reste à vivre: ${reste}`);