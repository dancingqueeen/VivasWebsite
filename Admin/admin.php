<?php
session_start();

// Check if user is logged in
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

// ====== PHP: DATABASE CONNECTION ======
$serverName = "Daniel\\SQLEXPRESS";
$connectionOptions = [
    "Database" => "Website",
    "TrustServerCertificate" => true,
    "Authentication" => "ActiveDirectoryIntegrated",
    "CharacterSet" => "UTF-8"
];

$conn = sqlsrv_connect($serverName, $connectionOptions);
if ($conn === false) {
    die("❌ Connection Failed: " . print_r(sqlsrv_errors(), true));
}

// Get parameters
$table = $_GET['table'] ?? 'Bookings';
$search = $_GET['search'] ?? '';
$sort_by = $_GET['sort'] ?? '';
$sort_order = $_GET['order'] ?? 'DESC';
$filter_status = $_GET['status'] ?? '';
$admin_view = isset($_GET['admin_view']) && $_GET['admin_view'] == '1';
$export = $_GET['export'] ?? ''; // New parameter for export
$page = $_GET['page'] ?? 1;
$per_page = 100; // Show 100 records per page for better visibility

// Get data from selected table
$data = [];
$columns = [];
$total_rows = 0;
$total_count = 0;

if ($conn) {
    // Build WHERE clause
    $where_conditions = [];
    $params = [];
    
    if (!empty($search)) {
        // Search in all text columns
        $search_conditions = [];
        
        // First get all text columns from the table
        $searchable_columns = getTextColumns($conn, $table);
        
        foreach ($searchable_columns as $col) {
            $search_conditions[] = "[$col] LIKE ?";
            $params[] = array('%' . $search . '%', SQLSRV_PARAM_IN, SQLSRV_PHPTYPE_STRING('UTF-8'));
        }
        
        if (!empty($search_conditions)) {
            $where_conditions[] = '(' . implode(' OR ', $search_conditions) . ')';
        }
    }
    
    // Filter by status (for tables that have status columns)
    if (!empty($filter_status)) {
        $status_column = getStatusColumn($table);
        if ($status_column) {
            $where_conditions[] = "[$status_column] = ?";
            $params[] = array($filter_status, SQLSRV_PARAM_IN, SQLSRV_PHPTYPE_STRING('UTF-8'));
        }
    }
    
    // Build WHERE clause
    $where = '';
    if (!empty($where_conditions)) {
        $where = 'WHERE ' . implode(' AND ', $where_conditions);
    }
    
    // Determine sort column and order
    $sort_column = 'id';
    $default_sort = [
        'Bookings' => 'id',
        'deals' => 'booking_id',
        'TripBooking' => 'BookingID',
        'User_Data' => 'UserID',
        'ContactMessages' => 'id'
    ];
    
    if (!empty($sort_by) && in_array($sort_by, getTableColumns($conn, $table))) {
        $sort_column = $sort_by;
    } else {
        $sort_column = $default_sort[$table] ?? 'id';
    }
    
    $order = in_array(strtoupper($sort_order), ['ASC', 'DESC']) ? strtoupper($sort_order) : 'DESC';
    
    // Get total count for pagination
    $count_sql = "SELECT COUNT(*) as total FROM [$table] $where";
    $count_stmt = sqlsrv_query($conn, $count_sql, $params);
    if ($count_stmt !== false) {
        $count_row = sqlsrv_fetch_array($count_stmt, SQLSRV_FETCH_ASSOC);
        $total_count = $count_row['total'] ?? 0;
    }
    
    // Calculate pagination
    $total_pages = ceil($total_count / $per_page);
    $offset = ($page - 1) * $per_page;
    
    // Get data with pagination
    $sql = "SELECT * FROM [$table] $where ORDER BY [$sort_column] $order 
            OFFSET $offset ROWS FETCH NEXT $per_page ROWS ONLY";
    $stmt = sqlsrv_query($conn, $sql, $params);
    
    if ($stmt !== false) {
        // Get column names
        $columns = getTableColumns($conn, $table);
        
        // Get rows
        while ($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
            $data[] = $row;
        }
        $total_rows = count($data);
    }
}

