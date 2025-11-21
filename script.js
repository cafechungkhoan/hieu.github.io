// API Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// Global variables
let currentStep = 1;
let selectedService = null;
let selectedDate = null;
let selectedTime = null;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

const monthNames = [
    'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
    'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
];

const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
];

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeServiceSelection();
    renderCalendar();
    updateStepIndicator();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Step 1
    document.getElementById('step1Next').addEventListener('click', nextStep);
    
    // Step 2
    document.getElementById('prevMonth').addEventListener('click', () => changeMonth(-1));
    document.getElementById('nextMonth').addEventListener('click', () => changeMonth(1));
    document.getElementById('step2Prev').addEventListener('click', prevStep);
    document.getElementById('step2Next').addEventListener('click', nextStep);
    
    // Step 3
    document.getElementById('step3Prev').addEventListener('click', prevStep);
    document.getElementById('step3Next').addEventListener('click', nextStep);
    
    // Step 4
    document.getElementById('step4Prev').addEventListener('click', prevStep);
    document.getElementById('submitBooking').addEventListener('click', submitBooking);
    
    // Step 5
    document.getElementById('newBooking').addEventListener('click', resetBooking);
}

// Service Selection
function initializeServiceSelection() {
    const serviceOptions = document.querySelectorAll('.service-option');
    serviceOptions.forEach(option => {
        option.addEventListener('click', function() {
            serviceOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            selectedService = this.dataset.service;
            document.getElementById('step1Next').disabled = false;
        });
    });
}

// Calendar Functions
function renderCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const monthDisplay = document.getElementById('currentMonth');
    
    monthDisplay.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    calendarGrid.innerHTML = '';

    // Day headers
    dayNames.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day-header';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });

    // Get first day of month and number of days
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const today = new Date();
    const todayDate = today.getDate();
    const todayMonth = today.getMonth();
    const todayYear = today.getFullYear();

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        calendarGrid.appendChild(emptyDay);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;

        const date = new Date(currentYear, currentMonth, day);
        
        // Disable past dates
        if (date < today && (date.getDate() !== todayDate || date.getMonth() !== todayMonth || date.getFullYear() !== todayYear)) {
            dayElement.classList.add('disabled');
        } else {
            // Mark today
            if (day === todayDate && currentMonth === todayMonth && currentYear === todayYear) {
                dayElement.classList.add('today');
            }

            dayElement.addEventListener('click', function() {
                if (!this.classList.contains('disabled')) {
                    document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
                    this.classList.add('selected');
                    selectedDate = new Date(currentYear, currentMonth, day);
                    document.getElementById('step2Next').disabled = false;
                }
            });
        }

        calendarGrid.appendChild(dayElement);
    }
}

function changeMonth(direction) {
    currentMonth += direction;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
}

