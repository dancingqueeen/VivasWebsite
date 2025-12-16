<?php
$serverName = "Daniel\\SQLEXPRESS"; // your server name
$connectionOptions = [
    "Database" => "Website",
    "TrustServerCertificate" => true,
    "Authentication" => "ActiveDirectoryIntegrated"
];

$dbConnection = sqlsrv_connect($serverName, $connectionOptions);

if ($dbConnection === false){
    die(print_r(sqlsrv_errors(), true));
} 
?>
