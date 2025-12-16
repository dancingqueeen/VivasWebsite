// Contact Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Leaflet Map
    initializeOfficeMap();
    
    // Form Validation
    setupFormValidation();
    
    // File Upload Preview
    setupFileUpload();
    
    // Smooth Scrolling for FAQ Links
    setupSmoothScrolling();
    
    // Social Media Modals
    setupSocialMediaModals();
    
    // FAQ Modals
    setupFAQModals();
    
    // Privacy Policy Modal
    setupPrivacyPolicyModal();
    
    // Mobile Menu Toggle
    setupMobileMenu();
});

// Initialize Office Location Map
function initializeOfficeMap() {
    const officeLocation = [14.5547, 121.0244]; // Makati City coordinates
    
    const map = L.map('officeMap').setView(officeLocation, 16);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Custom Icon
    const travelIcon = L.divIcon({
        html: '<i class="fa fa-plane" style="color: #FFD51C; font-size: 30px;"></i>',
        iconSize: [30, 30],
        className: 'travel-marker'
    });
    
    // Add Marker
    L.marker(officeLocation, { icon: travelIcon })
        .addTo(map)
        .bindPopup(`
            <div class="map-popup">
                <h4><i class="fa fa-map-marker"></i> VivasTrip Office</h4>
                <p>123 Travel Street, Makati City</p>
                <p>Metro Manila, Philippines 1200</p>
                <a href="https://maps.google.com/?q=14.5547,121.0244" target="_blank" class="directions-btn">
                    <i class="fa fa-directions"></i> Get Directions
                </a>
            </div>
        `)
        .openPopup();
    
    // Add Circle around office
    L.circle(officeLocation, {
        color: '#FFD51C',
        fillColor: '#FFD51C',
        fillOpacity: 0.2,
        radius: 100
    }).addTo(map);
}
// Form Validation and Submission
function setupFormValidation() {
    const contactForm = document.getElementById('contactForm');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    
    // Phone Number Validation
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            value = formatPhoneNumber(value);
        }
        e.target.value = value;
    });
    
    // Email Validation
    emailInput.addEventListener('blur', function() {
        const email = this.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email && !emailRegex.test(email)) {
            showInputError(this, 'Please enter a valid email address');
        } else {
            clearInputError(this);
        }
    });
    
    // Form Submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default submission
        
        // Validate all required fields
        const requiredFields = this.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                showInputError(field, 'This field is required');
                isValid = false;
            } else {
                clearInputError(field);
            }
        });
        
        // Validate email format
        if (emailInput.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
            showInputError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate phone number (at least 10 digits)
        if (phoneInput.value && phoneInput.value.replace(/\D/g, '').length < 10) {
            showInputError(phoneInput, 'Please enter a valid phone number');
            isValid = false;
        }
        
        if (!isValid) {
            // Show error message
            const errorMessage = document.createElement('div');
            errorMessage.className = 'validation-error';
            errorMessage.innerHTML = '<i class="fa fa-exclamation-triangle"></i> Please fix the errors above before submitting.';
            errorMessage.style.cssText = `
                background: #A23C26;
                color: white;
                padding: 15px;
                border-radius: 8px;
                margin-bottom: 20px;
                display: flex;
                align-items: center;
                gap: 10px;
            `;
            
            // Remove any existing error message
            const existingError = document.querySelector('.validation-error');
            if (existingError) {
                existingError.remove();
            }
            
            // Insert error message after the form header
            const cardHeader = document.querySelector('.contact-form-card .card-header');
            if (cardHeader) {
                cardHeader.parentNode.insertBefore(errorMessage, cardHeader.nextSibling);
            }
            
            // Scroll to first error
            const firstError = contactForm.querySelector('[required]');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
            
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Create FormData object
        const formData = new FormData(this);
        
        // Add additional validation
        console.log('Submitting form data...');
        console.log('Name:', formData.get('name'));
        console.log('Email:', formData.get('email'));
        console.log('Phone:', formData.get('phone'));
        console.log('Subject:', formData.get('subject'));
        console.log('Message:', formData.get('message'));
        
        // Send data to PHP using fetch API
        fetch('save-contact.php', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.text();
        })
        .then(data => {
            console.log('Success:', data);
            
            // Show success message
            showSuccessMessage();
            
            // Reset form
            contactForm.reset();
            
            // Clear any auto-saved data
            localStorage.removeItem('contactFormDraft');
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        })
        .catch((error) => {
            console.error('Error:', error);
            
            // Show error message
            showErrorMessage('Failed to send message. Please try again or call us directly.');
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
    });
}
// Show Error Message
function showErrorMessage(message) {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'server-error-message';
    errorMessage.innerHTML = `
        <div class="error-content">
            <div class="error-icon">
                <i class="fa fa-exclamation-triangle"></i>
            </div>
            <h4>Submission Failed!</h4>
            <p>${message}</p>
            <p>You can also contact us directly at <strong>0917-123-4567</strong></p>
            <button class="close-error">Try Again</button>
        </div>
    `;
    
    // Add styles
    errorMessage.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        animation: fadeIn 0.3s ease;
        padding: 20px;
        box-sizing: border-box;
    `;
    
    document.body.appendChild(errorMessage);
    
    // Style the error content
    const errorContent = errorMessage.querySelector('.error-content');
    errorContent.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 20px;
        text-align: center;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: slideUp 0.5s ease;
    `;
    
    // Style the icon
    const errorIcon = errorMessage.querySelector('.error-icon i');
    errorIcon.style.cssText = `
        color: #A23C26;
        font-size: 60px;
        margin-bottom: 20px;
    `;
    
    // Style the button
    const closeBtn = errorMessage.querySelector('.close-error');
    closeBtn.style.cssText = `
        background: #A23C26;
        color: white;
        border: none;
        padding: 12px 30px;
        border-radius: 25px;
        font-weight: 600;
        cursor: pointer;
        margin-top: 20px;
        transition: all 0.3s ease;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = '#005587';
        this.style.transform = 'translateY(-2px)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = '#A23C26';
        this.style.transform = 'translateY(0)';
    });
    
    // Close button functionality
    closeBtn.addEventListener('click', function() {
        errorMessage.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            errorMessage.remove();
        }, 300);
    });
}

// Format Phone Number
function formatPhoneNumber(phoneNumber) {
    const cleaned = phoneNumber.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{4})(\d{3})(\d{4})$/);
    if (match) {
        return match[1] + '-' + match[2] + '-' + match[3];
    }
    return phoneNumber;
}

// Show Input Error
function showInputError(input, message) {
    const formGroup = input.closest('.form-group');
    const errorDiv = formGroup.querySelector('.error-message') || document.createElement('div');
    
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `<i class="fa fa-exclamation-circle"></i> ${message}`;
    errorDiv.style.cssText = `
        color: #A23C26;
        font-size: 0.9rem;
        margin-top: 8px;
        display: flex;
        align-items: center;
        gap: 8px;
    `;
    
    if (!formGroup.querySelector('.error-message')) {
        formGroup.appendChild(errorDiv);
    }
    
    input.style.borderColor = '#A23C26';
    input.style.boxShadow = '0 0 0 4px rgba(162, 60, 38, 0.1)';
}

// Clear Input Error
function clearInputError(input) {
    const formGroup = input.closest('.form-group');
    const errorDiv = formGroup.querySelector('.error-message');
    
    if (errorDiv) {
        errorDiv.remove();
    }
    
    input.style.borderColor = '#F5F5F5';
    input.style.boxShadow = 'none';
}

// Show Success Message
function showSuccessMessage() {
    // Create success message element
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div class="success-content">
            <div class="success-icon">
                <i class="fa fa-check-circle"></i>
            </div>
            <h4>Message Sent Successfully!</h4>
            <p>Thank you for contacting VivasTrip. Our travel experts will get back to you within 24 hours.</p>
            <p>For urgent inquiries, please call <strong>0917-123-4567</strong></p>
            <button class="close-success">Continue</button>
        </div>
    `;
    
    // Add styles
    successMessage.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        animation: fadeIn 0.3s ease;
        padding: 20px;
        box-sizing: border-box;
    `;
    
    document.body.appendChild(successMessage);
    
    // Add success content styles
    const successContent = successMessage.querySelector('.success-content');
    successContent.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 20px;
        text-align: center;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: slideUp 0.5s ease;
    `;
    
    // Add icon styles
    const successIcon = successMessage.querySelector('.success-icon i');
    successIcon.style.cssText = `
        color: #4A7729;
        font-size: 60px;
        margin-bottom: 20px;
    `;
    
    // Add button styles
    const closeBtn = successMessage.querySelector('.close-success');
    closeBtn.style.cssText = `
        background: #FFD51C;
        color: #000;
        border: none;
        padding: 12px 30px;
        border-radius: 25px;
        font-weight: 600;
        cursor: pointer;
        margin-top: 20px;
        transition: all 0.3s ease;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = '#005587';
        this.style.color = 'white';
        this.style.transform = 'translateY(-2px)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = '#FFD51C';
        this.style.color = '#000';
        this.style.transform = 'translateY(0)';
    });
    
    // Close button functionality
    closeBtn.addEventListener('click', function() {
        successMessage.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            successMessage.remove();
        }, 300);
    });
    
    // Add keyframe animations
    if (!document.querySelector('#successAnimations')) {
        const animations = document.createElement('style');
        animations.id = 'successAnimations';
        animations.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(animations);
    }
}

// Setup File Upload Preview
function setupFileUpload() {
    const fileInput = document.getElementById('itineraryFile');
    const fileLabel = document.querySelector('.file-label');
    
    if (fileInput && fileLabel) {
        fileInput.addEventListener('change', function() {
            const fileName = this.files[0]?.name || 'No file chosen';
            const fileSize = this.files[0]?.size || 0;
            const maxSize = 5 * 1024 * 1024; // 5MB
            
            if (fileSize > maxSize) {
                alert('File size exceeds 5MB limit. Please choose a smaller file.');
                this.value = '';
                fileLabel.innerHTML = '<i class="fa fa-upload"></i> Upload File';
                return;
            }
            
            if (fileName !== 'No file chosen') {
                fileLabel.innerHTML = `<i class="fa fa-file"></i> ${fileName}`;
                
                
                // Show file size
                const fileNote = document.querySelector('.file-note');
                if (fileNote) {
                    const sizeInMB = (fileSize / (1024 * 1024)).toFixed(2);
                    fileNote.textContent = `File size: ${sizeInMB} MB`;
                }
            }
        });
    }
}

// Setup Smooth Scrolling
function setupSmoothScrolling() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's an internal link
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Setup Social Media Modals
function setupSocialMediaModals() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.classList.contains('facebook') ? 'Facebook' :
                           this.classList.contains('instagram') ? 'Instagram' :
                           this.classList.contains('twitter') ? 'Twitter' : 'LinkedIn';
            
            showSocialMediaModal(platform);
        });
    });
}

// Show Social Media Modal
function showSocialMediaModal(platform) {
    const modal = document.createElement('div');
    modal.className = 'social-modal';
    
    const platforms = {
        Facebook: {
            icon: 'fa-facebook',
            color: '#1877F2',
            url: 'https://facebook.com/vivastrip',
            username: '@vivastrip',
            followers: '45.2K'
        },
        Instagram: {
            icon: 'fa-instagram',
            color: '#E4405F',
            url: 'https://instagram.com/vivastrip',
            username: '@vivastrip',
            followers: '38.7K'
        },
        Twitter: {
            icon: 'fa-twitter',
            color: '#1DA1F2',
            url: 'https://twitter.com/vivastrip',
            username: '@vivastrip',
            followers: '23.1K'
        },
        LinkedIn: {
            icon: 'fa-linkedin',
            color: '#0A66C2',
            url: 'https://linkedin.com/company/vivastrip',
            username: 'VivasTrip',
            followers: '15.8K'
        }
    };
    
    const data = platforms[platform];
    
    modal.innerHTML = `
        <div class="social-modal-content">
            <div class="social-modal-icon" style="background: ${data.color}15; border-color: ${data.color};">
                <i class="fa ${data.icon}" style="color: ${data.color}; font-size: 48px;"></i>
            </div>
            
            <h3 style="color: var(--natgeo-dark-gray); margin-bottom: 20px; font-size: 2rem;">${platform}</h3>
            
            <div class="social-stats">
                <div class="stat-item">
                    <div style="color: var(--natgeo-dark-gray); margin-bottom: 5px;">Username</div>
                    <div style="color: ${data.color}; font-weight: 700; font-size: 1.3rem;">${data.username}</div>
                </div>
                <div class="stat-item">
                    <div style="color: var(--natgeo-dark-gray); margin-bottom: 5px;">Followers</div>
                    <div style="color: var(--natgeo-ocean-blue); font-weight: 700; font-size: 1.3rem;">${data.followers}</div>
                </div>
                <div class="stat-item">
                    <div style="color: var(--natgeo-dark-gray); margin-bottom: 5px;">URL</div>
                    <div style="color: var(--natgeo-ocean-blue); font-weight: 600; font-size: 1.1rem;">${data.url}</div>
                </div>
            </div>
            
            <div style="margin: 25px 0;">
                <p style="color: var(--natgeo-dark-gray); line-height: 1.6;">
                    Follow us on ${platform} for the latest travel deals, destination inspiration, and travel tips.
                    ${platform === 'Instagram' ? 'We share beautiful travel photos daily!' : ''}
                    ${platform === 'Facebook' ? 'Join our community of travel enthusiasts!' : ''}
                    ${platform === 'Twitter' ? 'Get real-time travel updates and offers!' : ''}
                    ${platform === 'LinkedIn' ? 'Connect with us for business and partnership opportunities!' : ''}
                </p>
            </div>
            
            <div class="modal-actions">
                <button class="modal-btn" style="background: ${data.color}; color: white;" onclick="window.open('${data.url}', '_blank'); this.closest('.social-modal').remove();">
                    <i class="fa fa-external-link"></i> Visit ${platform}
                </button>
                <button class="modal-btn close-modal">
                    <i class="fa fa-times"></i> Close
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', function() {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    });
    
    // Close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    });
}

