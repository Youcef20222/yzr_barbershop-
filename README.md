# YZR Barbershop31

Site de réservation bilingue pour le salon du 338 Kendra St à Moncton. La formule configurée prévoit le paiement en espèces au salon. Les créneaux durent 30 minutes et sont calculés selon l’heure de Moncton. L’horaire de départ est de 8 h 30 à 18 h, du mardi au dimanche.

## Démonstration sur ton ordinateur

Installe Node.js **24 ou supérieur**, ouvre ce dossier dans VS Code, puis lance dans le terminal.

```bash
npm run dev
```

Ouvre [le site local](http://127.0.0.1:3000/) ou [l’espace propriétaire](http://127.0.0.1:3000/gestion). Les deux vues utilisent la même base de données locale. Pour tester le parcours, choisis le service, la date, le créneau et le canal de confirmation. Utilise un nom et des coordonnées fictifs, puis approuve la demande dans l’espace propriétaire. En mode démo, les messages sont simulés par défaut. Pour ouvrir le tableau de bord, copie d’abord le **code d’accès de démonstration** affiché au démarrage dans le terminal. Après avoir cliqué sur **Continuer**, copie le **code de vérification à six chiffres** que le terminal vient d’afficher.

### Tester avec de vrais courriels

1. Crée une clé API d’envoi dans [Resend](https://resend.com/api-keys). Utilise la même adresse pour ton compte Resend et pour la réception du test. Avec l’expéditeur de test, Resend limite les envois à l’adresse de ton compte. [Règles d’envoi de test](https://resend.com/docs/api-reference/errors).
2. Dans ton Codespace, ouvre ou crée le fichier `.env` à la racine du projet. Ajoute les trois lignes suivantes en remplaçant les exemples par ton adresse et ta clé. Git ignore ce fichier.

```dotenv
DEMO_EMAIL_RECIPIENT=ton-adresse@exemple.com
RESEND_API_KEY=re_ta_cle
MAIL_FROM=onboarding@resend.dev
```

3. Relance `npm run dev` et ouvre l’adresse du port **3000**. Garde le port **Private** pour une démonstration sur ton téléphone. Fais une nouvelle réservation avec un nom fictif et choisis **Courriel**, puis saisis ton adresse de test.
4. Ouvre **Espace propriétaire** et entre le code d’accès affiché dans le terminal. Le code de vérification est envoyé à ta boîte de test. Approuve la nouvelle demande pour recevoir le courriel de confirmation et vérifier son lien de suivi.

Les SMS restent simulés. Pour revenir à la simulation des courriels, retire `DEMO_EMAIL_RECIPIENT` de `.env` et redémarre le serveur.

### Mise à jour dans un Codespace existant

Arrête le serveur avec **Ctrl+C**. Téléverse cette nouvelle archive à la racine du dépôt sous le nom `yzr-barbershop31.zip`, puis exécute les commandes. La copie remplace les fichiers sources précédents et conserve les données de démo dans `.data/`.

```bash
cd "$(git rev-parse --show-toplevel)"
yzr_update="$(mktemp -d)"
unzip -q yzr-barbershop31.zip -d "$yzr_update" &&
  cp -a "$yzr_update/yzr-barbershop31/." . &&
  mv yzr-barbershop31.zip "$yzr_update/" &&
  npm test && npm run dev
```

Dans **Ports**, ouvre le port 3000 en gardant sa visibilité **Private**.

```bash
npm test
npm run build
```

JavaScript, CSS et HTML sont dans `public/`. Les tarifs et règles de réservation sont dans `server/app.js`. Les migrations de la base se trouvent dans `drizzle/`. `npm run build` produit le Worker dans `dist/server/index.js`.

## Guide du propriétaire

1. Ouvre **Espace propriétaire**, saisis le code d’accès fourni lors de la mise en ligne, puis le code de vérification à six chiffres reçu par courriel. Ouvre ensuite **Rendez-vous**.
2. Approuve ou refuse les demandes. Si tu refuses, écris un motif. Le client reçoit la décision par SMS ou par courriel selon son choix et retrouve le motif sur sa page de suivi. Dans la liste, « Acceptée par le fournisseur » indique que le fournisseur a pris le message en charge. Si l’envoi échoue, clique sur **Réessayer l’envoi**.
3. Dans **Confirmés aujourd’hui**, retrouve les rendez-vous confirmés pour la date courante à Moncton, triés par heure. Le tableau affiche aussi le nom du client et la prestation.
4. Pour une réservation prise au salon ou par téléphone, clique sur **Ajouter un rendez-vous**. Tu peux déplacer ou annuler un rendez-vous existant. Choisis **Retirer de la liste** après une annulation ou un refus si tu veux la masquer dans ton tableau de bord. Le statut reste accessible via le lien de suivi.
5. Dans **Disponibilités**, ajuste tes heures hebdomadaires ou ajoute une exception pour une date précise. Coche **Fermé** pour bloquer la journée. Les rendez-vous déjà inscrits restent visibles et peuvent être déplacés ou annulés individuellement.
6. Encaisse en espèces au salon. L’espace propriétaire affiche le prix de la prestation. Il ne comptabilise pas les espèces remises.

## Dépôt GitHub privé après l’acompte

Sur GitHub, crée un dépôt **Private** vide nommé `yzr-barbershop31`, sans README ajouté par GitHub. Puis, depuis ce dossier, remplace `TON-COMPTE` par ton identifiant GitHub.

```bash
git init -b main
git add .
git status
git commit -m "Créer le site de réservation YZR Barbershop31"
git remote add origin https://github.com/TON-COMPTE/yzr-barbershop31.git
git push -u origin main
```

Le fichier `.gitignore` exclut les secrets locaux, la base de démonstration et les fichiers de build. [Documentation GitHub](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github).

## Hébergement après l’acompte

1. Dans le compte Cloudflare du salon, crée une base D1 avec `npx wrangler d1 create yzr-barbershop31`. Renseigne son identifiant dans `wrangler.jsonc`, puis applique le schéma avec `npx wrangler d1 migrations apply yzr-barbershop31 --remote`. [Migrations D1](https://developers.cloudflare.com/d1/reference/migrations/).
2. Fixe `PUBLIC_ORIGIN` à l’origine HTTPS exacte du futur site, sans barre finale. Génère un code propriétaire aléatoire (minimum 32 caractères), transmet-le au propriétaire par un canal privé et stocke-le par `npx wrangler secret put OWNER_PASSCODE`. Le réglage `DEMO_MODE` est réservé au serveur local.
3. Configure les expéditeurs SMS et courriel du salon. Pour Resend, ajoute `RESEND_API_KEY` comme secret, configure `MAIL_FROM` avec l’expéditeur autorisé et renseigne `OWNER_EMAIL` avec l’adresse du propriétaire. Le code de vérification part uniquement à cette adresse et expire après dix minutes. Pour Twilio, ajoute `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` et `TWILIO_MESSAGING_SERVICE_SID`. Stocke les jetons comme secrets. Les canaux configurés apparaissent dans le formulaire. [Resend](https://resend.com/docs/api-reference/emails/send-email) · [Twilio](https://www.twilio.com/docs/messaging/api/message-resource).
4. Compile et déploie avec `npm run build` puis `npx wrangler deploy`. Avec `BOOKINGS_ENABLED` à `0`, le public ne peut pas soumettre de demande et le propriétaire peut créer ses rendez-vous de test depuis son tableau de bord. Vérifie la connexion, le canal SMS et le courriel avec les coordonnées de test du salon. Annule et retire les rendez-vous de test avant l’ouverture.
5. Confirme les heures du salon et règle `BOOKINGS_ENABLED` à `1` dans `wrangler.jsonc` avant de redéployer. Vérifie une demande client de bout en bout sur le domaine définitif. [Configuration Wrangler](https://developers.cloudflare.com/workers/wrangler/configuration/).

### Paiement en ligne facultatif

Laisse `PAYMENT_MODE` à `none` pour les espèces. Si le salon décide plus tard d’offrir le paiement en ligne, utilise `optional`, `required` ou `deposit` et renseigne `DEPOSIT_CENTS` pour un acompte. Configure alors `STRIPE_SECRET_KEY` et `STRIPE_WEBHOOK_SECRET` comme secrets. L’URL du webhook est `PUBLIC_ORIGIN/api/stripe/webhook`. Souscris à `checkout.session.completed` et `checkout.session.async_payment_succeeded`. Les clients accèdent au paiement sécurisé depuis leur lien de suivi après approbation. En cas d’annulation, le propriétaire effectue tout remboursement dû depuis Stripe. Valide d’abord le parcours en mode test Stripe avec les clés correspondantes. [Documentation Stripe Checkout](https://docs.stripe.com/api/checkout/sessions/create) · [Vérification du paiement](https://docs.stripe.com/checkout/fulfillment).

## Vérifications effectuées

La suite locale vérifie les horaires, les demandes simultanées, les actions du propriétaire, les exceptions de disponibilité, la connexion propriétaire en deux étapes, les motifs de refus, les requêtes envoyées via un proxy Codespaces et les intégrations SMS, courriel et Stripe avec des réponses simulées. Le déploiement et la livraison réelle des messages doivent être vérifiés avec les comptes du salon.
