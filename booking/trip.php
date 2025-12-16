<?php
header('Content-Type: application/json');
include 'connect.php';

// Read JSON payload
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(['success' => false, 'error' => 'No data received']);
    exit;
}

$conn = $dbConnection;
if (!$conn) {
    echo json_encode(['success' => false, 'error' => 'Database connection failed']);
    exit;
}

// Auto-generate BookingRef if missing
$bookingRef = !empty($data['bookingRef'])
    ? $data['bookingRef']
    : 'VT-' . time() . '-' . rand(1000, 9999);

// ----------------------------------------------------
// CORRECT INSERT STATEMENT – MATCHES YOUR TABLE EXACTLY
// ----------------------------------------------------
$sql = "INSERT INTO TripBooking (
    BookingRef, BookingDate,
    DealName, Destination, DepartureLocation, DepartureDate, ReturnDate, Travelers, RoomType,

    Traveler1_FirstName, Traveler1_LastName, Traveler1_Email, Traveler1_Phone, Traveler1_DOB, Traveler1_Passport,
    Traveler2_FirstName, Traveler2_LastName, Traveler2_Email, Traveler2_Phone, Traveler2_DOB, Traveler2_Passport,
    Traveler3_FirstName, Traveler3_LastName, Traveler3_Email, Traveler3_Phone, Traveler3_DOB, Traveler3_Passport,
    Traveler4_FirstName, Traveler4_LastName, Traveler4_Email, Traveler4_Phone, Traveler4_DOB, Traveler4_Passport,
    Traveler5_FirstName, Traveler5_LastName, Traveler5_Email, Traveler5_Phone, Traveler5_DOB, Traveler5_Passport,

    FlightAirline, FlightFrom, FlightTo, FlightTime, FlightClass, FlightPrice,
    HotelName, HotelLocation, HotelRating, HotelCheckIn, HotelCheckOut, HotelPrice,

    Activities, ActivitiesPrice,
    PaymentMethod, CardHolderName, CardNumber, CardExpiry, CardCVV, TransactionID,

    TotalPrice
) 
VALUES (
    ?, GETDATE(),
    ?, ?, ?, ?, ?, ?, ?,

    ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?, 

    ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?, 

    ?, ?,
    ?, ?, ?, ?, ?, ?, 

    ?
)";

// ----------------------------------------------------
// PARAMETER BINDING (EXACT ORDER REQUIRED)
// ----------------------------------------------------
// Function to handle NULL values correctly
function handleNull($value) {
    return $value === '' ? null : $value;
}

$params = [
    // BookingRef
    $bookingRef,

    // Main Booking Info
    $data['dealName'] ?? '',
    $data['destination'] ?? '',
    $data['departure'] ?? '',
    $data['departureDate'] ?? null,
    $data['returnDate'] ?? null,
    intval($data['travelers'] ?? 1),
    $data['roomType'] ?? '',

    // Traveler 1
    handleNull($data['traveler1_firstName'] ?? ''),
    handleNull($data['traveler1_lastName'] ?? ''),
    handleNull($data['traveler1_email'] ?? ''),
    handleNull($data['traveler1_phone'] ?? ''),
    handleNull($data['traveler1_dob'] ?? null),
    handleNull($data['traveler1_passport'] ?? ''),

    // Traveler 2
    handleNull($data['traveler2_firstName'] ?? null),
    handleNull($data['traveler2_lastName'] ?? null),
    handleNull($data['traveler2_email'] ?? null),
    handleNull($data['traveler2_phone'] ?? null),
    handleNull($data['traveler2_dob'] ?? null),
    handleNull($data['traveler2_passport'] ?? null),

    // Traveler 3
    handleNull($data['traveler3_firstName'] ?? null),
    handleNull($data['traveler3_lastName'] ?? null),
    handleNull($data['traveler3_email'] ?? null),
    handleNull($data['traveler3_phone'] ?? null),
    handleNull($data['traveler3_dob'] ?? null),
    handleNull($data['traveler3_passport'] ?? null),

    // Traveler 4
    handleNull($data['traveler4_firstName'] ?? null),
    handleNull($data['traveler4_lastName'] ?? null),
    handleNull($data['traveler4_email'] ?? null),
    handleNull($data['traveler4_phone'] ?? null),
    handleNull($data['traveler4_dob'] ?? null),
    handleNull($data['traveler4_passport'] ?? null),

    // Traveler 5
    handleNull($data['traveler5_firstName'] ?? null),
    handleNull($data['traveler5_lastName'] ?? null),
    handleNull($data['traveler5_email'] ?? null),
    handleNull($data['traveler5_phone'] ?? null),
    handleNull($data['traveler5_dob'] ?? null),
    handleNull($data['traveler5_passport'] ?? null),

    // Flight
    handleNull($data['flightAirline'] ?? ''),
    handleNull($data['flightFrom'] ?? ''),
    handleNull($data['flightTo'] ?? ''),
    handleNull($data['flightTime'] ?? ''),
    handleNull($data['flightClass'] ?? ''),
    floatval($data['flightPrice'] ?? 0),

    // Hotel
    handleNull($data['hotelName'] ?? ''),
    handleNull($data['hotelLocation'] ?? ''),
    floatval($data['hotelRating'] ?? 0),
    handleNull($data['hotelCheckIn'] ?? null),
    handleNull($data['hotelCheckOut'] ?? null),
    floatval($data['hotelPrice'] ?? 0),

    // Activities
    handleNull($data['activities'] ?? '[]'),
    floatval($data['activitiesPrice'] ?? 0),

    // Payment
    handleNull($data['paymentMethod'] ?? ''),
    handleNull($data['cardHolderName'] ?? ''),
    handleNull($data['cardNumber'] ?? ''),
    handleNull($data['cardExpiry'] ?? ''),
    handleNull($data['cardCVV'] ?? ''),
    handleNull($data['transactionID'] ?? ''),

    // Total
    floatval($data['totalPrice'] ?? 0),
];

// ----------------------------------------------------
// EXECUTE
// ----------------------------------------------------
$stmt = sqlsrv_prepare($conn, $sql, $params);

if (!$stmt) {
    echo json_encode([
        'success' => false,
        'error' => 'SQL prepare failed',
        'details' => sqlsrv_errors()
    ]);
    exit;
}

$result = sqlsrv_execute($stmt);

if ($result) {
    echo json_encode([
        'success' => true,
        'message' => 'Booking saved',
        'bookingRef' => $bookingRef
    ]);
} else {
    echo json_encode([
        'success' => false,
        'error' => 'Execution failed',
        'details' => sqlsrv_errors()
    ]);
}

sqlsrv_free_stmt($stmt);
sqlsrv_close($conn);
?>