// Setup Privacy Policy Modal
function setupPrivacyPolicyModal() {
    const privacyLinks = document.querySelectorAll('.privacy-policy-link');
    
    privacyLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showPrivacyPolicyModal();
        });
    });
}

// Show Privacy Policy Modal
function showPrivacyPolicyModal() {
    const modal = document.createElement('div');
    modal.className = 'privacy-modal';
    
    modal.innerHTML = `
        <div class="privacy-modal-content">
            <div class="privacy-header">
                <i class="fa fa-shield"></i>
                <h3>VivasTrip Privacy Policy</h3>
                <p class="last-updated">Last Updated: December 2023</p>
            </div>
            
            <div class="privacy-content">
                <div class="privacy-section">
                    <h4><i class="fa fa-info-circle"></i> Information We Collect</h4>
                    <p>We collect information to provide better services to all our users. This includes:</p>
                    <ul>
                        <li><strong>Personal Information:</strong> Name, email address, phone number, passport details when you book with us</li>
                        <li><strong>Travel Information:</strong> Booking details, travel preferences, special requirements</li>
                        <li><strong>Payment Information:</strong> Secure payment details (processed through encrypted channels)</li>
                        <li><strong>Communication Data:</strong> Emails, chat messages, and feedback you send us</li>
                    </ul>
                </div>
                
                <div class="privacy-section">
                    <h4><i class="fa fa-lock"></i> How We Use Your Information</h4>
                    <p>Your information helps us to:</p>
                    <ul>
                        <li>Process and manage your travel bookings</li>
                        <li>Provide customer support and emergency assistance</li>
                        <li>Send important travel updates and notifications</li>
                        <li>Improve our services and personalize your experience</li>
                        <li>Comply with legal requirements and regulations</li>
                    </ul>
                </div>
                
                <div class="privacy-section">
                    <h4><i class="fa fa-share-alt"></i> Information Sharing</h4>
                    <p>We only share your information when necessary:</p>
                    <ul>
                        <li><strong>Travel Partners:</strong> Airlines, hotels, and tour operators to fulfill your bookings</li>
                        <li><strong>Service Providers:</strong> Payment processors and IT service providers</li>
                        <li><strong>Legal Requirements:</strong> When required by law or to protect rights and safety</li>
                        <li><strong>Emergency Situations:</strong> With authorities in case of travel emergencies</li>
                    </ul>
                    <p>We never sell your personal information to third parties.</p>
                </div>
                
                <div class="privacy-highlight">
                    <i class="fa fa-exclamation-triangle"></i>
                    <strong>Important:</strong> For international travel, we may need to share passport information with immigration authorities as required by destination countries.
                </div>
                
                <div class="privacy-section">
                    <h4><i class="fa fa-database"></i> Data Security</h4>
                    <p>We implement appropriate security measures including:</p>
                    <ul>
                        <li>SSL encryption for all data transmissions</li>
                        <li>Secure servers with firewall protection</li>
                        <li>Regular security audits and updates</li>
                        <li>Limited access to personal data for authorized personnel only</li>
                        <li>Secure payment processing through PCI-DSS compliant providers</li>
                    </ul>
                </div>
                
                <div class="privacy-section">
                    <h4><i class="fa fa-calendar"></i> Data Retention</h4>
                    <p>We retain your information for:</p>
                    <ul>
                        <li><strong>Active Customers:</strong> 7 years from last booking for service purposes</li>
                        <li><strong>Travel Records:</strong> 10 years for legal and regulatory compliance</li>
                        <li><strong>Financial Records:</strong> 7 years for accounting and tax purposes</li>
                        <li><strong>Marketing Data:</strong> Until you unsubscribe or request deletion</li>
                    </ul>
                </div>
                
                <div class="privacy-contact-info">
                    <h5><i class="fa fa-envelope"></i> Contact Our Data Protection Officer</h5>
                    <p><i class="fa fa-user"></i> Data Protection Officer: Maria Santos</p>
                    <p><i class="fa fa-phone"></i> Phone: 0917-123-4567 (Ext. 101)</p>
                    <p><i class="fa fa-envelope"></i> Email: dpo@vivastrip.com</p>
                    <p><i class="fa fa-clock-o"></i> Available: Monday-Friday, 9AM-5PM PST</p>
                </div>
                
                <div class="privacy-section">
                    <h4><i class="fa fa-gavel"></i> Your Rights</h4>
                    <p>You have the right to:</p>
                    <ul>
                        <li>Access your personal information we hold</li>
                        <li>Correct inaccurate or incomplete data</li>
                        <li>Request deletion of your data (subject to legal requirements)</li>
                        <li>Object to processing of your data</li>
                        <li>Withdraw consent at any time</li>
                        <li>Lodge a complaint with the National Privacy Commission</li>
                    </ul>
                </div>
                
                <div class="privacy-section">
                    <h4><i class="fa fa-globe"></i> International Data Transfers</h4>
                    <p>As a travel agency, we may transfer your data to:</p>
                    <ul>
                        <li>International airlines and hotels</li>
                        <li>Tour operators in destination countries</li>
                        <li>Immigration authorities for visa processing</li>
                        <li>Cloud servers located in secure data centers</li>
                    </ul>
                    <p>We ensure all international transfers comply with data protection regulations.</p>
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="modal-btn" style="background: var(--natgeo-ocean-blue); color: white;" onclick="this.closest('.privacy-modal').remove();">
                    <i class="fa fa-check"></i> I Understand
                </button>
                <button class="modal-btn close-modal">
                    <i class="fa fa-times"></i> Close
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtns = modal.querySelectorAll('.close-modal, .modal-btn');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                modal.remove();
            }, 300);
        });
    });
    
    // Close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    });
}

// Setup FAQ Modals
function setupFAQModals() {
    const faqLinks = document.querySelectorAll('.faq-link');
    
    faqLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const faqType = this.getAttribute('data-faq');
            
            if (faqType === 'all') {
                showAllFAQsModal();
            } else {
                showFAQModal(faqType);
            }
        });
    });
}

// Show All FAQs Modal
function showAllFAQsModal() {
    const modal = document.createElement('div');
    modal.className = 'faq-modal all-faqs-modal';
    
    modal.innerHTML = `
        <div class="all-faqs-content">
            <div class="all-faqs-header">
                <i class="fa fa-question-circle"></i>
                <h3>Frequently Asked Questions</h3>
                <p class="all-faqs-subtitle">Everything you need to know about booking with VivasTrip</p>
            </div>
            
            <div class="all-faqs-categories">
                <div class="category-section">
                    <h4><i class="fa fa-plane"></i> Booking & Reservations</h4>
                    <div class="faq-item" onclick="showFAQModal('booking')">
                        <div class="faq-question">
                            <span>How do I make a booking?</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">Step-by-step guide to booking your travel package</div>
                    </div>
                    <div class="faq-item" onclick="showFAQModal('payment')">
                        <div class="faq-question">
                            <span>What payment methods do you accept?</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">Credit cards, digital wallets, bank transfers, and more</div>
                    </div>
                    <div class="faq-item" onclick="showFAQModal('cancellation')">
                        <div class="faq-question">
                            <span>What is your cancellation policy?</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">Cancellation fees and refund timelines</div>
                    </div>
                </div>
                
                <div class="category-section">
                    <h4><i class="fa fa-passport"></i> Travel Documents</h4>
                    <div class="faq-item" onclick="showFAQModal('visa')">
                        <div class="faq-question">
                            <span>Do I need a visa?</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">Visa requirements for popular destinations</div>
                    </div>
                    <div class="faq-item" onclick="showFAQModal('passport')">
                        <div class="faq-question">
                            <span>Passport validity requirements</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">Passport must be valid for 6+ months from travel date</div>
                    </div>
                    <div class="faq-item" onclick="showFAQModal('vaccination')">
                        <div class="faq-question">
                            <span>Vaccination requirements</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">Check destination-specific vaccination requirements</div>
                    </div>
                </div>
                
                <div class="category-section">
                    <h4><i class="fa fa-shield"></i> Safety & Insurance</h4>
                    <div class="faq-item" onclick="showFAQModal('insurance')">
                        <div class="faq-question">
                            <span>Do I need travel insurance?</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">Comprehensive travel insurance coverage details</div>
                    </div>
                    <div class="faq-item" onclick="showFAQModal('safety')">
                        <div class="faq-question">
                            <span>Travel safety tips</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">Important safety information for travelers</div>
                    </div>
                    <div class="faq-item" onclick="showFAQModal('emergency')">
                        <div class="faq-question">
                            <span>Emergency contact information</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">24/7 emergency hotline and assistance</div>
                    </div>
                </div>
                
                <div class="category-section">
                    <h4><i class="fa fa-suitcase"></i> Travel Experience</h4>
                    <div class="faq-item" onclick="showFAQModal('luggage')">
                        <div class="faq-question">
                            <span>Luggage allowance</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">International and domestic flight baggage rules</div>
                    </div>
                    <div class="faq-item" onclick="showFAQModal('accommodation')">
                        <div class="faq-question">
                            <span>Hotel check-in/check-out times</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">Standard hotel policies and early check-in options</div>
                    </div>
                    <div class="faq-item" onclick="showFAQModal('transport')">
                        <div class="faq-question">
                            <span>Airport transfers</span>
                            <i class="fa fa-chevron-right"></i>
                        </div>
                        <div class="faq-preview">Arrival and departure transfer arrangements</div>
                    </div>
                </div>
            </div>
            
            <div class="all-faqs-stats">
                <div class="stat-card">
                    <i class="fa fa-check-circle"></i>
                    <div>
                        <h5>99.8%</h5>
                        <p>Booking Success Rate</p>
                    </div>
                </div>
                <div class="stat-card">
                    <i class="fa fa-clock-o"></i>
                    <div>
                        <h5>24/7</h5>
                        <p>Customer Support</p>
                    </div>
                </div>
                <div class="stat-card">
                    <i class="fa fa-users"></i>
                    <div>
                        <h5>50K+</h5>
                        <p>Happy Travelers</p>
                    </div>
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="modal-btn" style="background: var(--natgeo-ocean-blue); color: white;" onclick="showPrivacyPolicyModal(); this.closest('.faq-modal').remove();">
                    <i class="fa fa-shield"></i> View Privacy Policy
                </button>
                <button class="modal-btn close-modal">
                    <i class="fa fa-times"></i> Close
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', function() {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    });
    
    // Close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    });
}

