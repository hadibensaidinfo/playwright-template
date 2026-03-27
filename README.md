# Framework d’Automatisation des Tests – Playwright & Cucumber

## 📖 Présentation
Ce projet est un framework d’automatisation des tests **end-to-end (E2E)** basé sur **Playwright**, **Cucumber** et **TypeScript**.

Il utilise l’approche **BDD (Behavior Driven Development)** avec la syntaxe Gherkin, permettant d’écrire des scénarios de tests lisibles par les équipes techniques et fonctionnelles. Le framework permet d’exécuter des tests automatisés multi-navigateurs et de structurer les tests selon les bonnes pratiques d’automatisation (**Page Object Model**).

---

## 🛠 Technologies utilisées
* **Node.js** : Environnement d'exécution.
* **Playwright** : Moteur d'automatisation cross-browser.
* **Cucumber** : Framework BDD.
* **TypeScript** : Langage de programmation typé.
* **ts-node** : Pour l'exécution de TypeScript sans compilation préalable.

---

## 📋 Prérequis
Avant d’exécuter le projet, assurez-vous que les outils suivants sont installés :

* **Node.js** (version 18 ou supérieure recommandée)
* **npm**

Vérifier l'installation :
```bash
node -v
npm -v

```

---

## ⚙️ Installation

### Télécharger ou cloner le projet.
### Installer les dépendances du projet :
```bash
npm install

```

### Installer les navigateurs nécessaires pour Playwright :
```bash
npx playwright install

```

## ▶️ Exécution des tests
### Pour lancer les tests automatisés, utilisez la commande principale :
```bash
npm run test:cucumber
```
