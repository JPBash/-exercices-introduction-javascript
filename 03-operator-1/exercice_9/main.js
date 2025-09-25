// Exercice 9
// Écrivez votre code ici
// Déclaration des valeurs du patrimoine en CDF
// ------------------------------------------
const MAISON = 60_000_000;
const TERRAINS = 40_000_000;
const LIQUIDITES = 20_000_000;

// Calcul de l'héritage total
const HERITAGE_TOTAL = MAISON + TERRAINS + LIQUIDITES; // 120,000,000 CDF

// ------------------------------------------
// 1. Détermination des montants pour chaque catégorie
// ------------------------------------------

// Première catégorie (Enfants et Représentés) : 75%
const PART_CAT_1 = HERITAGE_TOTAL * 0.75; // 120,000,000 * 0.75 = 90,000,000 CDF

// Deuxième catégorie (Conjoint et Frères/Sœurs) : 25%
const PART_CAT_2 = HERITAGE_TOTAL * 0.25; // 120,000,000 * 0.25 = 30,000,000 CDF


// ------------------------------------------
// 2. Calcul des parts individuelles (Première Catégorie - 75%)
// ------------------------------------------

// 3 parts égales (Paul, Marie, Alain représenté)
const PART_ENFANT_BASE = PART_CAT_1 / 3; // 90,000,000 / 3 = 30,000,000 CDF

// 1. Part de Paul (1/3 de Cat. 1)
let partPaul = PART_ENFANT_BASE;

// 2. Part de Marie (1/3 de Cat. 1)
let partMarie = PART_ENFANT_BASE;

// 3. Part d'Alain (représenté) : 1/3 de Cat. 1, à partager entre Éric et Claire

// 3a. Part d'Éric (1/2 de la part d'Alain)
let partEric = PART_ENFANT_BASE / 2; // 30,000,000 / 2 = 15,000,000 CDF

// 3b. Part de Claire (1/2 de la part d'Alain)
let partClaire = PART_ENFANT_BASE / 2; // 30,000,000 / 2 = 15,000,000 CDF


// ------------------------------------------
// 3. Calcul des parts individuelles (Deuxième Catégorie - 25%)
// ------------------------------------------

// 3 parts égales (Mme MUKUNA, Joseph, Sarah)
const PART_CONJOINT_FRERE_BASE = PART_CAT_2 / 3; // 30,000,000 / 3 = 10,000,000 CDF

// 4. Part de Madame MUKUNA (1/3 de Cat. 2)
let partMmeMukuna = PART_CONJOINT_FRERE_BASE;

// 5. Part de Joseph (1/3 de Cat. 2)
let partJoseph = PART_CONJOINT_FRERE_BASE;

// 6. Part de Sarah (1/3 de Cat. 2)
let partSarah = PART_CONJOINT_FRERE_BASE;


// ------------------------------------------
// 4. Affichage des résultats (Tâches finales)
// ------------------------------------------

console.log(`Montant total de l'héritage: ${HERITAGE_TOTAL.toLocaleString('fr-CD')} CDF`);
console.log("\n--- Répartition des parts (75% pour Catégorie 1) ---");

console.log(`Part de Paul (enfant): ${partPaul.toLocaleString('fr-CD')} CDF`);
console.log(`Part de Marie (enfant): ${partMarie.toLocaleString('fr-CD')} CDF`);
console.log(`Part d'Éric (petit-enfant): ${partEric.toLocaleString('fr-CD')} CDF`);
console.log(`Part de Claire (petit-enfant): ${partClaire.toLocaleString('fr-CD')} CDF`);

console.log("\n--- Répartition des parts (25% pour Catégorie 2) ---");

console.log(`Part de Madame MUKUNA (conjoint): ${partMmeMukuna.toLocaleString('fr-CD')} CDF`);
console.log(`Part de Joseph (frère): ${partJoseph.toLocaleString('fr-CD')} CDF`);
console.log(`Part de Sarah (nièce): ${partSarah.toLocaleString('fr-CD')} CDF`);
