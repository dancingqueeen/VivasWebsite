// ===== CUSTOM BOOKING FORM JAVASCRIPT =====

// Global variables
let currentBookingStep = 1;
let travelerCount = 1;
let maxTravelers = 5;

// Initialize booking form
document.addEventListener('DOMContentLoaded', function() {
    console.log('📋 Custom Booking Form Initialized');
    
    // Initialize booking system
    initializeBookingForm();
    
    // Welcome message
    setTimeout(() => {
        showToast('Welcome to VivasTrip Custom Booking! ✨', 'success');
    }, 1000);
});

// Initialize booking form
function initializeBookingForm() {
    // Set default dates
    setDefaultBookingDates();
    
    // Setup event listeners
    setupBookingEventListeners();
    
    // Initialize UI components
    initializeBookingUI();
    
    // Update progress
    updateBookingProgress();
}

// Set default booking dates
function setDefaultBookingDates() {
    const today = new Date();
    const twoWeeksLater = new Date(today);
    twoWeeksLater.setDate(today.getDate() + 14);
    
    const formatDate = (date) => {
        return date.toISOString().split('T')[0];
    };
    
    const startInput = document.getElementById('start_date');
    const endInput = document.getElementById('end_date');
    
    if (startInput && endInput) {
        startInput.value = formatDate(today);
        endInput.value = formatDate(twoWeeksLater);
        
        // Set min dates
        startInput.min = formatDate(today);
        endInput.min = formatDate(today);
        
        // Set max date (1 year from now)
        const oneYearLater = new Date(today);
        oneYearLater.setFullYear(today.getFullYear() + 1);
        startInput.max = formatDate(oneYearLater);
        endInput.max = formatDate(oneYearLater);
    }
}

// Setup booking event listeners
function setupBookingEventListeners() {
    // Date validation
    setupDateValidation();
    
    // Form submission
    setupBookingFormSubmission();
    
    // Real-time validation
    setupRealTimeBookingValidation();
    
    // New booking button
    const newBookingBtn = document.querySelector('.action-buttons .primary-btn');
    if (newBookingBtn && newBookingBtn.textContent.includes('New Booking')) {
        newBookingBtn.addEventListener('click', function(e) {
            e.preventDefault();
            resetBookingForm();
        });
    }
}

// Initialize booking UI
function initializeBookingUI() {
    // Initialize checkboxes
    initializeCheckboxes();
    
    // Add character counters
    addCharacterCounters();
}

// Setup date validation
function setupDateValidation() {
    const startDate = document.getElementById('start_date');
    const endDate = document.getElementById('end_date');
    
    if (startDate && endDate) {
        startDate.addEventListener('change', function() {
            endDate.min = this.value;
            
            if (endDate.value && new Date(endDate.value) < new Date(this.value)) {
                endDate.value = this.value;
            }
        });
        
        endDate.addEventListener('change', function() {
            if (new Date(this.value) < new Date(startDate.value)) {
                showToast('End date cannot be before start date', 'error');
                this.value = startDate.value;
            }
        });
    }
}

// Setup real-time booking validation
function setupRealTimeBookingValidation() {
    document.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('input', function() {
            validateBookingField(this);
            updateBookingProgress();
        });
        
        field.addEventListener('blur', function() {
            validateBookingField(this, true);
        });
    });
    
    // Radio button validation
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', function() {
            validateBookingField(this, true);
            updateBookingProgress();
        });
    });
    
    // Checkbox validation
    document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            validateBookingField(this, true);
            updateBookingProgress();
        });
    });
}

