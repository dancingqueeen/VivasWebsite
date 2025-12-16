<?php
// Include database connection
include 'connect.php';

// Collect POST data
$traveler1_name = $_POST['traveler1_name'] ?? '';
$traveler1_email = $_POST['traveler1_email'] ?? '';
$traveler1_phone = $_POST['traveler1_phone'] ?? '';

$traveler2_name = $_POST['traveler2_name'] ?? '';
$traveler2_email = $_POST['traveler2_email'] ?? '';
$traveler2_phone = $_POST['traveler2_phone'] ?? '';

$traveler3_name = $_POST['traveler3_name'] ?? '';
$traveler3_email = $_POST['traveler3_email'] ?? '';
$traveler3_phone = $_POST['traveler3_phone'] ?? '';

$traveler4_name = $_POST['traveler4_name'] ?? '';
$traveler4_email = $_POST['traveler4_email'] ?? '';
$traveler4_phone = $_POST['traveler4_phone'] ?? '';

$traveler5_name = $_POST['traveler5_name'] ?? '';
$traveler5_email = $_POST['traveler5_email'] ?? '';
$traveler5_phone = $_POST['traveler5_phone'] ?? '';

$trip_type = $_POST['trip_type'] ?? '';
$start_date = $_POST['start_date'] ?? '';
$end_date = $_POST['end_date'] ?? '';
$flexible_dates = isset($_POST['flexible_dates']) ? 1 : 0;
$destination = $_POST['destination'] ?? '';
$accommodation = $_POST['accommodation'] ?? '';
$budget = $_POST['budget'] ?? 0;
$activities = $_POST['activities'] ?? '';
$special_requests = $_POST['special_requests'] ?? '';
$transportation = $_POST['transportation'] ?? '';
$emergency_name = $_POST['emergency_name'] ?? '';
$emergency_phone = $_POST['emergency_phone'] ?? '';

// Validate required fields
if (empty($traveler1_name) || empty($traveler1_email) || empty($traveler1_phone) || 
    empty($trip_type) || empty($start_date) || empty($end_date) || 
    empty($destination) || empty($accommodation) || empty($budget) || 
    empty($activities) || empty($transportation)) {
    
    // Show error page
    showErrorPage('Missing required fields. Please fill in all required fields.');
    exit();
}

// SQL Insert
$sql = "INSERT INTO Bookings (
    traveler1_name, traveler1_email, traveler1_phone,
    traveler2_name, traveler2_email, traveler2_phone,
    traveler3_name, traveler3_email, traveler3_phone,
    traveler4_name, traveler4_email, traveler4_phone,
    traveler5_name, traveler5_email, traveler5_phone,
    trip_type, start_date, end_date, flexible_dates, destination,
    accommodation, budget, activities, special_requests, transportation,
    emergency_name, emergency_phone, submission_date
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, GETDATE())";

$params = [
    $traveler1_name, $traveler1_email, $traveler1_phone,
    $traveler2_name, $traveler2_email, $traveler2_phone,
    $traveler3_name, $traveler3_email, $traveler3_phone,
    $traveler4_name, $traveler4_email, $traveler4_phone,
    $traveler5_name, $traveler5_email, $traveler5_phone,
    $trip_type, $start_date, $end_date, $flexible_dates, $destination,
    $accommodation, $budget, $activities, $special_requests, $transportation,
    $emergency_name, $emergency_phone
];

$stmt = sqlsrv_query($dbConnection, $sql, $params);

if ($stmt === false) {
    $error = sqlsrv_errors();
    showErrorPage('Database error: ' . ($error[0]['message'] ?? 'Unknown error'));
    exit();
}

// Close connection
sqlsrv_close($dbConnection);

// Show success page
showSuccessPage($traveler1_name, $destination, $trip_type);

