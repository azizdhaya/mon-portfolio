'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

// mapping des textes français vers les catégories
const categoryMapping = {
  "tous": "all",
  "automatisation": "automatisation",
  "tic/réseaux": "tic/réseaux"
};

const filterFunc = function (selectedValue) {

  // convertir le texte français en catégorie anglaise
  const category = categoryMapping[selectedValue.toLowerCase()] || selectedValue.toLowerCase();

  for (let i = 0; i < filterItems.length; i++) {

    if (category === "all") {
      filterItems[i].classList.add("active");
    } else if (category === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}

// ============================================
// CONFIGURATION EMAILJS - INSTRUCTIONS
// ============================================
// 1. Créez un compte gratuit sur https://www.emailjs.com/
// 2. Allez dans Account > API Keys et copiez votre Public Key
// 3. Allez dans Email Services et ajoutez Gmail comme service (ou utilisez le service par défaut)
//    - Notez l'ID du service (ex: service_xxxxx)
// 4. Allez dans Email Templates et créez un nouveau template avec ces variables :
//    - {{from_name}} : nom de l'expéditeur
//    - {{from_email}} : email de l'expéditeur
//    - {{message}} : message
//    - Notez l'ID du template (ex: template_xxxxx)
// 5. Remplacez les valeurs dans EMAILJS_CONFIG ci-dessous
// ============================================

// Configuration EmailJS - REMPLACEZ CES VALEURS
const EMAILJS_CONFIG = {
  publicKey: "YOUR_PUBLIC_KEY",
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID"
};

// Vérifier si EmailJS est configuré
function isEmailJSConfigured() {
  return EMAILJS_CONFIG.publicKey !== "YOUR_PUBLIC_KEY" &&
         EMAILJS_CONFIG.serviceId !== "YOUR_SERVICE_ID" &&
         EMAILJS_CONFIG.templateId !== "YOUR_TEMPLATE_ID";
}

// Initialize EmailJS
if (isEmailJSConfigured()) {
  emailjs.init(EMAILJS_CONFIG.publicKey);
}

// form submission
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Vérifier si EmailJS est configuré
  if (!isEmailJSConfigured()) {
    showNotification("Le formulaire n'est pas encore configuré. Consultez le fichier CONFIGURATION_EMAILJS.md pour les instructions détaillées.", "error");
    console.log("📧 Pour configurer EmailJS, suivez le guide : CONFIGURATION_EMAILJS.md");
    console.log("🔑 Remplacez les valeurs dans EMAILJS_CONFIG (ligne ~124) :");
    console.log("   - publicKey: votre Public Key EmailJS");
    console.log("   - serviceId: votre Service ID");
    console.log("   - templateId: votre Template ID");
    return;
  }

  // Désactiver le bouton pendant l'envoi
  formBtn.setAttribute("disabled", "");
  formBtn.innerHTML = '<ion-icon name="hourglass-outline"></ion-icon><span>Envoi en cours...</span>';

  // Récupérer les valeurs du formulaire
  const formData = {
    from_name: form.querySelector('[name="fullname"]').value,
    from_email: form.querySelector('[name="email"]').value,
    message: form.querySelector('[name="message"]').value
  };

  // Envoyer l'email via EmailJS
  emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, formData)
    .then(function() {
      // Succès
      formBtn.innerHTML = '<ion-icon name="checkmark-circle-outline"></ion-icon><span>Message envoyé !</span>';
      formBtn.style.backgroundColor = "#4caf50";
      
      // Réinitialiser le formulaire
      form.reset();
      formBtn.setAttribute("disabled", "");

      // Afficher un message de succès
      showNotification("Message envoyé avec succès !", "success");

      // Réinitialiser le bouton après 3 secondes
      setTimeout(() => {
        formBtn.innerHTML = '<ion-icon name="paper-plane"></ion-icon><span>Envoyer le message</span>';
        formBtn.style.backgroundColor = "";
      }, 3000);
    }, function(error) {
      // Erreur
      console.error("Erreur lors de l'envoi:", error);
      formBtn.innerHTML = '<ion-icon name="close-circle-outline"></ion-icon><span>Erreur, réessayer</span>';
      formBtn.style.backgroundColor = "#f44336";
      formBtn.removeAttribute("disabled");

      // Message d'erreur plus détaillé
      let errorMessage = "Erreur lors de l'envoi. Veuillez réessayer.";
      if (error.text) {
        errorMessage += ` (${error.text})`;
      }
      showNotification(errorMessage, "error");

      // Réinitialiser le bouton après 5 secondes
      setTimeout(() => {
        formBtn.innerHTML = '<ion-icon name="paper-plane"></ion-icon><span>Envoyer le message</span>';
        formBtn.style.backgroundColor = "";
      }, 5000);
    });
});

// Fonction pour afficher des notifications
function showNotification(message, type) {
  // Créer l'élément de notification
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    background-color: ${type === "success" ? "#4caf50" : "#f44336"};
    color: white;
    border-radius: 5px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 10000;
    animation: slideIn 0.3s ease-out;
  `;
  notification.textContent = message;

  // Ajouter l'animation CSS si elle n'existe pas déjà
  if (!document.getElementById("notification-style")) {
    const style = document.createElement("style");
    style.id = "notification-style";
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Ajouter la notification au body
  document.body.appendChild(notification);

  // Supprimer la notification après 5 secondes
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 5000);
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.dataset.navLink === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}