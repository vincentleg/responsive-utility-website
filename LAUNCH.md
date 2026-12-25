# Checklist de mise en ligne officielle sur responsiveutility.com

À dérouler seulement après votre validation et celle de Responsive Utility. Rien de ce qui suit n'a été exécuté : le domaine, OVH, les DNS et les emails sont intacts. Détail technique dans [DEPLOYMENT.md](DEPLOYMENT.md), informations à obtenir dans [VALIDATION.md](VALIDATION.md).

## A. Avant la bascule : décisions et contenus

- [ ] Validation visuelle du site sur https://responsive-utility-website.vercel.app (FR, EN, CES, Heat Check).
- [ ] Points bloquants de `VALIDATION.md` levés : relecture des textes par Flavie, coordonnées publiables, consentement des personnes photographiées, rôle des partenaires et autorisation des logos.
- [ ] Hébergement compatible avec un usage commercial choisi (Vercel Pro ou autre). L'offre Hobby actuelle ne convient pas au site officiel.
- [ ] Service d'envoi des formulaires choisi et adresse de réception confirmée (`CONTACT_TO_EMAIL`).
- [ ] Fusion de `phase-3-premium-optimization` dans `main` ; tag de version (par exemple `v1.0.0`).
- [ ] Liaison GitHub ↔ Vercel activée sur `main` si des déploiements automatiques sont souhaités.

## B. Préparation technique (sans impact sur le site actuel)

- [ ] Relever et sauvegarder tous les enregistrements DNS actuels chez OVH (capture et export de la zone) pour pouvoir les restaurer.
- [ ] Identifier les enregistrements liés aux emails (MX, SPF, DKIM, DMARC, autodiscover) : ils ne doivent pas être modifiés.
- [ ] Exporter la liste des URL indexées de l'ancien site (Search Console si accessible, sinon `site:responsiveutility.com`) et compléter les redirections de `vercel.json` (articles WordPress, pièces jointes, flux).
- [ ] Variables Vercel, environnement Production uniquement : `SITE_INDEXABLE=true`, `PUBLIC_SITE_URL=https://www.responsiveutility.com`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Aucune pour l'environnement Preview.
- [ ] Vérification du domaine expéditeur chez le service d'envoi (SPF/DKIM) en ajoutant des enregistrements, sans modifier les MX.
- [ ] Build de contrôle local avec `SITE_INDEXABLE=true` : robots `index, follow`, `robots.txt` ouvert, sitemap de 44 URL, canonical et hreflang sur `https://www.responsiveutility.com`.

## C. Bascule

- [ ] Ajouter dans Vercel les domaines `www.responsiveutility.com` (principal) et `responsiveutility.com` (redirection vers www).
- [ ] Si le QR code de Heat Check reste tel quel : ajouter aussi `ces.responsiveutility.com`. L'écran de fin de l'application affiche `ces.responsiveutility.com/ces/health`, qui répond aujourd'hui 403 ; une fois ce sous-domaine relié au nouveau site, la page `/ces/health/` existe. Autre option : demander à l'équipe Heat Check de pointer le QR vers `www.responsiveutility.com/ces/health/`.
- [ ] Chez OVH, modifier uniquement les enregistrements A / CNAME du site web indiqués par Vercel. Ne pas toucher MX, SPF, DKIM, DMARC.
- [ ] Redéployer en production pour prendre en compte les variables.
- [ ] Attendre le certificat HTTPS, puis vérifier `https://www.responsiveutility.com/` et `https://responsiveutility.com/` (redirection vers www).

## D. Vérifications juste après la bascule

- [ ] `npm run test:nav` et `npm run test:e2e` avec `QA_BASE=https://www.responsiveutility.com` (le test de navigation vérifie alors aussi les redirections et Heat Check).
- [ ] Pages en 200, anciennes URL en 308 vers les nouvelles, 404 propre, `/ces` vers le microsite (adresse du QR code imprimé).
- [ ] `<meta name="robots">` en `index, follow` sur le domaine officiel ; `X-Robots-Tag` absent (sauf `/ces/demo/*`).
- [ ] Formulaire de contact, questionnaire CES et formulaire investisseurs : un envoi réel de chaque, reçu à l'adresse prévue.
- [ ] Heat Check sur `/ces/demo/` et `/ces/demo/fr/` : simulation complète, bandeau, actions de fin, puis test hors connexion sur la tablette du stand (ouvrir une fois en ligne, couper le réseau, relancer).
- [ ] Emails professionnels : envoi et réception testés depuis et vers `@responsiveutility.com`.
- [ ] Lighthouse sur 5 pages clés (mobile et ordinateur), SEO attendu à 100.

## E. Référencement et suivi

- [ ] Google Search Console : propriété de domaine, soumission de `https://www.responsiveutility.com/sitemap.xml`, inspection de l'accueil FR et EN.
- [ ] Bing Webmaster Tools : import depuis Search Console ou vérification, soumission du sitemap.
- [ ] Suivi des erreurs 404 et de la couverture pendant 4 à 6 semaines ; ajout des redirections manquantes.
- [ ] Suivi des Core Web Vitals en données réelles (INP, LCP, CLS) dans Search Console ou Vercel Speed Insights.
- [ ] Mise à jour de l'adresse du site sur LinkedIn, Business France, l'UPJV, SHE Changes Climate et la fiche exposant CES.

## F. Retour arrière

- En cas de problème sur le site : « Instant Rollback » dans Vercel vers le déploiement précédent.
- En cas de problème de domaine : restaurer chez OVH les enregistrements A / CNAME sauvegardés à l'étape B ; l'ancien site redevient accessible dès la propagation.

## G. Après le CES

- [ ] `CES.mode = 'past'` dans `src/config/site.ts`, actualité de bilan, redéploiement (voir DEPLOYMENT.md, section 5).
