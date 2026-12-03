// Script du site - Hana Hmani
// (inclus à la fin de chaque page)


// ===== Menu sur téléphone =====
// Sur petit écran le menu a une hauteur de 0px (voir le CSS),
// le bouton "Menu" l'ouvre et le ferme.

var menuOuvert = false;

function basculerMenu() {
    var menu = document.getElementById("menu");
    var bouton = document.getElementById("boutonMenu");

    if (menuOuvert == false) {
        menu.style.height = "auto";
        bouton.value = "Fermer";
        menuOuvert = true;
    } else {
        menu.style.height = "0px";
        bouton.value = "Menu";
        menuOuvert = false;
    }
}

var boutonMenu = document.getElementById("boutonMenu");
if (boutonMenu != null) {
    boutonMenu.addEventListener("click", basculerMenu);
}


// ===== Détails des projets (page matieres.html) =====
// numero = 1 ou 2 -> on récupère "details1", "boutonDetails1", ...

function basculerDetails(numero) {
    var zone = document.getElementById("details" + numero);
    var bouton = document.getElementById("boutonDetails" + numero);

    if (bouton.value == "Voir les fonctionnalités") {
        zone.style.height = "auto";
        bouton.value = "Masquer les fonctionnalités";
    } else {
        zone.style.height = "0px";
        bouton.value = "Voir les fonctionnalités";
    }
}


// ===== Quiz (page quiz.html) =====
// chaque question = un groupe de boutons radio (name="q1" ... "q10")

var reponsesQuiz = [
    { nom: "q1",  bonne: "a", texte: "HTML signifie HyperText Markup Language." },
    { nom: "q2",  bonne: "c", texte: "Le titre le plus important s'écrit avec la balise <h1>." },
    { nom: "q3",  bonne: "b", texte: "Une image s'insère avec la balise <img>." },
    { nom: "q4",  bonne: "d", texte: "target=\"_blank\" ouvre un lien dans un nouvel onglet." },
    { nom: "q5",  bonne: "a", texte: "Les balises sémantiques sont header, nav, section, article, aside et footer." },
    { nom: "q6",  bonne: "b", texte: "CSS signifie Cascading Style Sheets." },
    { nom: "q7",  bonne: "c", texte: "La couleur du texte se change avec la propriété color." },
    { nom: "q8",  bonne: "a", texte: "Le sélecteur #menu cible l'élément dont l'id est menu." },
    { nom: "q9",  bonne: "d", texte: "document.getElementById() retourne l'élément ayant l'id indiqué." },
    { nom: "q10", bonne: "b", texte: "L'événement onclick se déclenche au clic sur un élément." }
];

// renvoie la valeur cochée d'un groupe radio ("" si rien n'est coché)
function valeurCochee(nomGroupe) {
    var groupe = document.formQuiz[nomGroupe];
    var valeur = "";

    for (var j = 0; j < groupe.length; j++) {
        if (groupe[j].checked == true) {
            valeur = groupe[j].value;
        }
    }
    return valeur;
}

function corrigerQuiz() {
    var score = 0;
    var sansReponse = 0;
    var correction = "";

    // combien de questions sans réponse ?
    for (var i = 0; i < reponsesQuiz.length; i++) {
        if (valeurCochee(reponsesQuiz[i].nom) == "") {
            sansReponse++;
        }
    }

    if (sansReponse > 0) {
        var continuer = confirm("Vous n'avez pas répondu à " + sansReponse +
                                " question(s).\nVoulez-vous quand même valider ?");
        if (continuer == false) {
            return;
        }
    }

    // correction
    for (var k = 0; k < reponsesQuiz.length; k++) {
        var question = reponsesQuiz[k];
        var choix = valeurCochee(question.nom);
        var cadre = document.getElementById("bloc" + question.nom);

        if (choix == question.bonne) {
            score++;
            cadre.style.backgroundColor = "#EAF4EC";
            cadre.style.borderLeftColor = "#3C8A52";
            correction = correction + "Question " + (k + 1) + " : correcte. " + question.texte + "\n";
        } else {
            cadre.style.backgroundColor = "#FBECEA";
            cadre.style.borderLeftColor = "#B5473A";
            correction = correction + "Question " + (k + 1) + " : à revoir. " + question.texte + "\n";
        }
    }

    // 10 questions -> 2 points par bonne réponse
    var note = score * 2;

    document.getElementById("zoneNote").value = "Votre note : " + note + " / 20  (" +
                                                score + " bonnes réponses sur " +
                                                reponsesQuiz.length + ")";
    document.getElementById("resultat").value = correction;

    alert("Quiz terminé ! Votre note est de " + note + " / 20.");
}

// remet les couleurs de départ
function recommencerQuiz() {
    for (var i = 0; i < reponsesQuiz.length; i++) {
        var cadre = document.getElementById("bloc" + reponsesQuiz[i].nom);
        cadre.style.backgroundColor = "#FFFFFF";
        cadre.style.borderLeftColor = "#D9DFDB";
    }
}


// ===== Formulaire de contact (page contact.html) =====
// appelée par onsubmit="return verifierContact()"
// si la fonction renvoie false, le message n'est pas envoyé

function verifierContact() {
    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var sujet = document.getElementById("sujet").value;
    var message = document.getElementById("message").value;

    if (nom.length < 3) {
        alert("Merci d'indiquer votre nom complet (au moins 3 caractères).");
        return false;
    }

    if (email.length == 0) {
        alert("Merci d'indiquer votre adresse e-mail.");
        return false;
    }

    if (sujet.length == 0) {
        alert("Merci d'indiquer le sujet de votre message.");
        return false;
    }

    if (message.length < 10) {
        alert("Votre message est trop court (au moins 10 caractères).");
        return false;
    }

    return confirm("Merci " + nom + " !\nVotre messagerie va s'ouvrir pour envoyer le message. Continuer ?");
}
