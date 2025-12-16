<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Database configuration
$serverName = "Daniel\\SQLEXPRESS";
$connectionOptions = [
    "Database" => "Website",
    "TrustServerCertificate" => true,
    "Authentication" => "ActiveDirectoryIntegrated"
];

try {
    // Get POST data
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input) throw new Exception('No data received');

    // Generate booking ID
    $bookingId = 'VT' . date('Ymd') . str_pad(mt_rand(0, 9999), 4, '0', STR_PAD_LEFT);

    // Connect to database
    $conn = sqlsrv_connect($serverName, $connectionOptions);
    if (!$conn) throw new Exception('Database connection failed');

    // Insert into deals table
    $sql = "INSERT INTO deals (
        booking_id,
        destination_name,
        first_name,
        last_name,
        email,
        phone,
        date_of_birth,
        passport_number,
        travel_date,
        travelers_count,
        special_requests,
        cardholder_name,
        card_number,
        expiry_date,
        cvv,
        total_price,
        payment_method,
        payment_status,
        booking_date
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Credit Card', 'Pending', GETDATE())";

    $params = [
        $bookingId,
        $input['destinationName'] ?? '',
        $input['first_name'] ?? '',
        $input['last_name'] ?? '',
        $input['email'] ?? '',
        $input['phone'] ?? '',
        $input['date_of_birth'] ?? '',
        $input['passport_number'] ?? '',
        $input['travel_date'] ?? '',
        (int)($input['travelers_count'] ?? 1),
        $input['special_requests'] ?? '',
        $input['cardholder_name'] ?? '',
        $input['card_number'] ?? '',
        $input['expiry_date'] ?? '',
        $input['cvv'] ?? '',
        (float)($input['total_price'] ?? 0)
    ];

    $stmt = sqlsrv_query($conn, $sql, $params);
    if ($stmt === false) throw new Exception('Insert failed');

    echo json_encode([
        'success' => true,
        'message' => 'Booking saved successfully',
        'bookingId' => $bookingId
    ]);

    sqlsrv_free_stmt($stmt);
    sqlsrv_close($conn);

} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>