// Handle export functionality
if ($export === 'csv' && !empty($data)) {
    exportToCSV($data, $columns, $table);
    exit;
}

// Function to export data to CSV
function exportToCSV($data, $columns, $table) {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="' . $table . '_export_' . date('Y-m-d_H-i-s') . '.csv"');
    
    $output = fopen('php://output', 'w');
    
    // Add BOM for UTF-8
    fwrite($output, "\xEF\xBB\xBF");
    
    // Write column headers
    fputcsv($output, $columns);
    
    // Write data rows
    foreach ($data as $row) {
        $csv_row = [];
        foreach ($columns as $col) {
            $value = $row[$col] ?? '';
            if (is_object($value) && method_exists($value, 'format')) {
                $value = $value->format('Y-m-d H:i:s');
            }
            $csv_row[] = $value;
        }
        fputcsv($output, $csv_row);
    }
    
    fclose($output);
}

// Function to get table columns
function getTableColumns($conn, $table) {
    $columns = [];
    $sql = "SELECT COLUMN_NAME, DATA_TYPE 
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_NAME = ? 
            ORDER BY ORDINAL_POSITION";
    $stmt = sqlsrv_query($conn, $sql, array($table));
    if ($stmt !== false) {
        while ($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
            $columns[] = $row['COLUMN_NAME'];
        }
    }
    return $columns;
}

// Function to get all column details
function getColumnDetails($conn, $table) {
    $columns = [];
    $sql = "SELECT 
                COLUMN_NAME,
                DATA_TYPE,
                CHARACTER_MAXIMUM_LENGTH,
                IS_NULLABLE,
                COLUMN_DEFAULT
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_NAME = ? 
            ORDER BY ORDINAL_POSITION";
    $stmt = sqlsrv_query($conn, $sql, array($table));
    if ($stmt !== false) {
        while ($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
            $columns[] = $row;
        }
    }
    return $columns;
}

// Function to get text columns for search
function getTextColumns($conn, $table) {
    $text_columns = [];
    $sql = "SELECT COLUMN_NAME, DATA_TYPE 
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_NAME = ? 
            AND DATA_TYPE IN ('varchar', 'nvarchar', 'char', 'nchar', 'text', 'ntext')";
    $stmt = sqlsrv_query($conn, $sql, array($table));
    if ($stmt !== false) {
        while ($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
            $text_columns[] = $row['COLUMN_NAME'];
        }
    }
    return $text_columns;
}

// Function to get status column for current table
function getStatusColumn($table) {
    $status_columns = [
        'deals' => 'payment_status',
        'Bookings' => 'status',
        'TripBooking' => 'Status',
        'ContactMessages' => 'status'
    ];
    return $status_columns[$table] ?? null;
}

// Function to get unique status values
function getStatusValues($conn, $table) {
    $statuses = [];
    $status_column = getStatusColumn($table);
    
    if ($status_column) {
        $sql = "SELECT DISTINCT [$status_column] FROM [$table] WHERE [$status_column] IS NOT NULL ORDER BY [$status_column]";
        $stmt = sqlsrv_query($conn, $sql);
        if ($stmt !== false) {
            while ($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
                $statuses[] = $row[$status_column];
            }
        }
    }
    return $statuses;
}

// Function to check if a column contains sensitive data
function isSensitiveColumn($column_name) {
    $sensitive_patterns = [
        'password', 'passwd', 'pwd',
        'card', 'credit', 'debit',
        'cvv', 'cvc', 'security_code',
        'ssn', 'social_security',
        'passport', 'license',
        'secret', 'token', 'key',
        'pin', 'pincode',
        'dob', 'birth', 
        'phone', 'mobile',
        'address', 'street', 'zip',
        'email'
    ];
    
    $col_lower = strtolower($column_name);
    foreach ($sensitive_patterns as $pattern) {
        if (strpos($col_lower, $pattern) !== false) {
            return true;
        }
    }
    return false;
}

