<?php
// -------------------------
// 1. CONNECT TO SQL SERVER
// -------------------------
$serverName = "DANIEL\\SQLEXPRESS";
$connectionOptions = [
    "Database" => "Website",
    "TrustServerCertificate" => true
];

$conn = sqlsrv_connect($serverName, $connectionOptions);

if (!$conn) {
    die("Database connection failed:<br>" . print_r(sqlsrv_errors(), true));
}

// -------------------------
// 2. GET FORM DATA
// -------------------------
$name    = $_POST['name'];
$email   = $_POST['email'];
$phone   = $_POST['phone'];
$subject = $_POST['subject'];
$message = $_POST['message'];

// -------------------------
// 3. FILE UPLOAD
// -------------------------
$uploadFolder = __DIR__ . "/contactFiles/"; // absolute path
$relativeFolder = "contactFiles/";         // relative path for DB
$fileName = null;

// check if a file was uploaded
if (isset($_FILES["itinerary"]) && $_FILES["itinerary"]["error"] === 0) {

    $newName = time() . "_" . basename($_FILES["itinerary"]["name"]);

    $absolutePath = $uploadFolder . $newName;  // where file is saved on server
    $relativePath = $relativeFolder . $newName; // path saved to DB

    if (!move_uploaded_file($_FILES["itinerary"]["tmp_name"], $absolutePath)) {
        // debug output if upload fails
        echo "<b>UPLOAD ERROR DEBUG:</b><br>";
        echo "Absolute Path: $absolutePath<br>";
        echo "Folder Exists? " . (is_dir($uploadFolder) ? "YES" : "NO") . "<br>";
        echo "Folder Writable? " . (is_writable($uploadFolder) ? "YES" : "NO") . "<br>";
        die("File upload failed.");
    }

    $fileName = $relativePath;
}

// -------------------------
// 4. INSERT INTO DATABASE
// -------------------------
// Make sure your table ContactMessages has columns:
// name, email, phone, subject, message, file_path
$sql = "INSERT INTO ContactMessages (name, email, phone, subject, message, file_path)
        VALUES (?, ?, ?, ?, ?, ?)";
$params = [$name, $email, $phone, $subject, $message, $fileName];

$stmt = sqlsrv_query($conn, $sql, $params);

if ($stmt === false) {
    die("Insert failed:<br>" . print_r(sqlsrv_errors(), true));
}

// -------------------------
// 5. SUCCESS RESPONSE
// -------------------------
echo "<script>
'contact.js';
</script>";

?>
