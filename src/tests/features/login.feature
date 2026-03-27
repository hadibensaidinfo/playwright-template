Feature: Connexion utilisateur

  @SmokeTest
  Scenario: Me connecter avec un email et un mot de passe
    Given je suis sur la page de connexion
    When je saisie mon email "standard_user"
    And je saisie mon mot de passe "secret_sauce"
    And je clique sur le bouton de connexion
    Then je devrais être redirigé vers la page d'accueil
