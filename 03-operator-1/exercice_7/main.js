// Exercice 7
// Écrivez votre code ici
// 1. Créer une variable ageEnfant et lui assigner une valeur.
let ageEnfant = 10;

// 2. Créer une variable agePère et lui assigner une valeur qui soit le double de l'âge de l'Enfant.
// Calcul: 10 * 2 = 20
let agePere = ageEnfant * 2;

// 3. Créer une variable ageMère et lui assigner une valeur qui correspond à l'âge du Père moins 5.
// Calcul: 20 - 5 = 15
let ageMere = agePere - 5;

// 4. Créer une variable ageGrandPère et lui assigner une valeur qui soit le double de l'âge de la Mère plus la moitie de l'age de l'enfant.
// Calcul: (15 * 2) + (10 / 2) = 30 + 5 = 35
let ageGrandPere = (ageMere * 2) + (ageEnfant / 2);

// 5. Créer une variable ageOncle et lui assigner une valeur qui soit l'âge du père plus 10.
// Calcul: 20 + 10 = 30
let ageOncle = agePere + 10;


// Affichage des résultats (non obligatoire selon l'énoncé, mais utile pour la vérification)
console.log(ageEnfant); // 10
console.log(agePere);       // 20
console.log(ageMere);       // 15
console.log(ageGrandPere); // 35
console.log(ageOncle);     // 30