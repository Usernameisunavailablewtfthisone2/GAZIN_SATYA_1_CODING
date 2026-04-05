<?php
function carre($nmbr,$nmrb2){
	echo"le carre de ",$nmbr," est ", $double = $nmbr**2;
	//pow($nmbr,2);
	echo ", le carre de ",$nmbr," multiplié par ",$nmrb2," est ",$double * $nmrb2;
}
 carre(7,2);


 function calculerMoyenne($a,$b,$c){
 	$moyenne=($a+$b+$c)/3;
 	return round($moyenne,2);
 }

 function afficherResultat($moy,$n){
 	if( $moy>=10){
 		return "la moyenne de ".$n." est suffisante";
 	}else{
 		return "la moyenne de ".$n." est insufisante";
 	}
 }
echo "<br>";
 echo afficherResultat(calculerMoyenne(10,12,9),"Alice");
 echo "<br>";
echo calculerMoyenne(10,12,9);
?>

