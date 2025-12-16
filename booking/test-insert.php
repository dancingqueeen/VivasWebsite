<?php
// trip.php - CORRECTED VERSION with parameterized queries
header('Content-Type: application/json');
include 'connect.php';

// Get data
$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    die(json_encode(['success' => false, 'error' => 'No data received']));
}

// Connect
global $dbConnection;
if (!$dbConnection) {
    die(json_encode(['success' => false, 'error' => 'Database connection failed']));
}

// Generate booking reference if not provided
$bookingRef = isset($data['bookingRef']) && !empty($data['bookingRef']) 
    ? $data['bookingRef'] 
    : 'VT-' . date('Ymd-His') . '-' . rand(100, 999);

echo "📝 Processing booking: $bookingRef\n";

// Build parameterized SQL
$sql = "INSERT INTO TripBooking (
    BookingRef, DealName, Destination, DepartureLocation, DepartureDate, ReturnDate, 
    Travelers, RoomType,
    
    Traveler1_FirstName, Traveler1_LastName, Traveler1_Email, Traveler1_Phone,
    
    FlightAirline, FlightFrom, FlightTo, FlightTime, FlightClass, FlightPrice,
    HotelName, HotelLocation, HotelRating, HotelPrice,
    Activities, ActivitiesPrice,
    PaymentMethod, CardHolderName, CardNumber, CardExpiry, CardCVV, TransactionID,
    TotalPrice
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 
          ?, ?, ?, ?,
          ?, ?, ?, ?, ?, ?,
          ?, ?, ?, ?,
          ?, ?,
          ?, ?, ?, ?, ?, ?,
          ?)";

// Prepare parameters - handle NULL for empty values
$params = [
    // Booking basics (8)
    [$bookingRef, SQLSRV_PARAM_IN],
    [isset($data['dealName']) ? $data['dealName'] : 'Custom Package', SQLSRV_PARAM_IN],
    [isset($data['destination']) ? $data['destination'] : '', SQLSRV_PARAM_IN],
    [isset($data['departure']) ? $data['departure'] : '', SQLSRV_PARAM_IN],
    [isset($data['departureDate']) ? $data['departureDate'] : null, SQLSRV_PARAM_IN],
    [isset($data['returnDate']) ? $data['returnDate'] : null, SQLSRV_PARAM_IN],
    [isset($data['travelers']) ? (int)$data['travelers'] : 1, SQLSRV_PARAM_IN],
    [isset($data['roomType']) ? $data['roomType'] : 'standard', SQLSRV_PARAM_IN],
    
    // Traveler 1 (4)
    [isset($data['traveler1_firstName']) ? $data['traveler1_firstName'] : '', SQLSRV_PARAM_IN],
    [isset($data['traveler1_lastName']) ? $data['traveler1_lastName'] : '', SQLSRV_PARAM_IN],
    [isset($data['traveler1_email']) ? $data['traveler1_email'] : '', SQLSRV_PARAM_IN],
    [isset($data['traveler1_phone']) ? $data['traveler1_phone'] : '', SQLSRV_PARAM_IN],
    
    // Flight info (6)
    [isset($data['flightAirline']) ? $data['flightAirline'] : '', SQLSRV_PARAM_IN],
    [isset($data['flightFrom']) ? $data['flightFrom'] : '', SQLSRV_PARAM_IN],
    [isset($data['flightTo']) ? $data['flightTo'] : '', SQLSRV_PARAM_IN],
    [isset($data['flightTime']) ? $data['flightTime'] : '', SQLSRV_PARAM_IN],
    [isset($data['flightClass']) ? $data['flightClass'] : 'Economy', SQLSRV_PARAM_IN],
    [isset($data['flightPrice']) ? (float)$data['flightPrice'] : 0, SQLSRV_PARAM_IN],
    
    // Hotel info (5)
    [isset($data['hotelName']) ? $data['hotelName'] : '', SQLSRV_PARAM_IN],
    [isset($data['hotelLocation']) ? $data['hotelLocation'] : '', SQLSRV_PARAM_IN],
    [isset($data['hotelRating']) ? (float)$data['hotelRating'] : 0, SQLSRV_PARAM_IN],
    [isset($data['hotelPrice']) ? (float)$data['hotelPrice'] : 0, SQLSRV_PARAM_IN],
    
    // Activities (2)
    [isset($data['activities']) ? $data['activities'] : '[]', SQLSRV_PARAM_IN],
    [isset($data['activitiesPrice']) ? (float)$data['activitiesPrice'] : 0, SQLSRV_PARAM_IN],
    
    // Payment info (6)
    [isset($data['paymentMethod']) ? $data['paymentMethod'] : 'card', SQLSRV_PARAM_IN],
    [isset($data['cardHolderName']) ? $data['cardHolderName'] : '', SQLSRV_PARAM_IN],
    [isset($data['cardNumber']) ? $data['cardNumber'] : '', SQLSRV_PARAM_IN],
    [isset($data['cardExpiry']) ? $data['cardExpiry'] : '', SQLSRV_PARAM_IN],
    [isset($data['cardCVV']) ? $data['cardCVV'] : '', SQLSRV_PARAM_IN],
    [isset($data['transactionID']) ? $data['transactionID'] : 'TXN-' . time(), SQLSRV_PARAM_IN],
    
    // Total (1)
    [isset($data['totalPrice']) ? (float)$data['totalPrice'] : 0, SQLSRV_PARAM_IN]
];

// Prepare and execute
$stmt = sqlsrv_prepare($dbConnection, $sql, $params);

if (!$stmt) {
    $errors = sqlsrv_errors();
    echo json_encode([
        'success' => false, 
        'error' => 'SQL prepare failed',
        'details' => $errors,
        'bookingRef' => $bookingRef
    ]);
    exit;
}

$result = sqlsrv_execute($stmt);

if ($result) {
    echo json_encode([
        'success' => true, 
        'message' => 'Booking saved successfully',
        'bookingRef' => $bookingRef,
        'bookingId' => $this->getLastInsertId($dbConnection)
    ]);
} else {
    $errors = sqlsrv_errors();
    echo json_encode([
        'success' => false, 
        'error' => 'Database insert failed',
        'details' => $errors,
        'bookingRef' => $bookingRef
    ]);
}

// Helper function to get last insert ID
function getLastInsertId($conn) {
    $sql = "SELECT SCOPE_IDENTITY() as last_id";
    $stmt = sqlsrv_query($conn, $sql);
    if ($stmt && $row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        return $row['last_id'];
    }
    return null;
}

sqlsrv_free_stmt($stmt);
?>