// Function to show success page
function showSuccessPage($travelerName, $destination, $tripType) {
    // Start output
    echo '<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Booking Success | VivasTrip</title>
        
        <!-- Load stylesheets -->
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        
        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&display=swap" rel="stylesheet">
        
        <!-- Font Awesome 4.7.0 for compatibility -->
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
        
        <!-- Your stylesheets -->
        <link rel="stylesheet" href="../home/style.css">
        <link rel="stylesheet" href="custom.css">
        
        <!-- Favicon -->
        <link rel="icon" type="image/x-icon" href="data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'><text y=\'.9em\' font-size=\'90\'>🧭</text></svg>">
    </head>
    <body>
    <header class="header">
        <div class="container">
            <nav class="navbar navbar-expand-lg navbar-dark">
                <a class="navbar-brand" href="../home/index.html">
                    <span class="brand-glow">Vivas Trip</span>
                    <small class="slogan">Explore More. Worry Less.</small>
                </a>
                
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <a class="nav-link" href="../home/index.html">
                                <i class="fa fa-home me-1"></i>Home
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="../booking/booking.html">
                                <i class="fa fa-plane me-1"></i>Book a Trip
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link active" href="custom.html">
                                <i class="fa fa-cogs me-1"></i>Custom Booking
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="../deals/deals.html">
                                <i class="fa fa-percent me-1"></i>Special Deals
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="../maps/maps.html">
                                <i class="fa fa-map-marker me-1"></i>Maps
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="../contact/contact.html">
                                <i class="fa fa-envelope me-1"></i>Contact Us
                            </a>
                        </li>
                    </ul>
                    
                    <div class="header-actions ms-3">
                        <a href="../Login/dummy/index.html" class="login-btn">
                            <i class="fa fa-user me-1"></i>Logout
                        </a>
                    </div>
                </div>
            </nav>
        </div>
    </header>

    <main class="custom-booking-page">
        <div class="background-elements">
            <div class="bg-circle circle-1"></div>
            <div class="bg-circle circle-2"></div>
            <div class="bg-circle circle-3"></div>
        </div>

        <div class="content-background">
            <div class="main-container">
                <div class="container">
                    <!-- Progress Steps -->
                    <div class="journey-steps">
                        <div class="step-indicator" data-step="1">
                            <div class="step-dot">
                                <span>1</span>
                            </div>
                            <span class="step-name">Traveler Details</span>
                        </div>
                        <div class="step-line"></div>
                        <div class="step-indicator" data-step="2">
                            <div class="step-dot">
                                <span>2</span>
                            </div>
                            <span class="step-name">Trip Details</span>
                        </div>
                        <div class="step-line"></div>
                        <div class="step-indicator active" data-step="3">
                            <div class="step-dot">
                                <span>3</span>
                            </div>
                            <span class="step-name">Complete</span>
                        </div>
                    </div>

                    <!-- Progress Bar -->
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 100%"></div>
                    </div>

                    <!-- Success Screen -->
                    <div class="success-screen">
                        <div class="success-icon">
                            <div class="icon-circle">
                                <i class="fas fa-check"></i>
                            </div>
                        </div>
                        
                        <div class="success-content">
                            <h2>Booking Request Submitted! ✨</h2>
                            <p class="success-message">
                                Thank you <strong>' . htmlspecialchars($travelerName) . '</strong> for your custom booking request. 
                                Our travel experts will review your ' . htmlspecialchars($tripType) . ' to ' . 
                                htmlspecialchars($destination) . ' and contact you within 24 hours with personalized options.
                            </p>
                            
                            <div class="next-steps">
                                <h3><i class="fas fa-clock"></i> What Happens Next:</h3>
                                <ul>
                                    <li><i class="fas fa-check-circle"></i> Expert review of your preferences</li>
                                    <li><i class="fas fa-check-circle"></i> Personalized itinerary options</li>
                                    <li><i class="fas fa-check-circle"></i> Contact within 24 hours</li>
                                    <li><i class="fas fa-check-circle"></i> Customized pricing & packages</li>
                                </ul>
                            </div>
                            
                            <div class="contact-card">
                                <div class="contact-icon">
                                    <i class="fas fa-headset"></i>
                                </div>
                                <div class="contact-details">
                                    <h4>Need Immediate Assistance?</h4>
                                    <p class="phone-large">0917-123-4567</p>
                                    <p class="availability">Available 24/7 • Group Travel Specialists</p>
                                </div>
                            </div>
                            
                            <div class="action-buttons">
                                <a href="custom.html" class="primary-btn">
                                    <i class="fas fa-plus"></i>
                                    New Booking Request
                                </a>
                                <a href="../home/index.html" class="secondary-btn">
                                    <i class="fas fa-home"></i>
                                    Back to Home
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="row">
                <div class="col-md-3">
                    <h4 class="brand-glow">Vivas Trip</h4>
                    <p>Your trusted partner for unforgettable travel experiences. Discover the world with confidence and create memories that last a lifetime.</p>
                </div>
                <div class="col-md-3">
                    <h4>Features</h4>
                    <p>Deals and Offers</p>
                    <p>Customer Reviews</p>
                    <p>Cancellation Policy</p>
                </div>
                <div class="col-md-3">
                    <h4>Quick Contact</h4>
                    <p><i class="fas fa-phone-square"></i> 0917-123-4567</p>
                    <p><i class="fas fa-envelope"></i> hello@vivastrip.com</p>
                    <p><i class="fas fa-home"></i> 123 Travel Street, Adventure City</p>
                </div>
                <div class="col-md-3">
                    <h4>Follow Us</h4>
                    <p><i class="fab fa-facebook"></i> Facebook</p>
                    <p><i class="fab fa-youtube"></i> YouTube</p>
                    <p><i class="fab fa-twitter"></i> Twitter</p>
                </div>
            </div>
            <hr>
            <p class="copyright">Made with <i class="fas fa-heart"></i> by Vivas Trip Team</p>
        </div>
    </footer>

    <!-- Add Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    
    <!-- Add JavaScript for animations -->
    <script>
    document.addEventListener("DOMContentLoaded", function() {
        // Animate progress bar
        const progressFill = document.querySelector(".progress-fill");
        if (progressFill) {
            setTimeout(() => {
                progressFill.style.transition = "width 1s ease";
                progressFill.style.width = "100%";
            }, 500);
        }
        
        // Show welcome message
        setTimeout(() => {
            showToast("Booking submitted successfully! ✨", "success");
        }, 1000);
    });
    
    // Toast notification function
    function showToast(message, type = "success") {
        const toast = document.createElement("div");
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === "success" ? "check-circle" : 
                             type === "error" ? "exclamation-circle" : 
                             "exclamation-triangle"}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(toast);
        
        // Remove existing toasts
        const existingToasts = document.querySelectorAll(".toast");
        if (existingToasts.length > 3) {
            existingToasts[0].remove();
        }
        
        // Auto-remove
        setTimeout(() => {
            toast.style.animation = "slideOutRight 0.3s ease";
            setTimeout(() => {
                if (toast.parentNode) toast.remove();
            }, 300);
        }, 4000);
    }
    </script>
    
    <!-- Add CSS for toast -->
    <style>
    .toast {
        position: fixed;
        top: 100px;
        right: 30px;
        background: white;
        padding: 15px 25px;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        border-left: 4px solid #4A7729;
        max-width: 400px;
    }
    
    .toast.success {
        border-left-color: #4A7729;
    }
    
    .toast.error {
        border-left-color: #A23C26;
    }
    
    .toast.warning {
        border-left-color: #FF9800;
    }
    
    .toast i {
        font-size: 20px;
    }
    
    .toast.success i {
        color: #4A7729;
    }
    
    .toast.error i {
        color: #A23C26;
    }
    
    .toast.warning i {
        color: #FF9800;
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    </style>
    </body>
    </html>';
}

