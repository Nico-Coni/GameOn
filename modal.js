
// DOM Elements
const modalbg = document.querySelector(".bground")
const modalBtn = document.querySelectorAll(".modal-btn")
const formData = document.querySelectorAll(".formData")
const modalcross = document.querySelectorAll(".close")

// Je récupère tous les éléments du formulaire
let form = document.querySelector('form')
let localisation
let messageValidation = document.querySelector('.message-validation')
const user = {
  prenom: document.getElementById('prenom'),
  nom: document.getElementById('nom'),
  email: document.getElementById('email'),
  birthdate: document.getElementById("birthdate"),
  nbTournoi: document.getElementById('quantity'),
  btnRadio: document.querySelectorAll('input[type="radio"]'),
  condition: document.getElementById('checkbox1'),
  mailing: document.getElementById('checkbox2')
}

// Activation de la modal
function launchModal() {
  modalbg.style.display = "block";
}

// Fermeture de la modal
function closeModal() {
  modalbg.style.display = "none";
  messageValidation.style.display = "none"
}

// Appel de la fonction d'activation de la modal lorsqu'on click sur le bouton
modalBtn.forEach((btn) => btn.addEventListener("click", launchModal));

// Appel de la fonction de fermeture de la modal lorsqu'on click sur la croix 
modalcross.forEach((btn) => btn.addEventListener("click", closeModal));

// Change la barre de menu en fonction de la taille de l'écran
function editNav() {
  var x = document.getElementById("myTopnav");
  if (x.className === "topnav") {
    x.className += " responsive";
  } else {
    x.className = "topnav";
  }
}

// Rajoute une ombre rouge lorsqu'il y a une erreur sur un champ
function addShadowError(input) {
  input.classList.add("shadow-error")
}

// Retire l'ombre rouge lorsqu'il n'y a plus d'erreur
function removeShadowError(input) {
  input.classList.remove("shadow-error")
}

/**
 * Fait apparaitre le message d'erreur
 * Creer un message d'erreur dans sous l'élément du formulaire 
 * @param {string} inputId 
 * @returns {void}
 */
function addErreur(inputId, messageErreur) {
  const formElementParent = document.getElementById("form_" + inputId)
  const divErreur = document.createElement("div")
  divErreur.className = "message-erreur"
  divErreur.textContent = messageErreur
  formElementParent.appendChild(divErreur)
}

/**
 * Fait disparaitre le message d'erreur
 * Recupere une ligne de formulaire et supprime les messages d'erreur a l'interieur
 * @param {string} inputId 
 * @returns {void}
 */
function removeErreur(inputId) {
  let formLineId = "form_" + inputId
  let formLine = document.getElementById(formLineId)

  if (formLine) {
    let messageErreurs = formLine.getElementsByClassName("message-erreur")
    while (messageErreurs.length > 0) {
      messageErreurs[0].remove() // Supprime le premier élément de la collection
    }
  }
}

/**
 * Verifie le nom ou le prenom avec longeur défini
 * @param {*} input
 * @returns {boolean}
 */
function verifierLongueurTexte(input) {
  let contientEntre2et25Caracteres = new RegExp("[a-zA-Z-]{2,25}")
  const messageErreur = `Veuillez rentrer un ${input.id} assez long`
  removeErreur(input.id)
  removeShadowError(input)
  const nomValide = contientEntre2et25Caracteres.test(input.value)
  if (!nomValide) {
    addShadowError(input)
    addErreur(input.id, messageErreur)
  }
  return nomValide
}

/**
 * Fonction de vérification du champ email
 * @param {*} input 
 * @returns {boolean}
 */
function verifierEmail(input) {
  let emailRegExp = new RegExp("[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\\.[a-zA-Z0-9._-]+")
  const messageErreurEmail = `Veuillez rentrer un email valide`
  removeErreur(input.id)
  removeShadowError(input)
  const emailValide = emailRegExp.test(input.value)
  if (!emailValide) {
    addShadowError(input)
    addErreur(input.id, messageErreurEmail)
  }
  return emailValide
}

/**
 * Recuperation du bouton radio selectionné
 * @param {void}
 * @returns {boolean}
 */
function recuperationLocalisation() {
  let lieu = document.querySelectorAll('input[type="radio"]')
  const messageErreur = "Vous devez choisir une option."
  removeErreur("localisation")
  for (let i = 0; i < lieu.length; i++) {
    if (lieu[i].checked) {
      localisation = lieu[i].value
      return true
    }
  }
  addErreur("localisation", messageErreur)
  return false
}

/**
 * Recuperation de la checkbox selectionné
 * @param {void}
 * @returns {boolean}
 */
function conditionChecked() {
  const messageErreur = "Vous devez vérifier que vous acceptez les termes et conditions."
  removeErreur("condition")
  if (user.condition.checked === true) {
    return true
  } else {
    addErreur("condition", messageErreur)
    return false
  }
}

/**
 * Masque le formulaire puis fait apparaitre le message de confirmation
 */
function afficherMessageValidation() {
  closeModal()
  messageValidation.style.display = "flex";
}

/**
 * Si le formulaire est valide, alors j'affiche le message de comfirmation
 * @param {boolean} formulaireValide
 * @returns {void} 
*/
function submitValide(formulaireValide) {
  if (formulaireValide === true) {
    console.log(user.prenom.value)
    console.log(user.nom.value)
    console.log(user.email.value)
    console.log(user.birthdate.value)
    console.log(user.nbTournoi.value)
    console.log(localisation)
    console.log(user.condition.checked)
    console.log(user.mailing.checked)
    afficherMessageValidation()
    form.reset()
  }
}

// Test de la longueur du prénom au changement
user.prenom.addEventListener("change", () => {
  verifierLongueurTexte(user.prenom)
})
// Test de la longueur du nom au changement
user.nom.addEventListener("change", () => {
  verifierLongueurTexte(user.nom)
})
// Test de la longueur de l'email au changement
user.email.addEventListener("change", () => {
  verifierEmail(user.email)
})

// Annulation du comportement par defaut
// Je verifie que toutes mes lignes du formulaires sont valides
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formulaireValide = verifierLongueurTexte(user.prenom)
    && verifierLongueurTexte(user.nom)
    && verifierEmail(user.email)
    && recuperationLocalisation()
    && conditionChecked();
  submitValide(formulaireValide)
})
