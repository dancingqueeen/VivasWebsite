<?php
$serverName = "Daniel\\SQLEXPRESS";
$connectionOptions = [
    "Database" => "Website",
    "TrustServerCertificate" => true,
    "Authentication" => "ActiveDirectoryIntegrated"
];

function getDatabaseConnection() {
    global $serverName, $connectionOptions;
    
    $conn = sqlsrv_connect($serverName, $connectionOptions);
    
    if ($conn === false) {
        $errors = sqlsrv_errors();
        error_log("Database connection failed: " . print_r($errors, true));
        return false;
    }
    
    return $conn;
}
?>