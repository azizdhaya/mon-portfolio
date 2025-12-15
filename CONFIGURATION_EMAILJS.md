# Guide de Configuration EmailJS

Ce guide vous explique étape par étape comment configurer le formulaire de contact pour qu'il envoie des emails à votre adresse Gmail (azizdhaya9@gmail.com).

## 📋 Prérequis

- Un compte Gmail (vous avez déjà : azizdhaya9@gmail.com)
- Un compte EmailJS (gratuit)

## 🚀 Étapes de Configuration

### Étape 1 : Créer un compte EmailJS

1. Allez sur [https://www.emailjs.com/](https://www.emailjs.com/)
2. Cliquez sur **"Sign Up"** (Inscription)
3. Créez un compte gratuit (vous pouvez utiliser votre compte Google)

### Étape 2 : Récupérer votre Public Key

1. Une fois connecté, allez dans **"Account"** (en haut à droite)
2. Cliquez sur **"General"** dans le menu de gauche
3. Trouvez la section **"API Keys"**
4. Copiez votre **Public Key** (ex: `AbCdEfGhIjKlMnOpQrStUvWxYz`)

### Étape 3 : Configurer Gmail comme Service Email

1. Dans le menu de gauche, cliquez sur **"Email Services"**
2. Cliquez sur **"Add New Service"**
3. Sélectionnez **"Gmail"**
4. Cliquez sur **"Connect Account"**
5. Connectez votre compte Gmail (azizdhaya9@gmail.com)
6. Autorisez EmailJS à envoyer des emails en votre nom
7. Donnez un nom à votre service (ex: "Gmail Portfolio")
8. **IMPORTANT** : Notez l'**Service ID** qui apparaît (ex: `service_abc123`)

### Étape 4 : Créer un Template d'Email

1. Dans le menu de gauche, cliquez sur **"Email Templates"**
2. Cliquez sur **"Create New Template"**
3. Configurez le template comme suit :

   **Settings (Paramètres) :**
   - **Template Name** : "Contact Portfolio" (ou un nom de votre choix)
   - **Subject** : `Nouveau message de {{from_name}}`

   **Content (Contenu) :**
   ```
   Nouveau message depuis votre portfolio

   Nom: {{from_name}}
   Email: {{from_email}}

   Message:
   {{message}}

   ---
   Ce message a été envoyé depuis le formulaire de contact de votre portfolio.
   ```

4. Dans **"To Email"**, entrez : `azizdhaya9@gmail.com`
5. Cliquez sur **"Save"**
6. **IMPORTANT** : Notez l'**Template ID** qui apparaît (ex: `template_xyz789`)

### Étape 5 : Configurer le Code JavaScript

1. Ouvrez le fichier `assets/js/script.js`
2. Trouvez la section **EMAILJS_CONFIG** (vers la ligne 124)
3. Remplacez les valeurs suivantes :

```javascript
const EMAILJS_CONFIG = {
  publicKey: "VOTRE_PUBLIC_KEY_ICI",        // Collez votre Public Key de l'étape 2
  serviceId: "VOTRE_SERVICE_ID_ICI",        // Collez votre Service ID de l'étape 3
  templateId: "VOTRE_TEMPLATE_ID_ICI"       // Collez votre Template ID de l'étape 4
};
```

**Exemple :**
```javascript
const EMAILJS_CONFIG = {
  publicKey: "AbCdEfGhIjKlMnOpQrStUvWxYz",
  serviceId: "service_abc123",
  templateId: "template_xyz789"
};
```

4. Sauvegardez le fichier

### Étape 6 : Tester le Formulaire

1. Ouvrez votre site web dans un navigateur
2. Allez sur la page **"Contact"**
3. Remplissez le formulaire avec vos informations de test
4. Cliquez sur **"Envoyer le message"**
5. Vérifiez votre boîte Gmail (azizdhaya9@gmail.com) - l'email devrait arriver dans quelques secondes

## ✅ Vérification

Si tout fonctionne correctement :
- ✅ Le bouton affiche "Message envoyé !" en vert
- ✅ Une notification de succès apparaît
- ✅ Vous recevez un email dans votre boîte Gmail

## ❌ Dépannage

### Le formulaire affiche "Le formulaire n'est pas encore configuré"
- Vérifiez que vous avez bien remplacé toutes les valeurs dans `EMAILJS_CONFIG`
- Assurez-vous qu'il n'y a pas d'espaces ou de guillemets supplémentaires

### Erreur lors de l'envoi
- Vérifiez que votre Public Key est correcte
- Vérifiez que votre Service ID est correct
- Vérifiez que votre Template ID est correct
- Vérifiez que le service Gmail est bien connecté dans EmailJS
- Vérifiez la console du navigateur (F12) pour voir les erreurs détaillées

### L'email n'arrive pas
- Vérifiez votre dossier spam/courrier indésirable
- Vérifiez que l'adresse email dans le template est correcte (azizdhaya9@gmail.com)
- Vérifiez que le service Gmail est bien autorisé dans EmailJS

## 📝 Notes Importantes

- Le plan gratuit d'EmailJS permet 200 emails par mois
- Les emails sont envoyés directement depuis votre navigateur (pas besoin de serveur)
- Votre Public Key est visible dans le code, c'est normal et sécurisé
- Ne partagez jamais votre Private Key (vous n'en avez pas besoin pour cette configuration)

## 🔗 Liens Utiles

- [Documentation EmailJS](https://www.emailjs.com/docs/)
- [Support EmailJS](https://www.emailjs.com/support/)

---

**Besoin d'aide ?** Vérifiez les commentaires dans le fichier `assets/js/script.js` pour plus d'informations.