// Function to show error page
function showErrorPage($errorMessage) {
    echo '<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Booking Error | VivasTrip</title>
        
        <!-- Load stylesheets -->
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        
        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&display=swap" rel="stylesheet">
        
        <!-- Your stylesheets -->
        <link rel="stylesheet" href="../home/style.css">
        <link rel="stylesheet" href="custom.css">
    </head>
    <body>
    <header class="header">
        <div class="container">
            <nav class="navbar navbar-expand-lg navbar-dark">
                <a class="navbar-brand" href="../home/index.html">
                    <span class="brand-glow">Vivas Trip</span>
                    <small class="slogan">Explore More. Worry Less.</small>
                </a>
            </nav>
        </div>
    </header>

    <main class="custom-booking-page">
        <div class="content-background">
            <div class="main-container">
                <div class="container">
                    <div class="success-screen" style="max-width: 600px;">
                        <div class="icon-circle" style="background: linear-gradient(135deg, #A23C26, #8b2c1a);">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        
                        <div class="success-content">
                            <h2 style="color: #A23C26; background: linear-gradient(135deg, #A23C26, #FF9800);">Submission Error</h2>
                            <p class="success-message">
                                ' . htmlspecialchars($errorMessage) . '
                            </p>
                            
                            <div class="action-buttons" style="margin-top: 40px;">
                                <a href="javascript:history.back()" class="primary-btn" style="background: linear-gradient(135deg, #A23C26, #8b2c1a); border-color: #A23C26;">
                                    <i class="fas fa-arrow-left"></i>
                                    Go Back
                                </a>
                                <a href="custom.html" class="secondary-btn">
                                    <i class="fas fa-redo"></i>
                                    Try Again
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
    </body>
    </html>';
}
?>