// Time Slots
async function renderTimeSlots() {
    const timeSlotsContainer = document.getElementById('timeSlots');
    timeSlotsContainer.innerHTML = '';

    if (selectedDate) {
        const dateStr = selectedDate.toLocaleDateString('vi-VN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        document.getElementById('selectedDateDisplay').textContent = dateStr;

        // Load available slots from API
        await loadAvailableSlots(selectedDate);

        // Render all time slots
        timeSlots.forEach(time => {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.textContent = time;
            timeSlot.dataset.time = time;
            
            timeSlot.addEventListener('click', function() {
                if (!this.classList.contains('disabled')) {
                    document.querySelectorAll('.time-slot').forEach(ts => ts.classList.remove('selected'));
                    this.classList.add('selected');
                    selectedTime = time;
                    document.getElementById('step3Next').disabled = false;
                }
            });
            timeSlotsContainer.appendChild(timeSlot);
        });
    }
}

// Load available slots from API
async function loadAvailableSlots(date) {
    try {
        const dateStr = date.toISOString().split('T')[0]; // YYYY-MM-DD
        const response = await fetch(`${API_BASE_URL}/bookings/availability/${dateStr}`);
        const data = await response.json();
        
        if (data.success && data.data) {
            const { bookedSlots, blockedSlots } = data.data;
            const unavailableSlots = [...(bookedSlots || []), ...(blockedSlots || [])];
            
            // Disable unavailable slots
            document.querySelectorAll('.time-slot').forEach(slot => {
                const time = slot.dataset.time;
                if (unavailableSlots.includes(time)) {
                    slot.classList.add('disabled');
                    slot.style.opacity = '0.5';
                }
            });
        }
    } catch (error) {
        console.error('Error loading available slots:', error);
        // Continue without API data (fallback to local time slots)
    }
}

// Step Navigation
function nextStep() {
    if (currentStep < 5) {
        // Validate current step
        if (currentStep === 4) {
            if (!validateStep4()) {
                return;
            }
        }

        document.getElementById(`step${currentStep}Form`).classList.remove('active');
        document.getElementById(`step${currentStep}`).classList.remove('active');
        document.getElementById(`step${currentStep}`).classList.add('completed');

        currentStep++;
        
        if (currentStep === 3) {
            renderTimeSlots();
        }

        document.getElementById(`step${currentStep}Form`).classList.add('active');
        document.getElementById(`step${currentStep}`).classList.add('active');
        updateStepIndicator();
    }
}

function prevStep() {
    if (currentStep > 1) {
        document.getElementById(`step${currentStep}Form`).classList.remove('active');
        document.getElementById(`step${currentStep}`).classList.remove('active');
        document.getElementById(`step${currentStep - 1}`).classList.remove('completed');

        currentStep--;

        document.getElementById(`step${currentStep}Form`).classList.add('active');
        document.getElementById(`step${currentStep}`).classList.add('active');
        updateStepIndicator();
    }
}

function updateStepIndicator() {
    const progress = ((currentStep - 1) / 3) * 100;
    document.getElementById('stepLineFill').style.width = progress + '%';
}

// Validation
function validateStep4() {
    const name = document.getElementById('customerName').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();

    if (!name || !email || !phone) {
        alert('Vui lòng điền đầy đủ thông tin bắt buộc (Họ tên, Email, Số điện thoại)');
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Vui lòng nhập địa chỉ email hợp lệ');
        return false;
    }

    return true;
}

// Submit Booking
async function submitBooking() {
    if (!validateStep4()) {
        return;
    }

    const bookingData = {
        customerName: document.getElementById('customerName').value.trim(),
        customerEmail: document.getElementById('customerEmail').value.trim(),
        customerPhone: document.getElementById('customerPhone').value.trim(),
        customerCompany: document.getElementById('customerCompany').value.trim(),
        serviceType: selectedService,
        bookingDate: selectedDate.toISOString().split('T')[0],
        bookingTime: selectedTime,
        note: document.getElementById('customerNote').value.trim()
    };

    try {
        // Show loading state
        const submitBtn = document.getElementById('submitBooking');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Đang xử lý...';

        const response = await fetch(`${API_BASE_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        });

        const result = await response.json();

        if (result.success) {
            // Display confirmation with booking code
            displayConfirmation({
                ...bookingData,
                bookingCode: result.data.bookingCode
            });
            nextStep();
        } else {
            alert('Lỗi: ' + (result.message || 'Không thể đặt lịch. Vui lòng thử lại.'));
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    } catch (error) {
        console.error('Error submitting booking:', error);
        alert('Có lỗi xảy ra khi kết nối đến server. Vui lòng kiểm tra kết nối và thử lại.');
        
        // Fallback: show confirmation without API (for testing)
        displayConfirmation(bookingData);
        nextStep();
    }
}

function displayConfirmation(data) {
    const serviceNames = {
        'consultation': 'Tư Vấn',
        'meeting': 'Họp Trực Tiếp',
        'presentation': 'Thuyết Trình',
        'other': 'Khác'
    };

    const detailsHTML = `
        <h3>Chi Tiết Đặt Lịch</h3>
        ${data.bookingCode ? `
        <div class="detail-row">
            <span class="detail-label">Mã đặt lịch:</span>
            <span class="detail-value"><strong>${data.bookingCode}</strong></span>
        </div>
        ` : ''}
        <div class="detail-row">
            <span class="detail-label">Dịch vụ:</span>
            <span class="detail-value">${serviceNames[data.serviceType] || data.serviceType}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Ngày:</span>
            <span class="detail-value">${data.bookingDate || data.date}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Giờ:</span>
            <span class="detail-value">${data.bookingTime || data.time}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Họ tên:</span>
            <span class="detail-value">${data.customerName || data.name}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Email:</span>
            <span class="detail-value">${data.customerEmail || data.email}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Số điện thoại:</span>
            <span class="detail-value">${data.customerPhone || data.phone}</span>
        </div>
        ${(data.customerCompany || data.company) ? `
        <div class="detail-row">
            <span class="detail-label">Công ty:</span>
            <span class="detail-value">${data.customerCompany || data.company}</span>
        </div>
        ` : ''}
        ${(data.note) ? `
        <div class="detail-row">
            <span class="detail-label">Ghi chú:</span>
            <span class="detail-value">${data.note}</span>
        </div>
        ` : ''}
    `;

    document.getElementById('confirmationDetails').innerHTML = detailsHTML;
}

function resetBooking() {
    // Reset all form data
    currentStep = 1;
    selectedService = null;
    selectedDate = null;
    selectedTime = null;
    currentMonth = new Date().getMonth();
    currentYear = new Date().getFullYear();

    // Reset UI
    document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.remove('active', 'completed');
        if (index === 0) step.classList.add('active');
    });
    document.getElementById('step1Form').classList.add('active');
    document.getElementById('stepLineFill').style.width = '0%';

    // Reset form fields
    document.getElementById('customerName').value = '';
    document.getElementById('customerEmail').value = '';
    document.getElementById('customerPhone').value = '';
    document.getElementById('customerCompany').value = '';
    document.getElementById('customerNote').value = '';

    // Reset selections
    document.querySelectorAll('.service-option').forEach(opt => opt.classList.remove('selected'));
    document.getElementById('step1Next').disabled = true;
    document.getElementById('step2Next').disabled = true;
    document.getElementById('step3Next').disabled = true;

    renderCalendar();
}