// Setup Additional FAQ Modals
function setupAdditionalFAQs() {
    // Add additional FAQ data
    window.faqData = {
        booking: {
            title: 'How to Book?',
            content: `
                <h4>Step-by-Step Booking Process</h4>
                <p><strong>1. Choose Your Destination:</strong> Browse through our curated travel packages or customize your own itinerary.</p>
                <p><strong>2. Select Dates & Options:</strong> Choose your travel dates, number of travelers, and any additional services.</p>
                <p><strong>3. Personal Details:</strong> Fill in traveler information and contact details.</p>
                <p><strong>4. Payment:</strong> Choose from multiple secure payment options.</p>
                <p><strong>5. Confirmation:</strong> Receive instant booking confirmation and travel documents.</p>
                <p><strong>Important:</strong> Book at least 30 days in advance for international tours, 15 days for domestic tours.</p>
            `
        },
        payment: {
            title: 'Payment Methods',
            content: `
                <h4>Accepted Payment Options</h4>
                <p>We offer multiple secure payment methods:</p>
                <ul>
                    <li><strong>Credit/Debit Cards:</strong> Visa, Mastercard, American Express</li>
                    <li><strong>Digital Wallets:</strong> GCash, Maya, PayPal</li>
                    <li><strong>Bank Transfer:</strong> BDO, BPI, Metrobank, UnionBank</li>
                    <li><strong>Over-the-Counter:</strong> 7-Eleven, Palawan Pawnshop, Cebuana Lhuillier</li>
                </ul>
                <p><strong>Payment Schedule:</strong></p>
                <ul>
                    <li>50% downpayment to confirm booking</li>
                    <li>50% balance due 30 days before travel</li>
                    <li>Full payment required for bookings made within 15 days of travel</li>
                </ul>
                <p><strong>Note:</strong> All payments are secured with SSL encryption and PCI compliance.</p>
            `
        },
        cancellation: {
            title: 'Cancellation Policy',
            content: `
                <h4>Cancellation & Refund Policy</h4>
                <p><strong>Standard Cancellation Fees:</strong></p>
                <ul>
                    <li>60+ days before departure: 10% cancellation fee</li>
                    <li>30-59 days before departure: 25% cancellation fee</li>
                    <li>15-29 days before departure: 50% cancellation fee</li>
                    <li>0-14 days before departure: No refund</li>
                </ul>
                <p><strong>Special Circumstances:</strong></p>
                <ul>
                    <li>Medical emergencies (with valid documentation): 90% refund</li>
                    <li>Force majeure events: Case-by-case assessment</li>
                    <li>Flight cancellations by airline: Full refund or reschedule</li>
                </ul>
                <p><strong>Important:</strong> Travel insurance is highly recommended to cover unexpected cancellations.</p>
                <p><strong>Processing Time:</strong> Refunds processed within 14-21 business days.</p>
            `
        },
        visa: {
            title: 'Visa Requirements',
            content: `
                <h4>Visa Application Support</h4>
                <p><strong>Our Visa Services:</strong></p>
                <ul>
                    <li>Visa application guidance</li>
                    <li>Document checklist preparation</li>
                    <li>Appointment scheduling assistance</li>
                    <li>Mock interview preparation</li>
                    <li>Express visa processing (additional fee applies)</li>
                </ul>
                <p><strong>Popular Destination Requirements:</strong></p>
                <ul>
                    <li><strong>Japan:</strong> Tourist visa, 5-7 working days, ₱1,800</li>
                    <li><strong>South Korea:</strong> Tourist visa, 7-10 working days, ₱2,500</li>
                    <li><strong>Europe (Schengen):</strong> 15-20 working days, ₱3,500</li>
                    <li><strong>USA:</strong> Interview required, 3-4 weeks, ₱9,600</li>
                </ul>
                <p><strong>Requirements:</strong> Valid passport (6+ months), financial documents, confirmed bookings, travel insurance.</p>
                <p><strong>Note:</strong> Visa approval is at the discretion of the embassy/consulate.</p>
            `
        },
        insurance: {
            title: 'Travel Insurance',
            content: `
                <h4>Comprehensive Travel Insurance</h4>
                <p><strong>Coverage Includes:</strong></p>
                <ul>
                    <li>Trip cancellation & interruption: Up to ₱500,000</li>
                    <li>Medical expenses abroad: Up to ₱2,000,000</li>
                    <li>Emergency medical evacuation: Up to ₱5,000,000</li>
                    <li>Baggage loss/delay: Up to ₱50,000</li>
                    <li>Flight delay: ₱5,000 (6+ hours delay)</li>
                    <li>Personal accident: Up to ₱1,000,000</li>
                    <li>24/7 emergency assistance</li>
                </ul>
                <p><strong>Premium Rates:</strong></p>
                <ul>
                    <li>Asia: ₱1,500 per person (7 days)</li>
                    <li>Europe/Americas: ₱3,000 per person (7 days)</li>
                    <li>Worldwide: ₱4,500 per person (7 days)</li>
                </ul>
                <p><strong>Important:</strong> Must be purchased at least 48 hours before departure. Pre-existing conditions may require additional coverage.</p>
                <p><strong>Emergency Contact:</strong> +63-2-8888-9999 (24/7 hotline)</p>
            `
        },
        passport: {
            title: 'Passport Requirements',
            content: `
                <h4>Passport Validity Requirements</h4>
                <p><strong>General Rule:</strong> Your passport must be valid for at least 6 months beyond your planned departure date from the destination country.</p>
                
                <p><strong>Destination-Specific Requirements:</strong></p>
                <ul>
                    <li><strong>Southeast Asia:</strong> 6 months validity (Thailand, Singapore, Malaysia, Indonesia)</li>
                    <li><strong>Japan & South Korea:</strong> 6 months validity from entry date</li>
                    <li><strong>Europe (Schengen):</strong> 3 months beyond intended stay, issued within last 10 years</li>
                    <li><strong>United States:</strong> 6 months validity recommended</li>
                    <li><strong>Australia & New Zealand:</strong> Valid for intended period of stay</li>
                </ul>
                
                <p><strong>Important Notes:</strong></p>
                <ul>
                    <li>At least 2 blank visa pages required for most countries</li>
                    <li>Damaged passports are not accepted</li>
                    <li>Check expiration date before booking</li>
                    <li>Allow 4-6 weeks for passport renewal</li>
                </ul>
                
                <p><strong>Emergency Passport Services:</strong> Contact DFA at (02) 8234-3488 for urgent renewal.</p>
            `
        },
        vaccination: {
            title: 'Vaccination Requirements',
            content: `
                <h4>Travel Vaccination Requirements</h4>
                <p><strong>General Health Requirements:</strong></p>
                <ul>
                    <li><strong>Yellow Fever:</strong> Required for travel to certain African and South American countries</li>
                    <li><strong>COVID-19:</strong> Check destination-specific requirements (some require proof of vaccination)</li>
                    <li><strong>Routine Vaccinations:</strong> Ensure MMR, DPT, Hepatitis A&B are up to date</li>
                </ul>
                
                <p><strong>Recommended Vaccinations by Region:</strong></p>
                <ul>
                    <li><strong>Africa:</strong> Yellow Fever, Typhoid, Hepatitis A, Malaria prophylaxis</li>
                    <li><strong>South America:</strong> Yellow Fever, Typhoid, Hepatitis A</li>
                    <li><strong>Southeast Asia:</strong> Typhoid, Hepatitis A, Japanese Encephalitis</li>
                    <li><strong>India:</strong> Typhoid, Hepatitis A, Polio booster</li>
                </ul>
                
                <p><strong>Where to Get Vaccinated:</strong></p>
                <ul>
                    <li><strong>Bureau of Quarantine:</strong> San Lazaro, Manila - (02) 8711-6501</li>
                    <li><strong>Travel Health Clinics:</strong> Various private clinics offering travel vaccinations</li>
                    <li><strong>Timing:</strong> Get vaccinated 4-6 weeks before travel</li>
                </ul>
                
                <p><strong>Health Tips:</strong></p>
                <ul>
                    <li>Carry vaccination certificates (International Certificate of Vaccination)</li>
                    <li>Check CDC and WHO travel advisories</li>
                    <li>Pack essential medications in carry-on luggage</li>
                    <li>Purchase travel health insurance</li>
                </ul>
            `
        },
        safety: {
            title: 'Travel Safety Tips',
            content: `
                <h4>Essential Travel Safety Information</h4>
                <p><strong>Before You Travel:</strong></p>
                <ul>
                    <li>Register with the Department of Foreign Affairs (DFA) at https://dfa.gov.ph</li>
                    <li>Share your itinerary with family/friends</li>
                    <li>Make copies of important documents (passport, visa, insurance)</li>
                    <li>Check travel advisories for your destination</li>
                    <li>Learn basic local phrases and emergency numbers</li>
                </ul>
                
                <p><strong>During Your Travel:</strong></p>
                <ul>
                    <li>Use hotel safes for valuables and passports</li>
                    <li>Be aware of your surroundings in crowded areas</li>
                    <li>Use authorized taxis and transportation</li>
                    <li>Keep emergency contacts handy (local police, embassy, tour guide)</li>
                    <li>Avoid displaying expensive jewelry or electronics</li>
                </ul>
                
                <p><strong>Health & Medical Safety:</strong></p>
                <ul>
                    <li>Drink bottled water in areas with questionable water quality</li>
                    <li>Use insect repellent in tropical destinations</li>
                    <li>Know location of nearest hospital/clinic</li>
                    <li>Carry basic first aid kit</li>
                    <li>Take precautions against sun exposure and heat stroke</li>
                </ul>
                
                <p><strong>Emergency Contacts:</strong></p>
                <ul>
                    <li><strong>VivasTrip Emergency:</strong> 0917-123-4567 (24/7)</li>
                    <li><strong>Philippine Embassy/Consulate:</strong> Check location-specific numbers</li>
                    <li><strong>Local Police:</strong> Varies by country (911 in US/Canada, 112 in Europe)</li>
                </ul>
            `
        },
        emergency: {
            title: 'Emergency Assistance',
            content: `
                <h4>24/7 Emergency Support</h4>
                <p><strong>Immediate Assistance Hotlines:</strong></p>
                <ul>
                    <li><strong>VivasTrip Emergency:</strong> 0917-123-4567 (24/7, calls and WhatsApp)</li>
                    <li><strong>Medical Emergency:</strong> 0917-123-4568</li>
                    <li><strong>Travel Document Assistance:</strong> 0917-123-4569</li>
                    <li><strong>Flight & Booking Changes:</strong> 0917-123-4570</li>
                </ul>
                
                <p><strong>What to Do in an Emergency:</strong></p>
                <ol>
                    <li><strong>Medical Emergency:</strong> Call local emergency services first, then call us</li>
                    <li><strong>Lost Passport:</strong> File police report, contact nearest Philippine Embassy</li>
                    <li><strong>Flight Cancellation:</strong> Contact airline, then call us for rebooking assistance</li>
                    <li><strong>Natural Disaster:</strong> Follow local authorities, contact us for evacuation support</li>
                    <li><strong>Theft/Robbery:</strong> File police report, cancel credit cards, contact embassy</li>
                </ol>
                
                <p><strong>Our Emergency Services Include:</strong></p>
                <ul>
                    <li>Medical evacuation coordination</li>
                    <li>Emergency cash transfers</li>
                    <li>Legal assistance referrals</li>
                    <li>Hotel and transportation rebooking</li>
                    <li>Embassy liaison services</li>
                    <li>Document replacement assistance</li>
                </ul>
                
                <p><strong>Important Documents to Carry:</strong></p>
                <ul>
                    <li>Photocopy of passport and visa</li>
                    <li>Travel insurance policy and contact</li>
                    <li>Emergency contact list</li>
                    <li>Credit card emergency numbers</li>
                    <li>Prescription medications list</li>
                </ul>
                
                <p><strong>Note:</strong> Save our emergency numbers in your phone before traveling.</p>
            `
        },
        luggage: {
            title: 'Luggage Allowance',
            content: `
                <h4>Baggage Allowance Guidelines</h4>
                <p><strong>International Flights Standard Allowance:</strong></p>
                <ul>
                    <li><strong>Economy Class:</strong> 20-23kg checked baggage, 7kg carry-on</li>
                    <li><strong>Business Class:</strong> 30-32kg checked baggage, 2 x 7kg carry-on</li>
                    <li><strong>First Class:</strong> 40kg checked baggage, 2 x 7kg carry-on</li>
                </ul>
                
                <p><strong>Airline-Specific Policies:</strong></p>
                <ul>
                    <li><strong>Philippine Airlines:</strong> 30kg (US/Canada), 23kg (other international)</li>
                    <li><strong>Cebu Pacific:</strong> 20kg standard, additional bags available for purchase</li>
                    <li><strong>AirAsia:</strong> Pay-as-you-go baggage (pre-book for discounts)</li>
                    <li><strong>Emirates/Qatar/Etihad:</strong> 30kg economy, 40kg business, 50kg first</li>
                </ul>
                
                <p><strong>Prohibited Items (Carry-on):</strong></p>
                <ul>
                    <li>Liquids over 100ml (in a 1L clear bag)</li>
                    <li>Sharp objects (knives, scissors over 6cm)</li>
                    <li>Sporting equipment (check with airline)</li>
                    <li>Flammable items (lighter fluid, fireworks)</li>
                    <li>Power banks over 100Wh</li>
                </ul>
                
                <p><strong>Tips for Packing:</strong></p>
                <ul>
                    <li>Use luggage scale to avoid excess baggage fees</li>
                    <li>Pack essentials in carry-on (medications, documents, change of clothes)</li>
                    <li>Mark luggage with distinctive tags</li>
                    <li>Take photos of luggage contents for insurance</li>
                    <li>Check airline website for specific restrictions</li>
                </ul>
                
                <p><strong>Excess Baggage Rates:</strong> Typically ₱500-₱1,500 per kg depending on route.</p>
            `
        },
        accommodation: {
            title: 'Hotel Information',
            content: `
                <h4>Hotel Check-in/Check-out Policies</h4>
                <p><strong>Standard Hotel Times:</strong></p>
                <ul>
                    <li><strong>Check-in:</strong> 2:00 PM or 3:00 PM (may vary)</li>
                    <li><strong>Check-out:</strong> 11:00 AM or 12:00 PM (may vary)</li>
                    <li><strong>Early Check-in:</strong> Subject to availability, may incur additional fee</li>
                    <li><strong>Late Check-out:</strong> Request in advance, additional 50% of daily rate typically charged</li>
                </ul>
                
                <p><strong>Hotel Categories & Standards:</strong></p>
                <ul>
                    <li><strong>Budget (2-star):</strong> Basic amenities, private bathroom, AC</li>
                    <li><strong>Standard (3-star):</strong> Restaurant, pool, fitness center, room service</li>
                    <li><strong>First Class (4-star):</strong> Multiple restaurants, spa, business center, concierge</li>
                    <li><strong>Luxury (5-star):</strong> Premium services, multiple pools, fine dining, butler service</li>
                </ul>
                
                <p><strong>Important Hotel Information:</strong></p>
                <ul>
                    <li><strong>Deposit:</strong> Credit card or cash deposit required upon check-in</li>
                    <li><strong>Incidentals:</strong> Room charges, minibar, damages</li>
                    <li><strong>Wi-Fi:</strong> May be complimentary or chargeable</li>
                    <li><strong>Breakfast:</strong> Check if included in room rate</li>
                    <li><strong>Room Types:</strong> Twin (2 single beds), Double (1 large bed), Suite</li>
                </ul>
                
                <p><strong>Special Requests:</strong></p>
                <ul>
                    <li>Non-smoking rooms (standard request)</li>
                    <li>Early check-in/late check-out (subject to availability)</li>
                    <li>Room location preferences</li>
                    <li>Extra bed/cot (additional charge applies)</li>
                    <li>Dietary requirements for included meals</li>
                </ul>
                
                <p><strong>Note:</strong> Contact hotel directly 24-48 hours before arrival to confirm special requests.</p>
            `
        },
        transport: {
            title: 'Transportation Services',
            content: `
                <h4>Airport Transfers & Transportation</h4>
                <p><strong>Airport Transfer Services:</strong></p>
                <ul>
                    <li><strong>Private Transfer:</strong> Meet & greet, direct to hotel, available 24/7</li>
                    <li><strong>Shared Shuttle:</strong> Cost-effective, multiple stops</li>
                    <li><strong>Public Transport:</strong> Trains, buses, taxis (local knowledge recommended)</li>
                    <li><strong>Rental Car:</strong> With or without driver</li>
                </ul>
                
                <p><strong>Meeting Point Instructions:</strong></p>
                <ul>
                    <li>Driver will hold sign with your name</li>
                    <li>Meet at designated airport meeting point</li>
                    <li>Contact transfer provider if delayed</li>
                    <li>Have booking confirmation ready</li>
                </ul>
                
                <p><strong>Domestic Transportation Options:</strong></p>
                <ul>
                    <li><strong>Trains:</strong> Efficient for city-to-city travel</li>
                    <li><strong>Buses:</strong> Cost-effective, extensive networks</li>
                    <li><strong>Domestic Flights:</strong> Fast for long distances</li>
                    <li><strong>Ferries:</strong> For island destinations</li>
                    <li><strong>Car Rental:</strong> Flexibility for exploring</li>
                </ul>
                
                <p><strong>Important Transportation Tips:</strong></p>
                <ul>
                    <li>Confirm pick-up times 24 hours in advance</li>
                    <li>Have local currency for taxis/public transport</li>
                    <li>Download local transportation apps</li>
                    <li>Keep transfer provider's contact number handy</li>
                    <li>Allow extra time for airport transfers (traffic, security)</li>
                </ul>
                
                <p><strong>Safety Tips:</strong></p>
                <ul>
                    <li>Use licensed taxis with meters</li>
                    <li>Avoid unmarked vehicles</li>
                    <li>Share ride details with someone</li>
                    <li>Keep valuables secure during transit</li>
                    <li>Note vehicle license plate number</li>
                </ul>
            `
        }
    };
}

