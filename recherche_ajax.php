<?php


error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Content-Type: application/json; charset=utf-8");

require_once "connexion.php";

$recherche = trim(filter_input(INPUT_GET, "q") ?? "");

$resultats = [];


if ($recherche !== "") {
    $sql = "
        SELECT
        id,
        nom,
        prenom,
        classe,
        age,
        statut_stage,
        email
    FROM etudiant
    WHERE nom ILIKE :recherche
        OR prenom ILIKE :recherche
        OR classe ILIKE :recherche
    ORDER BY nom, prenom
";

    $requete = $pdo->prepare($sql);

    $requete->execute([
        "recherche" => "%" . $recherche . "%"
    ]);

    $resultats = $requete->fetchAll(PDO::FETCH_ASSOC);
    
}

echo json_encode ($resultats);