// Get column details for better information display
$column_details = getColumnDetails($conn, $table);
$status_values = getStatusValues($conn, $table);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vivas Trip Admin - Database Viewer</title>
    
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚙️</text></svg>">
    
    <!-- CSS -->
    <link rel="stylesheet" href="style.css">
    
    <style>
        /* Enhanced Table Styles for Full Data View */
        .data-viewer {
            background: white;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .view-controls {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 6px;
            border-left: 4px solid #005587;
        }
        
        .export-buttons {
            display: flex;
            gap: 10px;
        }
        
        .export-btn {
            display: flex;
            align-items: center;
            gap: 5px;
            padding: 8px 15px;
            background: #28a745;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.2s;
        }
        
        .export-btn.csv {
            background: #17a2b8;
        }
        
        .export-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }
        
        .show-all-btn {
            display: flex;
            align-items: center;
            gap: 5px;
            padding: 8px 15px;
            background: #005587;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.2s;
        }
        
        .show-all-btn:hover {
            background: #004066;
            transform: translateY(-2px);
        }
        
        /* Column Information Panel */
        .column-info-panel {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 20px;
            border: 1px solid #dee2e6;
        }
        
        .column-info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 15px;
            margin-top: 15px;
        }
        
        .column-info-card {
            background: white;
            padding: 12px;
            border-radius: 6px;
            border-left: 4px solid #005587;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        
        .column-name {
            font-weight: 700;
            color: #005587;
            margin-bottom: 5px;
            font-size: 14px;
        }
        
        .column-type {
            color: #6c757d;
            font-size: 12px;
            font-family: monospace;
        }
        
        .column-nullable {
            font-size: 11px;
            padding: 2px 6px;
            border-radius: 3px;
            display: inline-block;
            margin-top: 5px;
        }
        
        .nullable-yes {
            background: #ffeaa7;
            color: #e17055;
        }
        
        .nullable-no {
            background: #74b9ff;
            color: #0984e3;
        }
        
        /* Enhanced Table Styling */
        .data-table-container {
            max-height: 70vh;
            overflow-y: auto;
            border: 1px solid #dee2e6;
            border-radius: 8px;
        }
        
        .data-table {
            width: 100%;
            border-collapse: collapse;
            min-width: 100%;
        }
        
        .data-table th {
            position: sticky;
            top: 0;
            background: #005587;
            color: white;
            padding: 12px;
            text-align: left;
            font-weight: 600;
            border-bottom: 2px solid #004066;
            z-index: 10;
        }
        
        .data-table td {
            padding: 10px 12px;
            border-bottom: 1px solid #dee2e6;
            vertical-align: top;
            max-width: 300px;
            word-wrap: break-word;
        }
        
        .data-table tr:hover {
            background-color: #f8f9fa;
        }
        
        .data-table tr:nth-child(even) {
            background-color: #f8f9fa;
        }
        
        .data-table tr:nth-child(even):hover {
            background-color: #e9ecef;
        }
        
        /* Data Value Styling */
        .data-value {
            max-width: 300px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        
        .data-value.expandable {
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .data-value.expandable:hover {
            background: #e3f2fd;
            border-radius: 4px;
            padding: 2px 4px;
        }
        
        .data-value.full-view {
            white-space: normal;
            word-break: break-word;
            background: #f8f9fa;
            padding: 8px;
            border-radius: 4px;
            border: 1px solid #dee2e6;
            max-height: 200px;
            overflow-y: auto;
        }
        
        .null-value {
            color: #6c757d;
            font-style: italic;
            background: #f8f9fa;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 12px;
        }
        
        .date-value {
            font-family: monospace;
            color: #198754;
            background: rgba(25, 135, 84, 0.1);
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 12px;
        }
        
        .number-value {
            font-family: monospace;
            color: #0d6efd;
            background: rgba(13, 110, 253, 0.1);
            padding: 2px 6px;
            border-radius: 4px;
            text-align: right;
        }
        
        .boolean-value {
            font-weight: 600;
            padding: 2px 8px;
            border-radius: 10px;
            font-size: 12px;
        }
        
        .boolean-true {
            background: #d1e7dd;
            color: #0f5132;
        }
        
        .boolean-false {
            background: #f8d7da;
            color: #842029;
        }
        
        .sensitive-data {
            background: #fff3cd;
            color: #856404;
            border-left: 3px solid #ffc107;
            padding: 8px;
            border-radius: 4px;
            font-family: monospace;
        }
        
        /* Pagination */
        .pagination {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 10px;
            margin-top: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
        }
        
        .page-btn {
            padding: 8px 15px;
            background: white;
            border: 1px solid #dee2e6;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .page-btn:hover {
            background: #005587;
            color: white;
            border-color: #005587;
        }
        
        .page-btn.active {
            background: #005587;
            color: white;
            border-color: #005587;
        }
        
        .page-info {
            color: #6c757d;
            font-size: 14px;
        }
        
        /* Quick Stats */
        .quick-stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }
        
        .stat-card {
            background: white;
            padding: 15px;
            border-radius: 8px;
            text-align: center;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            border-top: 4px solid #005587;
        }
        
        .stat-value {
            font-size: 24px;
            font-weight: 800;
            color: #005587;
            margin-bottom: 5px;
        }
        
        .stat-label {
            font-size: 12px;
            color: #6c757d;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        /* Responsive Design */
        @media (max-width: 768px) {
            .view-controls {
                flex-direction: column;
                gap: 15px;
                align-items: stretch;
            }
            
            .export-buttons {
                flex-wrap: wrap;
                justify-content: center;
            }
            
            .column-info-grid {
                grid-template-columns: 1fr;
            }
            
            .data-table-container {
                max-height: 60vh;
            }
            
            .data-table th,
            .data-table td {
                padding: 8px;
                font-size: 12px;
            }
            
            .quick-stats-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
        
        /* Full Data View Toggle */
        .full-data-toggle {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 15px;
        }
        
        .toggle-switch {
            position: relative;
            display: inline-block;
            width: 50px;
            height: 24px;
        }
        
        .toggle-switch input {
            opacity: 0;
            width: 0;
            height: 0;
        }
        
        .toggle-slider {
            position: absolute;
            cursor: pointer;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: #ccc;
            transition: .4s;
            border-radius: 24px;
        }
        
        .toggle-slider:before {
            position: absolute;
            content: "";
            height: 16px;
            width: 16px;
            left: 4px;
            bottom: 4px;
            background-color: white;
            transition: .4s;
            border-radius: 50%;
        }
        
        input:checked + .toggle-slider {
            background-color: #28a745;
        }
        
        input:checked + .toggle-slider:before {
            transform: translateX(26px);
        }
        
        .toggle-label {
            font-weight: 600;
            color: #495057;
        }
    </style>
</head>
<body>
    <!-- Admin Header -->
    <header class="admin-header">
        <div class="container">
            <div class="header-left">
                <div class="admin-logo">
                    <i class="fa fa-database admin-icon"></i>
                    <div class="logo-text">
                        <h1>Vivas Trip</h1>
                        <p>Database Viewer</p>
                    </div>
                </div>
            </div>
            
            <div class="header-right">
                <div class="admin-info">
                    <div class="admin-avatar">
                        <i class="fa fa-user-circle"></i>
                    </div>
                    <div class="admin-details">
                        <span class="admin-name"><?php echo $_SESSION['admin_username'] ?? 'Admin'; ?></span>
                        <span class="admin-role">Logged In</span>
                    </div>
                </div>
                
                <button class="logout-btn" onclick="window.location.href='logout.php'">
                    <i class="fa fa-sign-out"></i>
                    <span>Logout</span>
                </button>
            </div>
        </div>
    </header>

    <!-- Admin Container -->
    <div class="admin-container">
        <!-- Sidebar -->
        <aside class="admin-sidebar">
            <nav class="sidebar-nav">
                <div class="sidebar-header">
                    <i class="fa fa-table"></i>
                    <span>Database Tables</span>
                </div>
                
                <?php 
                $tables = ['Bookings', 'deals', 'TripBooking', 'User_Data', 'ContactMessages'];
                foreach ($tables as $tbl): 
                    // Get row count for each table
                    $count_sql = "SELECT COUNT(*) as total FROM [$tbl]";
                    $count_stmt = sqlsrv_query($conn, $count_sql);
                    $count = 0;
                    if ($count_stmt !== false) {
                        $row = sqlsrv_fetch_array($count_stmt, SQLSRV_FETCH_ASSOC);
                        $count = $row['total'] ?? 0;
                    }
                ?>
                <a href="?table=<?php echo $tbl; ?><?php echo $admin_view ? '&admin_view=1' : ''; ?>" 
                   class="nav-item <?php echo $table == $tbl ? 'active' : ''; ?>">
                    <i class="fa fa-<?php 
                        echo $tbl == 'Bookings' ? 'plane' : 
                             ($tbl == 'deals' ? 'percent' : 
                              ($tbl == 'TripBooking' ? 'suitcase' : 
                               ($tbl == 'User_Data' ? 'users' : 'envelope'))); 
                    ?>"></i>
                    <span><?php echo $tbl; ?></span>
                    <span class="badge"><?php echo $count; ?></span>
                </a>
                <?php endforeach; ?>
                
                <!-- View All Data Link -->
                <div class="sidebar-header" style="margin-top: 30px;">
                    <i class="fa fa-eye"></i>
                    <span>Quick Actions</span>
                </div>
                
                <a href="?table=<?php echo $table; ?>&admin_view=1" class="nav-item">
                    <i class="fa fa-unlock"></i>
                    <span>View All Data</span>
                </a>
                
                <a href="?table=<?php echo $table; ?>&export=csv" class="nav-item">
                    <i class="fa fa-download"></i>
                    <span>Export CSV</span>
                </a>
            </nav>
            
            <div class="sidebar-footer">
                <div class="db-info">
                    <i class="fa fa-server"></i>
                    <div>
                        <span class="db-name"><?php echo $table; ?></span>
                        <span class="db-status active"><?php echo $total_count; ?> records</span>
                    </div>
                </div>
            </div>
        </aside>

        <!-- Main Content -->
        <main class="admin-main">
            <!-- Dashboard Header -->
            <div class="dashboard-header">
                <div class="header-content">
                    <h2>
                        <i class="fa fa-table"></i>
                        <?php echo $table; ?>
                        <span style="font-size: 14px; background: #005587; color: white; padding: 2px 8px; border-radius: 4px; margin-left: 10px;">
                            Database Table
                        </span>
                    </h2>
                    <p class="table-description">
                        Viewing all data from the <?php echo $table; ?> table. 
                        <?php echo $total_count; ?> total records found.
                    </p>
                </div>
                
                <div class="header-stats">
                    <div class="stat-item">
                        <i class="fa fa-columns"></i>
                        <div>
                            <span class="stat-value"><?php echo count($columns); ?></span>
                            <span class="stat-label">Columns</span>
                        </div>
                    </div>
                    
                    <div class="stat-item">
                        <i class="fa fa-database"></i>
                        <div>
                            <span class="stat-value"><?php echo $total_count; ?></span>
                            <span class="stat-label">Total Records</span>
                        </div>
                    </div>
                    
                    <div class="stat-item">
                        <i class="fa fa-eye"></i>
                        <div>
                            <span class="stat-value"><?php echo $total_rows; ?></span>
                            <span class="stat-label">Showing</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Stats -->
            <div class="quick-stats-grid">
                <div class="stat-card">
                    <div class="stat-value"><?php echo $per_page; ?></div>
                    <div class="stat-label">Per Page</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value"><?php echo $page; ?></div>
                    <div class="stat-label">Current Page</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value"><?php echo $total_pages; ?></div>
                    <div class="stat-label">Total Pages</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value"><?php echo count(array_filter($columns, 'isSensitiveColumn')); ?></div>
                    <div class="stat-label">Sensitive Columns</div>
                </div>
            </div>

            <!-- View Controls -->
            <div class="view-controls">
                <div class="full-data-toggle">
                    <span class="toggle-label">Show Sensitive Data:</span>
                    <label class="toggle-switch">
                        <input type="checkbox" id="adminToggle" <?php echo $admin_view ? 'checked' : ''; ?> 
                               onchange="toggleAdminView()">
                        <span class="toggle-slider"></span>
                    </label>
                    <span style="font-size: 12px; color: #6c757d;">
                        <?php echo $admin_view ? 'ON - All data visible' : 'OFF - Sensitive data hidden'; ?>
                    </span>
                </div>
                
                <div class="export-buttons">
                    <a href="?table=<?php echo $table; ?>&export=csv" class="export-btn csv">
                        <i class="fa fa-file-excel-o"></i>
                        Export CSV
                    </a>
                    <button class="show-all-btn" onclick="showAllRows()">
                        <i class="fa fa-expand"></i>
                        Show All Columns
                    </button>
                </div>
            </div>

            <!-- Column Information -->
            <div class="column-info-panel">
                <h4 style="margin-bottom: 10px; color: #005587;">
                    <i class="fa fa-info-circle"></i> Table Structure: <?php echo count($columns); ?> Columns
                </h4>
                <div class="column-info-grid">
                    <?php foreach ($column_details as $col_detail): ?>
                    <div class="column-info-card">
                        <div class="column-name">
                            <?php echo $col_detail['COLUMN_NAME']; ?>
                            <?php if (isSensitiveColumn($col_detail['COLUMN_NAME'])): ?>
                                <i class="fa fa-lock" style="color: #dc3545; font-size: 10px; margin-left: 5px;"></i>
                            <?php endif; ?>
                        </div>
                        <div class="column-type"><?php echo $col_detail['DATA_TYPE']; ?></div>
                        <div class="column-nullable <?php echo $col_detail['IS_NULLABLE'] == 'YES' ? 'nullable-yes' : 'nullable-no'; ?>">
                            <?php echo $col_detail['IS_NULLABLE'] == 'YES' ? 'NULLABLE' : 'NOT NULL'; ?>
                        </div>
                    </div>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- Data Table -->
            <div class="data-viewer">
                <h4 style="margin-bottom: 15px; color: #005587;">
                    <i class="fa fa-list"></i> Data Records (<?php echo $total_rows; ?> shown)
                </h4>
                
                <div class="data-table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <?php foreach ($columns as $col): ?>
                                <th title="<?php echo $col; ?>">
                                    <?php echo $col; ?>
                                    <?php if (isSensitiveColumn($col)): ?>
                                        <i class="fa fa-lock" style="color: #dc3545; font-size: 10px; margin-left: 5px;"></i>
                                    <?php endif; ?>
                                </th>
                                <?php endforeach; ?>
                            </tr>
                        </thead>
                        <tbody>
                            <?php if ($total_rows > 0): ?>
                                <?php foreach ($data as $index => $row): ?>
                                <tr>
                                    <?php foreach ($columns as $col): ?>
                                    <td>
                                        <?php 
                                        $value = $row[$col] ?? null;
                                        $is_sensitive = isSensitiveColumn($col);
                                        
                                        if ($value === null) {
                                            echo '<span class="null-value">NULL</span>';
                                        } elseif (is_object($value) && method_exists($value, 'format')) {
                                            // Date object
                                            echo '<span class="date-value">' . 
                                                 $value->format('Y-m-d H:i:s') . '</span>';
                                        } elseif ($is_sensitive && !$admin_view) {
                                            // Hide sensitive data in normal view
                                            echo '<div class="sensitive-data">••••••••</div>';
                                        } elseif (is_numeric($value)) {
                                            // Number
                                            echo '<span class="number-value">' . 
                                                 number_format($value, is_float($value) ? 2 : 0) . '</span>';
                                        } elseif (in_array(strtolower($value), ['true', 'false', '1', '0', 'yes', 'no'])) {
                                            // Boolean
                                            $bool_value = filter_var($value, FILTER_VALIDATE_BOOLEAN);
                                            echo '<span class="boolean-value ' . 
                                                 ($bool_value ? 'boolean-true' : 'boolean-false') . '">' .
                                                 ($bool_value ? 'TRUE' : 'FALSE') . '</span>';
                                        } else {
                                            // Text - make expandable if long
                                            $text = htmlspecialchars($value);
                                            if (strlen($text) > 50) {
                                                echo '<div class="data-value expandable" onclick="toggleExpand(this)">' .
                                                     substr($text, 0, 50) . '...</div>';
                                                echo '<div class="data-value full-view" style="display: none;">' . $text . '</div>';
                                            } else {
                                                echo '<div class="data-value">' . $text . '</div>';
                                            }
                                        }
                                        ?>
                                    </td>
                                    <?php endforeach; ?>
                                </tr>
                                <?php endforeach; ?>
                            <?php else: ?>
                                <tr>
                                    <td colspan="<?php echo count($columns); ?>" style="text-align: center; padding: 50px;">
                                        <div class="no-data-icon">
                                            <i class="fa fa-database" style="font-size: 48px; color: #6c757d;"></i>
                                        </div>
                                        <h3 style="margin: 15px 0 10px 0;">No data found</h3>
                                        <p style="color: #6c757d;">
                                            <?php echo $total_count == 0 ? 'The table is empty.' : 'No records match your search criteria.'; ?>
                                        </p>
                                    </td>
                                </tr>
                            <?php endif; ?>
                        </tbody>
                    </table>
                </div>

                <!-- Pagination -->
                <?php if ($total_pages > 1): ?>
                <div class="pagination">
                    <?php if ($page > 1): ?>
                        <a href="?table=<?php echo $table; ?>&page=1<?php echo $admin_view ? '&admin_view=1' : ''; ?>" class="page-btn">
                            <i class="fa fa-angle-double-left"></i>
                        </a>
                        <a href="?table=<?php echo $table; ?>&page=<?php echo $page - 1; ?><?php echo $admin_view ? '&admin_view=1' : ''; ?>" class="page-btn">
                            <i class="fa fa-angle-left"></i>
                        </a>
                    <?php endif; ?>
                    
                    <?php
                    $start_page = max(1, $page - 2);
                    $end_page = min($total_pages, $page + 2);
                    
                    for ($i = $start_page; $i <= $end_page; $i++):
                    ?>
                        <a href="?table=<?php echo $table; ?>&page=<?php echo $i; ?><?php echo $admin_view ? '&admin_view=1' : ''; ?>" 
                           class="page-btn <?php echo $i == $page ? 'active' : ''; ?>">
                            <?php echo $i; ?>
                        </a>
                    <?php endfor; ?>
                    
                    <?php if ($page < $total_pages): ?>
                        <a href="?table=<?php echo $table; ?>&page=<?php echo $page + 1; ?><?php echo $admin_view ? '&admin_view=1' : ''; ?>" class="page-btn">
                            <i class="fa fa-angle-right"></i>
                        </a>
                        <a href="?table=<?php echo $table; ?>&page=<?php echo $total_pages; ?><?php echo $admin_view ? '&admin_view=1' : ''; ?>" class="page-btn">
                            <i class="fa fa-angle-double-right"></i>
                        </a>
                    <?php endif; ?>
                    
                    <span class="page-info">
                        Page <?php echo $page; ?> of <?php echo $total_pages; ?> 
                        (<?php echo $total_count; ?> total records)
                    </span>
                </div>
                <?php endif; ?>
            </div>

            <!-- Database Information -->
            <div class="db-info-section">
                <div class="db-info-card">
                    <div class="db-info-header">
                        <i class="fa fa-info-circle"></i>
                        <h4>Database Information</h4>
                    </div>
                    <div class="db-info-content">
                        <div class="info-row">
                            <span class="info-label">Server:</span>
                            <span class="info-value">Daniel\SQLEXPRESS</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Database:</span>
                            <span class="info-value">Website</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Current Table:</span>
                            <span class="info-value"><?php echo $table; ?></span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Connection:</span>
                            <span class="info-value" style="color: #28a745;">Active</span>
                        </div>
                    </div>
                </div>
                
                <div class="quick-stats">
                    <div class="quick-stat">
                        <i class="fa fa-clock-o"></i>
                        <div>
                            <span class="quick-value">Auto-refresh</span>
                            <span class="quick-label">Every 60 seconds</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <!-- Scripts -->
    <script>
        // Toggle admin view
        function toggleAdminView() {
            const url = new URL(window.location.href);
            const currentView = url.searchParams.get('admin_view') === '1';
            url.searchParams.set('admin_view', currentView ? '0' : '1');
            window.location.href = url.toString();
        }
        
        // Toggle expanded view of long text
        function toggleExpand(element) {
            const shortView = element;
            const fullView = element.nextElementSibling;
            
            if (shortView.style.display !== 'none') {
                shortView.style.display = 'none';
                fullView.style.display = 'block';
            } else {
                shortView.style.display = 'block';
                fullView.style.display = 'none';
            }
        }
        
        // Show all rows (remove pagination)
        function showAllRows() {
            const url = new URL(window.location.href);
            url.searchParams.set('per_page', 'all');
            url.searchParams.delete('page');
            window.location.href = url.toString();
        }
        
        // Auto-refresh page every 60 seconds
        setTimeout(() => {
            window.location.reload();
        }, 60000);
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl + F for search
            if (e.ctrlKey && e.key === 'f') {
                e.preventDefault();
                document.getElementById('search').focus();
            }
            
            // Ctrl + S for export
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                window.location.href = '?table=<?php echo $table; ?>&export=csv';
            }
            
            // Escape to clear search
            if (e.key === 'Escape') {
                const searchInput = document.getElementById('search');
                if (searchInput && searchInput.value) {
                    searchInput.value = '';
                    searchInput.form.submit();
                }
            }
        });
        
        // Make table headers sticky on scroll
        window.addEventListener('scroll', () => {
            const headers = document.querySelectorAll('.data-table th');
            headers.forEach(header => {
                if (window.scrollY > 100) {
                    header.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
                } else {
                    header.style.boxShadow = 'none';
                }
            });
        });
        
        // Responsive table column toggle
        function adjustTableColumns() {
            const table = document.querySelector('.data-table');
            const container = document.querySelector('.data-table-container');
            
            if (window.innerWidth < 768) {
                // On small screens, show horizontal scroll
                table.style.minWidth = '1000px';
            } else {
                table.style.minWidth = '100%';
            }
        }
        
        // Initialize on load
        window.addEventListener('load', () => {
            adjustTableColumns();
            // Add click handler to all expandable cells
            document.querySelectorAll('.data-value.expandable').forEach(cell => {
                cell.addEventListener('click', function() {
                    toggleExpand(this);
                });
            });
        });
        
        // Adjust on resize
        window.addEventListener('resize', adjustTableColumns);
        
        // Copy cell value on double click
        document.addEventListener('dblclick', (e) => {
            if (e.target.classList.contains('data-value') || 
                e.target.classList.contains('number-value') ||
                e.target.classList.contains('date-value')) {
                
                const text = e.target.textContent;
                navigator.clipboard.writeText(text).then(() => {
                    // Show copied notification
                    const notification = document.createElement('div');
                    notification.textContent = 'Copied to clipboard!';
                    notification.style.cssText = `
                        position: fixed;
                        top: 20px;
                        right: 20px;
                        background: #28a745;
                        color: white;
                        padding: 10px 15px;
                        border-radius: 4px;
                        z-index: 9999;
                        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
                    `;
                    document.body.appendChild(notification);
                    setTimeout(() => notification.remove(), 2000);
                });
            }
        });
    </script>
</body>
</html>