// Initialize FAQ data
setupAdditionalFAQs();

// Make showFAQModal available globally
window.showFAQModal = function(faqType) {
    const faqData = window.faqData || {};
    
    if (!faqData[faqType]) {
        console.error(`FAQ data not found for: ${faqType}`);
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'faq-modal';
    
    const data = faqData[faqType];
    
    modal.innerHTML = `
        <div class="faq-modal-content">
            <div style="text-align: center; margin-bottom: 25px;">
                <i class="fa fa-question-circle" style="color: var(--natgeo-ocean-blue); font-size: 48px; margin-bottom: 15px;"></i>
                <h3 style="color: var(--natgeo-dark-gray); margin-bottom: 5px; font-size: 1.8rem;">${data.title}</h3>
            </div>
            
            <div class="faq-content">
                ${data.content}
            </div>
            
            <div class="modal-actions">
                <button class="modal-btn close-modal">
                    <i class="fa fa-times"></i> Close
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', function() {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    });
    
    // Close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    });
};

// Setup Mobile Menu
function setupMobileMenu() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const toggle = document.querySelector('.navbar-toggler');
                if (toggle) {
                    // Close the mobile menu
                    toggle.click();
                }
            }
        });
    });
}


                    // Continue from the setupMobileMenu function...
// Setup Mobile Menu
function setupMobileMenu() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const toggle = document.querySelector('.navbar-toggler');
                if (toggle) {
                    // Close the mobile menu
                    toggle.click();
                }
            }
        });
    });
}

// Accessibility Improvements
function setupAccessibility() {
    // Add keyboard navigation for form
    const formInputs = document.querySelectorAll('input, select, textarea, button');
    
    formInputs.forEach(input => {
        input.addEventListener('keydown', function(e) {
            // Enter key on non-button elements
            if (e.key === 'Enter' && this.tagName !== 'BUTTON' && this.tagName !== 'A') {
                e.preventDefault();
                const form = this.closest('form');
                if (form) {
                    const submitBtn = form.querySelector('button[type="submit"]');
                    if (submitBtn) {
                        submitBtn.click();
                    }
                }
            }
        });
    });
    
    // Add focus styles for better accessibility
    document.addEventListener('mousedown', function() {
        document.body.classList.add('using-mouse');
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.remove('using-mouse');
        }
    });
    
    // Add skip to content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-to-content';
    skipLink.innerHTML = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--natgeo-ocean-blue);
        color: white;
        padding: 8px;
        z-index: 10000;
        text-decoration: none;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
}

// Form Auto-save functionality
function setupFormAutoSave() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    // Load saved data if exists
    const savedData = localStorage.getItem('contactFormDraft');
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            Object.keys(data).forEach(key => {
                const input = contactForm.querySelector(`[name="${key}"]`);
                if (input && input.type !== 'file') {
                    input.value = data[key];
                }
            });
            
            // Show recovery notification
            showAutoSaveNotification();
        } catch (e) {
            console.error('Failed to load saved form data:', e);
        }
    }
    
    // Auto-save on input
    let saveTimeout;
    contactForm.addEventListener('input', function(e) {
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
            const formData = {};
            const inputs = contactForm.querySelectorAll('input, select, textarea');
            
            inputs.forEach(input => {
                if (input.type !== 'file' && input.name) {
                    formData[input.name] = input.value;
                }
            });
            
            localStorage.setItem('contactFormDraft', JSON.stringify(formData));
        }, 1000);
    });
    
    // Clear saved data on successful submission
    contactForm.addEventListener('submit', function() {
        localStorage.removeItem('contactFormDraft');
    });
}

function showAutoSaveNotification() {
    const notification = document.createElement('div');
    notification.className = 'auto-save-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fa fa-history"></i>
            <span>We found a previously saved draft. Your form has been auto-filled.</span>
            <button class="clear-draft-btn">Clear</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--natgeo-ocean-blue);
        color: white;
        padding: 15px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 9998;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 15px;
        font-size: 0.9rem;
    `;
    
    const clearBtn = notification.querySelector('.clear-draft-btn');
    clearBtn.style.cssText = `
        background: var(--natgeo-yellow);
        color: var(--natgeo-black);
        border: none;
        padding: 5px 15px;
        border-radius: 15px;
        font-weight: 600;
        cursor: pointer;
        margin-left: auto;
        white-space: nowrap;
    `;
    
    clearBtn.addEventListener('click', function() {
        localStorage.removeItem('contactFormDraft');
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 10000);
    
    document.body.appendChild(notification);
    
    // Add animation keyframes
    if (!document.querySelector('#autoSaveAnimations')) {
        const animations = document.createElement('style');
        animations.id = 'autoSaveAnimations';
        animations.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(animations);
    }
}

// Character Counter for Message Textarea
function setupCharacterCounter() {
    const messageTextarea = document.getElementById('message');
    
    if (messageTextarea) {
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.cssText = `
            text-align: right;
            font-size: 0.85rem;
            color: var(--natgeo-dark-gray);
            margin-top: 5px;
            opacity: 0.7;
            transition: color 0.3s ease;
        `;
        
        messageTextarea.parentNode.appendChild(counter);
        
        function updateCounter() {
            const length = messageTextarea.value.length;
            counter.textContent = `${length} / 2000 characters`;
            
            if (length > 1800) {
                counter.style.color = 'var(--natgeo-rust-red)';
                counter.style.fontWeight = 'bold';
            } else if (length > 1500) {
                counter.style.color = 'var(--natgeo-yellow)';
            } else {
                counter.style.color = 'var(--natgeo-dark-gray)';
                counter.style.fontWeight = 'normal';
            }
        }
        
        messageTextarea.addEventListener('input', updateCounter);
        updateCounter(); // Initial update
    }
}

// Print Functionality for Contact Information
function setupPrintFunctionality() {
    const printBtn = document.createElement('button');
    printBtn.className = 'print-contact-btn';
    printBtn.innerHTML = '<i class="fa fa-print"></i> Print Contact Info';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: var(--natgeo-earth-green);
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 25px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
    `;
    
    printBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
    });
    
    printBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    });
    
    printBtn.addEventListener('click', function() {
        const printWindow = window.open('', '_blank');
        const printContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>VivasTrip Contact Information</title>
                <style>
                    body { font-family: 'Montserrat', sans-serif; padding: 40px; color: #333; }
                    .header { text-align: center; margin-bottom: 40px; }
                    .header h1 { color: #005587; font-size: 2.5rem; margin-bottom: 10px; }
                    .contact-section { margin-bottom: 30px; }
                    .contact-section h2 { color: #4A7729; border-bottom: 2px solid #FFD51C; padding-bottom: 10px; }
                    .contact-item { margin: 15px 0; }
                    .contact-item strong { display: inline-block; width: 150px; }
                    .qr-code { text-align: center; margin: 30px 0; }
                    .footer { margin-top: 50px; text-align: center; color: #666; font-size: 0.9rem; }
                    @media print {
                        .no-print { display: none; }
                        body { padding: 20px; }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>VivasTrip Contact Information</h1>
                    <p>Generated on ${new Date().toLocaleDateString()}</p>
                </div>
                
                <div class="contact-section">
                    <h2>Quick Contact</h2>
                    <div class="contact-item"><strong>Main Hotline:</strong> 0917-123-4567</div>
                    <div class="contact-item"><strong>WhatsApp:</strong> 0917-123-4567</div>
                    <div class="contact-item"><strong>Email:</strong> info@vivastrip.com</div>
                    <div class="contact-item"><strong>Emergency:</strong> 0917-123-4567 (24/7)</div>
                </div>
                
                <div class="contact-section">
                    <h2>Business Hours</h2>
                    <div class="contact-item"><strong>Monday-Friday:</strong> 9:00 AM – 6:00 PM</div>
                    <div class="contact-item"><strong>Saturday:</strong> 10:00 AM – 4:00 PM</div>
                    <div class="contact-item"><strong>Sunday:</strong> Emergency Support Only</div>
                </div>
                
                <div class="contact-section">
                    <h2>Office Address</h2>
                    <div class="contact-item">
                        <strong>Address:</strong><br>
                        123 Travel Street, Makati City<br>
                        Metro Manila, Philippines 1200
                    </div>
                    <div class="contact-item">
                        <strong>Directions:</strong> Nearest MRT Station: Ayala Station (10 min walk)
                    </div>
                </div>
                
                <div class="contact-section">
                    <h2>Online Channels</h2>
                    <div class="contact-item"><strong>Facebook:</strong> facebook.com/vivastrip</div>
                    <div class="contact-item"><strong>Instagram:</strong> instagram.com/vivastrip</div>
                    <div class="contact-item"><strong>Twitter:</strong> twitter.com/vivastrip</div>
                    <div class="contact-item"><strong>LinkedIn:</strong> linkedin.com/company/vivastrip</div>
                </div>
                
                <div class="qr-code">
                    <p><strong>Scan to save contact</strong></p>
                    <div style="border: 1px solid #ddd; display: inline-block; padding: 10px;">
                        [QR Code Placeholder]
                    </div>
                </div>
                
                <div class="footer">
                    <p>VivasTrip • DOT Accreditation #: 1234-5678 • www.vivastrip.com</p>
                    <p>Keep this information handy during your travels</p>
                </div>
                
                <div class="no-print" style="margin-top: 30px; text-align: center;">
                    <button onclick="window.print()" style="padding: 10px 20px; background: #005587; color: white; border: none; cursor: pointer;">
                        Print This Page
                    </button>
                </div>
            </body>
            </html>
        `;
        
        printWindow.document.write(printContent);
        printWindow.document.close();
    });
    
    document.body.appendChild(printBtn);
}