// Validate booking field
function validateBookingField(field, showError = false) {
    const inputGroup = field.closest('.input-group');
    if (!inputGroup) return true;
    
    inputGroup.classList.remove('error');
    const existingError = inputGroup.querySelector('.field-error');
    if (existingError) existingError.remove();
    
    let isValid = true;
    let errorMessage = '';
    
    // Required validation
    if (field.hasAttribute('required') && !field.value.trim() && field.type !== 'radio' && field.type !== 'checkbox') {
        if (showError) errorMessage = 'This field is required';
        isValid = false;
    }
    
    // Radio button validation
    if (field.type === 'radio' && field.hasAttribute('required')) {
        const radioGroup = document.querySelectorAll(`input[name="${field.name}"]`);
        const isChecked = Array.from(radioGroup).some(radio => radio.checked);
        if (!isChecked && showError) {
            errorMessage = `Please select one ${field.name === 'activities' ? 'interest' : 'transportation mode'}`;
            isValid = false;
        }
    }
    
    // Email validation
    if (field.type === 'email' && field.value.trim()) {
        if (!isValidEmail(field.value)) {
            errorMessage = 'Please enter a valid email address';
            isValid = false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && field.value.trim()) {
        if (!isValidPhone(field.value)) {
            errorMessage = 'Please enter a valid phone number';
            isValid = false;
        }
    }
    
    // Number validation for budget
    if (field.id === 'budget' && field.value) {
        if (parseFloat(field.value) < 0) {
            errorMessage = 'Budget cannot be negative';
            isValid = false;
        }
    }
    
    // Update UI
    if (!isValid && showError && errorMessage) {
        inputGroup.classList.add('error');
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

// Validate all form fields
function validateAllFormFields() {
    let isValid = true;
    
    // Primary traveler validation
    const primaryName = document.getElementById('traveler1_name');
    const primaryEmail = document.getElementById('traveler1_email');
    const primaryPhone = document.getElementById('traveler1_phone');
    
    if (!primaryName || !primaryName.value.trim()) {
        if (primaryName) showFieldError(primaryName, 'Primary traveler name is required');
        isValid = false;
    }
    
    if (!primaryEmail || !primaryEmail.value.trim()) {
        if (primaryEmail) showFieldError(primaryEmail, 'Primary traveler email is required');
        isValid = false;
    } else if (primaryEmail && !isValidEmail(primaryEmail.value)) {
        showFieldError(primaryEmail, 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!primaryPhone || !primaryPhone.value.trim()) {
        if (primaryPhone) showFieldError(primaryPhone, 'Primary traveler phone is required');
        isValid = false;
    } else if (primaryPhone && !isValidPhone(primaryPhone.value)) {
        showFieldError(primaryPhone, 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Trip type
    const tripType = document.getElementById('trip_type');
    if (!tripType || !tripType.value) {
        if (tripType) showFieldError(tripType, 'Please select a trip type');
        isValid = false;
    }
    
    // Dates
    const startDate = document.getElementById('start_date');
    const endDate = document.getElementById('end_date');
    
    if (!startDate || !startDate.value || !endDate || !endDate.value) {
        showToast('Please select both start and end dates', 'error');
        isValid = false;
    } else if (new Date(endDate.value) < new Date(startDate.value)) {
        showToast('End date must be after start date', 'error');
        isValid = false;
    }
    
    // Destination
    const destination = document.getElementById('destination');
    if (!destination || !destination.value.trim()) {
        if (destination) showFieldError(destination, 'Please enter a destination');
        isValid = false;
    }
    
    // Accommodation
    const accommodation = document.getElementById('accommodation');
    if (!accommodation || !accommodation.value) {
        if (accommodation) showFieldError(accommodation, 'Please select accommodation preference');
        isValid = false;
    }
    
    // Budget
    const budget = document.getElementById('budget');
    if (!budget || !budget.value || parseFloat(budget.value) <= 0) {
        if (budget) showFieldError(budget, 'Please enter a valid budget per person');
        isValid = false;
    }
    
    // Activities (single selection)
    const activities = document.querySelectorAll('input[name="activities"]');
    const activitySelected = activities.length > 0 ? Array.from(activities).some(activity => activity.checked) : true;
    if (!activitySelected) {
        const activitiesGrid = document.querySelector('.activities-grid');
        if (activitiesGrid) {
            activitiesGrid.classList.add('error');
            const existingError = activitiesGrid.querySelector('.field-error');
            if (!existingError) {
                const errorDiv = document.createElement('div');
                errorDiv.className = 'field-error';
                errorDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please select one primary interest';
                activitiesGrid.querySelector('.input-group').appendChild(errorDiv);
            }
        }
        isValid = false;
    } else {
        const activitiesGrid = document.querySelector('.activities-grid');
        if (activitiesGrid) {
            activitiesGrid.classList.remove('error');
            const existingError = activitiesGrid.querySelector('.field-error');
            if (existingError) existingError.remove();
        }
    }
    
    // Transportation (single selection)
    const transportation = document.querySelectorAll('input[name="transportation"]');
    const transportSelected = transportation.length > 0 ? Array.from(transportation).some(transport => transport.checked) : true;
    if (!transportSelected) {
        const transportationGrid = document.querySelector('.transportation-grid');
        if (transportationGrid) {
            transportationGrid.classList.add('error');
            const existingError = transportationGrid.querySelector('.field-error');
            if (!existingError) {
                const errorDiv = document.createElement('div');
                errorDiv.className = 'field-error';
                errorDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please select one transportation mode';
                transportationGrid.querySelector('.input-group').appendChild(errorDiv);
            }
        }
        isValid = false;
    } else {
        const transportationGrid = document.querySelector('.transportation-grid');
        if (transportationGrid) {
            transportationGrid.classList.remove('error');
            const existingError = transportationGrid.querySelector('.field-error');
            if (existingError) existingError.remove();
        }
    }
    
    return isValid;
}

// Setup booking form submission
function setupBookingFormSubmission() {
    const bookingForm = document.querySelector('.journey-form');
    if (!bookingForm) return;
    
    bookingForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate all fields
        if (!validateAllFormFields()) {
            scrollToFirstError();
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('.submit-btn');
        if (submitBtn) {
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            submitBtn.disabled = true;
        }
        
        try {
            // Prepare form data for database
            const formData = new FormData(this);
            
            // Calculate traveler count
            let count = 1; // Primary traveler is always 1
            for (let i = 2; i <= 5; i++) {
                const nameField = document.getElementById(`traveler${i}_name`);
                if (nameField && nameField.value.trim()) {
                    count++;
                }
            }
            formData.append('traveler_count', count);
            
            // Submit to server
            const response = await fetch('submit_booking.php', {
                method: 'POST',
                body: formData
            });
            
            if (response.ok) {
                const result = await response.text();
                console.log('Server response:', result);
                
                // Show success screen
                navigateToBookingSuccess();
                showToast('Booking request submitted successfully! 🎉', 'success');
            } else {
                throw new Error('Server returned error: ' + response.status);
            }
            
        } catch (error) {
            console.error('Booking submission error:', error);
            showToast('Submission failed. Please try again or contact support.', 'error');
        } finally {
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Booking Request';
                submitBtn.disabled = false;
            }
        }
    });
}

// Navigate to success (show step 2 which is success message)
function navigateToBookingSuccess() {
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    
    if (step1 && step2) {
        step1.style.display = 'none';
        step2.style.display = 'block';
        step2.classList.add('active');
        step1.classList.remove('active');
        
        // Update step indicators
        document.querySelectorAll('.step-indicator').forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        document.querySelectorAll('.step-indicator[data-step="2"]').forEach(indicator => {
            indicator.classList.add('active');
        });
        
        // Update progress bar
        const progressFill = document.getElementById('bookingProgress');
        if (progressFill) {
            progressFill.style.width = '100%';
        }
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Update booking progress
function updateBookingProgress() {
    const progressFill = document.getElementById('bookingProgress');
    if (!progressFill) return;
    
    // Calculate progress based on filled required fields
    const requiredFields = document.querySelectorAll('#step1 input[required], #step1 select[required], #step1 input[type="radio"][required]');
    const filledFields = Array.from(requiredFields).filter(field => {
        if (field.type === 'radio') {
            const name = field.name;
            const checked = document.querySelector(`input[name="${name}"]:checked`);
            return checked !== null;
        }
        return field.value.trim() !== '';
    }).length;
    
    const progress = Math.min((filledFields / requiredFields.length) * 100, 100);
    progressFill.style.width = `${progress}%`;
}

// Reset booking form
function resetBookingForm() {
    // Reset form
    const bookingForm = document.querySelector('.journey-form');
    if (bookingForm) {
        bookingForm.reset();
    }
    
    // Reset dates
    setDefaultBookingDates();
    
    // Clear validation states
    document.querySelectorAll('.input-group').forEach(group => {
        group.classList.remove('error');
        const errorDiv = group.querySelector('.field-error');
        if (errorDiv) errorDiv.remove();
    });
    
    // Clear activities and transportation grid errors
    const activitiesGrid = document.querySelector('.activities-grid');
    if (activitiesGrid) {
        activitiesGrid.classList.remove('error');
        const errorDiv = activitiesGrid.querySelector('.field-error');
        if (errorDiv) errorDiv.remove();
    }
    
    const transportationGrid = document.querySelector('.transportation-grid');
    if (transportationGrid) {
        transportationGrid.classList.remove('error');
        const errorDiv = transportationGrid.querySelector('.field-error');
        if (errorDiv) errorDiv.remove();
    }
    
    // Go back to step 1
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    if (step1 && step2) {
        step2.style.display = 'none';
        step1.style.display = 'block';
        step1.classList.add('active');
        step2.classList.remove('active');
        
        // Reset step indicators
        document.querySelectorAll('.step-indicator').forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        document.querySelectorAll('.step-indicator[data-step="1"]').forEach(indicator => {
            indicator.classList.add('active');
        });
    }
    
    // Update progress
    updateBookingProgress();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Show reset confirmation
    setTimeout(() => {
        showToast('Booking form reset! Ready for new booking ✨', 'success');
    }, 500);
}

// ===== UI UTILITIES =====

// Initialize checkboxes
function initializeCheckboxes() {
    document.querySelectorAll('.checkbox-label input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updateBookingProgress();
        });
    });
}

// Add character counters
function addCharacterCounters() {
    document.querySelectorAll('textarea, input[type="text"]').forEach(input => {
        if (input.maxLength > 0) {
            const counter = document.createElement('span');
            counter.className = 'char-count';
            input.parentNode.style.position = 'relative';
            input.parentNode.appendChild(counter);
            
            updateCharCounter(input, counter);
            
            input.addEventListener('input', () => updateCharCounter(input, counter));
        }
    });
}

// Update character counter
function updateCharCounter(input, counter) {
    const length = input.value.length;
    const maxLength = input.maxLength || 255;
    counter.textContent = `${length}/${maxLength}`;
    
    counter.classList.remove('warning', 'error');
    if (length > maxLength * 0.9) {
        counter.classList.add('error');
    } else if (length > maxLength * 0.7) {
        counter.classList.add('warning');
    }
}

// ===== HELPER FUNCTIONS =====

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation helper
function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 7; // Relaxed validation for international numbers
}

// Show field error
function showFieldError(field, message) {
    const inputGroup = field.closest('.input-group');
    if (!inputGroup) return;
    
    // Remove existing error
    const existingError = inputGroup.querySelector('.field-error');
    if (existingError) existingError.remove();
    
    // Add new error
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    
    inputGroup.appendChild(errorDiv);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (inputGroup.contains(errorDiv)) {
            errorDiv.style.opacity = '0';
            setTimeout(() => errorDiv.remove(), 300);
        }
    }, 5000);
}

// Scroll to first error
function scrollToFirstError() {
    const firstError = document.querySelector('.input-group.error, .activities-grid.error, .transportation-grid.error');
    if (firstError) {
        firstError.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        const input = firstError.querySelector('input, select, textarea');
        if (input) input.focus();
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 
                         type === 'error' ? 'exclamation-circle' : 
                         'exclamation-triangle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast');
    if (existingToasts.length > 3) {
        existingToasts[0].remove();
    }
    
    // Auto-remove
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) toast.remove();
        }, 300);
    }, 4000);
}

// Export functions for global access
window.showToast = showToast;