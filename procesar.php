<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Mi página PHP</title>
    <link rel="stylesheet" href="styleAfex.css">
</head>
<body>

<?php

if($_SERVER["REQUEST_METHOD"]=="POST"){
    $nombre=htmlspecialchars($_POST['nombre']);
    $name=htmlspecialchars($_POST['name']);
    $edad=htmlspecialchars($_POST['edad']);
    $email=htmlspecialchars($_POST['email']);
    $password=htmlspecialchars($_POST['password']);

//procesar formularios

echo "<h2>Bienvenidos al Sistema,$nombre</h2>";
echo "<p><strong>Datos Recibidos:</strong></p>";
echo "<p>USER NAME:$name</p>";
echo "<p>EDAD:$edad</p>";
echo "<p>EMAIL:$email</p>";
echo "<p>PASSWORD:$password</p>";

}
else{
    echo"No se enviaron Datos";
}

?>

</body>
</html>