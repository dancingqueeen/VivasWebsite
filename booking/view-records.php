<?php
// view-records.php - View all TripBooking records
header('Content-Type: text/html; charset=utf-8');

echo "<h1>📋 TripBooking Records Viewer</h1>";

include 'connect.php';
$conn = getDatabaseConnection();

if (!$conn) {
    die("❌ Database connection failed");
}

// Get all records
$sql = "SELECT TOP 50 * FROM TripBooking ORDER BY BookingID DESC";
$result = sqlsrv_query($conn, $sql);

if (!$result) {
    echo "❌ Query failed: ";
    print_r(sqlsrv_errors());
    die();
}

echo "<table border='1' cellpadding='10' cellspacing='0' style='border-collapse: collapse;'>";
echo "<tr style='background-color: #4CAF50; color: white;'>";
echo "<th>ID</th><th>Booking Ref</th><th>Destination</th><th>Travelers</th><th>Total Price</th><th>Booking Date</th><th>Status</th>";
echo "</tr>";

$recordCount = 0;
while ($row = sqlsrv_fetch_array($result, SQLSRV_FETCH_ASSOC)) {
    $recordCount++;
    $bgcolor = $recordCount % 2 == 0 ? '#f2f2f2' : 'white';
    
    echo "<tr style='background-color: $bgcolor'>";
    echo "<td>" . $row['BookingID'] . "</td>";
    echo "<td><strong>" . $row['BookingRef'] . "</strong></td>";
    echo "<td>" . $row['Destination'] . "</td>";
    echo "<td>" . $row['Travelers'] . "</td>";
    echo "<td>$" . number_format($row['TotalPrice'], 2) . "</td>";
    echo "<td>" . date('Y-m-d H:i', strtotime($row['BookingDate'])) . "</td>";
    echo "<td style='color: green;'>✓ Active</td>";
    echo "</tr>";
}

echo "</table>";

if ($recordCount == 0) {
    echo "<h3 style='color: red;'>⚠️ NO RECORDS FOUND in TripBooking table!</h3>";
} else {
    echo "<p>Total records displayed: <strong>$recordCount</strong></p>";
}

// Get column count
$sql2 = "SELECT COUNT(*) as col_count FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'TripBooking'";
$result2 = sqlsrv_query($conn, $sql2);
if ($result2 && $row2 = sqlsrv_fetch_array($result2, SQLSRV_FETCH_ASSOC)) {
    echo "<p>Table has <strong>" . $row2['col_count'] . "</strong> columns</p>";
}

sqlsrv_close($conn);
?>