// Offline Detection
function setupOfflineDetection() {
    const offlineMessage = document.createElement('div');
    offlineMessage.className = 'offline-notification';
    offlineMessage.innerHTML = `
        <div class="offline-content">
            <i class="fa fa-wifi"></i>
            <span>You are currently offline. Some features may be limited.</span>
        </div>
    `;
    
    offlineMessage.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: var(--natgeo-rust-red);
        color: white;
        padding: 15px;
        text-align: center;
        z-index: 9999;
        display: none;
        animation: slideDown 0.3s ease;
    `;
    
    document.body.appendChild(offlineMessage);
    
    function updateOnlineStatus() {
        if (navigator.onLine) {
            offlineMessage.style.display = 'none';
        } else {
            offlineMessage.style.display = 'block';
            
            // Store form data for when connection returns
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
                const formData = {};
                const inputs = contactForm.querySelectorAll('input, select, textarea');
                inputs.forEach(input => {
                    if (input.type !== 'file' && input.name && input.value) {
                        formData[input.name] = input.value;
                    }
                });
                localStorage.setItem('offlineFormData', JSON.stringify(formData));
            }
        }
    }
    
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus(); // Initial check
}

// Add animations keyframes
function addAnimations() {
    if (!document.querySelector('#contactAnimations')) {
        const animations = document.createElement('style');
        animations.id = 'contactAnimations';
        animations.textContent = `
            @keyframes slideDown {
                from {
                    transform: translateY(-100%);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
            
            .travel-marker {
                animation: pulse 2s infinite;
            }
            
            .using-mouse *:focus {
                outline: none !important;
            }
            
            /* Smooth transitions for all interactive elements */
            a, button, input, select, textarea {
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
            }
            
            /* Loading animation for map */
            #officeMap:empty::before {
                content: 'Loading map...';
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100%;
                color: var(--natgeo-dark-gray);
                font-style: italic;
                animation: fadeIn 1s ease;
            }
        `;
        document.head.appendChild(animations);
    }
}

// Initialize additional features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add animations
    addAnimations();
    
    // Setup additional features
    setupAccessibility();
    setupFormAutoSave();
    setupCharacterCounter();
    setupPrintFunctionality();
    setupOfflineDetection();
    
    // Add map loading state
    const mapElement = document.getElementById('officeMap');
    if (mapElement && !mapElement.innerHTML.trim()) {
        mapElement.innerHTML = '<div class="map-loading">Loading map...</div>';
    }
});

// Export functions for global access if needed
window.VivasTripContact = {
    initializeOfficeMap,
    showSuccessMessage,
    showSocialMediaModal,
    showFAQModal,
    showPrivacyPolicyModal,
    showAllFAQsModal
};

// Add error handling for failed API calls
window.addEventListener('error', function(e) {
    console.error('Error in contact page:', e.error);
    
    // Show user-friendly error message
    if (e.error && e.error.message && e.error.message.includes('Leaflet')) {
        const mapElement = document.getElementById('officeMap');
        if (mapElement) {
            mapElement.innerHTML = `
                <div style="padding: 40px; text-align: center; color: var(--natgeo-rust-red);">
                    <i class="fa fa-map-signs" style="font-size: 48px; margin-bottom: 20px;"></i>
                    <h4>Map Loading Error</h4>
                    <p>Unable to load the map. Please check your internet connection.</p>
                    <button onclick="window.location.reload()" style="
                        background: var(--natgeo-yellow);
                        color: var(--natgeo-black);
                        border: none;
                        padding: 10px 20px;
                        border-radius: 25px;
                        cursor: pointer;
                        margin-top: 15px;
                    ">
                        Reload Page
                    </button>
                </div>
            `;
        }
    }
});

// Performance monitoring
if (typeof PerformanceObserver !== 'undefined') {
    const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.entryType === 'largest-contentful-paint') {
                console.log('LCP:', entry.startTime);
                if (entry.startTime > 2500) {
                    console.warn('Contact page loading slowly. Consider optimizing images.');
                }
            }
        }
    });
    
    observer.observe({ entryTypes: ['largest-contentful-paint'] });
}

// Service Worker Registration for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw-contact.js').then(function(registration) {
            console.log('ServiceWorker registration successful with scope: ', registration.scope);
        }).catch(function(err) {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}

// Intersection Observer for lazy loading images in modals
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    // Observe all images with data-src attribute
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
    // Header Mobile Menu Functionality for Contact Page
function setupHeaderMobileMenu() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navbarToggler = document.querySelector('.navbar-toggler');
    
    if (navLinks && navbarCollapse && navbarToggler) {
        // Close mobile menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (navbarCollapse.classList.contains('show')) {
                    // Close the mobile menu by clicking the toggler
                    navbarToggler.click();
                }
            });
        });
        
        // Set active state for current page
        const currentPage = window.location.pathname;
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (currentPage.includes(linkHref)) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Ensure Contact Us link is active when on contact.html
        if (currentPage.includes('contact.html')) {
            const contactLink = document.querySelector('a[href="contact.html"]');
            if (contactLink) {
                contactLink.classList.add('active');
                // Remove active from home
                const homeLink = document.querySelector('a[href="index.html"]');
                if (homeLink) {
                    homeLink.classList.remove('active');
                }
            }
        }
    }
}

// Header Scrolling Effect
function setupHeaderScrollEffect() {
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Initial check
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        }
    }
}

// Initialize header functionality
document.addEventListener('DOMContentLoaded', function() {
    setupHeaderMobileMenu();
    setupHeaderScrollEffect();
    
    // Rest of your existing contact.js code continues here...
    initializeOfficeMap();
    setupFormValidation();
    setupFileUpload();
    setupSmoothScrolling();
    setupSocialMediaModals();
    setupFAQModals();
    setupPrivacyPolicyModal();
    // ... rest of your existing code
});
}



