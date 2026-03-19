<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calcola il maggiore</title>
</head>
<body>
    <p id="display"></p>
</body>
<script>
    let a = Number(prompt("Inserisci il primo numero: "))
    let b = Number(prompt("Inserisci il secondo numero: "))

        if (a>b) {
            alert("L'acconto da versare è: "+a);
        }   else if ( b>a) {
            alert("L'acconto da versare è: "+b);
        }   else {
            alert("I numeri sono uguali.")
        }
</script>
</html>