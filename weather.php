<?php

$apiKey= 'aa08f06fab3f4c4ead05d17a4505a6db';

$city = $_GET['city'] ?? 'Paris';//parametre de defaut si pas de city dans url

$url = "https://api.openweathermap.org/data/2.5/weather?q=$city&appid=$apiKey&units=metric&lang=fr";

$response = file_get_contents($url);

if($response === FALSE) {
	http_response_code(500);
	echo json_encode(['erreur'=>'Errueur lors de la récupération des données']);
	exit;
}

header('Content-Type: application/json');
echo $response;


?>