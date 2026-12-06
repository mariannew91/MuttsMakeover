const contactForm = document.getElementById('contact-form');
const submitDone = document.getElementById('submit-done');
const contactPage = document.getElementById('contact-body');
const newMessageBtn = document.getElementById('new-message');
const loginBtn = document.querySelectorAll('.login-btn');
const logoutBtn = document.getElementById('logout-btn');
const signupBtn = document.querySelectorAll('.signup-btn');
const accountBtn = document.getElementById('account-btn');
const loginPopup = document.getElementById('login-popup');
const loginCloseBtn = document.getElementById('login-close');
const loginSubmitBtn = document.getElementById('login-submit');
const blurOverlay = document.getElementById('blur-overlay');
const loginEmail = document.getElementById('login-email');
const loginPassword = document.getElementById('login-password');
const accountPage = document.getElementById('account-body');
const accountPageLoggedOut = document.getElementById('logged-out');
const accountDetails = document.getElementById('account-details');
const signUpForm = document.getElementById('signup-form');
const bookingPage = document.getElementById('booking-body');
const stepThree = document.getElementById('step-three-title');
const userBookingList = document.getElementById('booking-list');
const bookNowBtns = document.querySelectorAll('.book-now-btn');
const servicePage = document.getElementById('services-body');
const timeSelect = document.getElementById('time-select');
const contactInfo = document.getElementById('contact-info');
let userType = '';
let lastFocusedElement = null;
const openingTime = 9 * 60;
const closingTime = 17 * 60;
const stepInterval = 30;

document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
});

// Tooltips //

function initTooltips(root = document) {
    root.querySelectorAll('.tooltip').forEach((tooltip) => {
        const trigger = tooltip.querySelector('button, a');
        const tooltipText = tooltip.querySelector('.tooltip-text');
        if (!trigger || !tooltipText) return;

        const showTooltip = () => tooltip.classList.add('active');
        const hideTooltip = () => tooltip.classList.remove('active');

        trigger.addEventListener('mouseenter', showTooltip);
        trigger.addEventListener('mouseleave', hideTooltip);
        trigger.addEventListener('focus', showTooltip);
        trigger.addEventListener('blur', hideTooltip);
    });
}

initTooltips();

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.tooltip.active').forEach((tooltip) => {
            tooltip.classList.remove('active');
        });
    }
});

if (contactPage) {
    contactForm.addEventListener('submit', (e) => {
        contactForm.style.display = 'none';
        contactInfo.style.display = 'none';
        submitDone.style.display = 'flex';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        newMessageBtn.focus();
        e.preventDefault();
    });

    newMessageBtn.addEventListener('click', (e) => {
        contactForm.style.display = 'flex';
        contactInfo.style.display = 'block';
        submitDone.style.display = 'none';
        document.getElementById('message').value = '';
        document.getElementById('message').focus();
    });
};

function closeLoginPopup() {
    loginPopup.style.display = 'none';
    blurOverlay.style.display = 'none';
    if (lastFocusedElement) {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

if (loginBtn && loginCloseBtn && loginSubmitBtn) {
    loginBtn.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            lastFocusedElement = document.activeElement;
            loginPopup.style.display = 'flex';
            blurOverlay.style.display = 'flex';
            loginEmail.focus();
        });
    });

    loginCloseBtn.addEventListener('click', (e) => {
        closeLoginPopup();
    });

    document.addEventListener('click', (e) => {
        if (e.target === blurOverlay) {
            closeLoginPopup();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (loginPopup.style.display !== 'flex') return;

        if (e.key === 'Escape') {
            closeLoginPopup();
            return;
        }

        if (e.key === 'Tab') {
            const focusableElements = loginPopup.querySelectorAll('button, input, [tabindex]:not([tabindex="-1"])');
            if (focusableElements.length === 0) return;
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });

    const loginForm = document.getElementById('login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            localStorage.setItem('userType', 'demo');
            localStorage.removeItem('userProfile');
            localStorage.removeItem('pendingBooking');
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('demoBookings', JSON.stringify(defaultUser.bookings));
            checkLoginStatus();
            closeLoginPopup();
            loginEmail.value = '';
            loginPassword.value = '';
            if (accountPage) {
                accountPage.style.display = 'flex';
                accountPageLoggedOut.style.display = 'none';
                renderAccountPage();
            }
        });
    };
};

let isLoggedIn = false;

function checkLoginStatus() {
    isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';    
    const accountWrapper = accountBtn ? accountBtn.closest('.tooltip') : null;
    if (isLoggedIn) {
        loginBtn.forEach((btn) => {
            btn.style.display = 'none';
        });
        signupBtn.forEach((btn) => {
            btn.style.display = 'none';
        });
        logoutBtn.style.display = 'inline-block';
        if (accountWrapper) accountWrapper.style.display = 'inline-block';
        accountBtn.style.display = 'inline-block';
    } else {
        loginBtn.forEach((btn) => {
            btn.style.display = 'inline-block';
        });
        signupBtn.forEach((btn) => {
            btn.style.display = 'inline-block';
        });
        logoutBtn.style.display = 'none';
        if (accountWrapper) accountWrapper.style.display = 'none';
        accountBtn.style.display = 'none';
    }
    updateBookingPage();
    updateAccountPage();
}; 


if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        localStorage.setItem('isLoggedIn', 'false');
        checkLoginStatus();
        if (accountPage) {
            accountPage.style.display = 'none';
            accountPageLoggedOut.style.display = 'block';
        }
    });
};

const defaultUser = {
    name: "John Doe",
    email: "john.doe@example.com",
    dogName: "Buddy",
    dogBreed: "Golden Retriever",
    bookings: [
        {
            serviceTitle: "Nail clipping",
            image: "./resources/images/nails.png",
            dateLabel: "Friday 19th Dec",
            timeLabel: "14:00",
            duration: 10
        },
        {
            serviceTitle: "Full groom",
            image: "./resources/images/groom.png",
            dateLabel: "Thursday 3rd Jan",
            timeLabel: "10:00",
            duration: 90
        }
    ]
};

function getDemoBookings() {
    const rawDemo = localStorage.getItem('demoBookings');
    if (!rawDemo) {
        return [...defaultUser.bookings];
    }
    try {
        const parsed = JSON.parse(rawDemo);
        return Array.isArray(parsed) ? parsed : [...defaultUser.bookings];
    } catch (err) {
        return [...defaultUser.bookings];
    }
};

// Sign up page //

if (signUpForm) {
    signUpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userName = document.getElementById('signup-name').value;
        const userEmail = document.getElementById('signup-email').value;
        const userPassword = document.getElementById('signup-password').value;
        const userDogName = document.getElementById('signup-dog-name').value;
        const userDogBreed = document.getElementById('signup-dog-breed').value;

        const newUser = {
            name: userName,
            email: userEmail,
            password: userPassword,
            dogName: userDogName,
            dogBreed: userDogBreed
        };
        localStorage.setItem('userType', 'custom');
        localStorage.setItem('pendingBooking', JSON.stringify([]));
        localStorage.setItem('userProfile', JSON.stringify(newUser));
        localStorage.setItem('isLoggedIn', 'true');
        window.location.href = 'account.html';
    });
};

// Account Page //

function updateAccountPage() {
    if (!accountPage) return;
    if (localStorage.getItem('isLoggedIn') === 'true') {
        accountPage.style.display = 'flex';
        accountPageLoggedOut.style.display = 'none';
        renderAccountPage();
    } else {
        accountPage.style.display = 'none';
        accountPageLoggedOut.style.display = 'block';
    };
};



function renderAccountPage() {

    if (!localStorage.getItem('userProfile')) {
        accountDetails.innerHTML = `
            <h2>Account Details</h2>
            <div class="details-row">
                <i class="fa-solid fa-user"></i>
                <div class="details-row-text">
                    <p>Name</p>
                    <p>${defaultUser.name}</p>
                </div>
            </div>
            <div class="details-row">
                <i class="fa-solid fa-paw"></i>
                <div class="details-row-text">
                    <p>Dog's Name</p>
                    <p>${defaultUser.dogName}</p>
                </div>
            </div>
            <div class="details-row">
                <i class="fa-solid fa-paw"></i>
                <div class="details-row-text">
                    <p>Dog's Breed</p>
                    <p>${defaultUser.dogBreed}</p>
                </div>
            </div>
            <div class="details-row">
                <i class="fa-solid fa-at"></i>
                <div class="details-row-text">
                    <p>Email</p>
                    <p>${defaultUser.email}</p>
                </div>
            </div>
        `
        renderUserBookings();
        
    } else {
        const savedUser = JSON.parse(localStorage.getItem('userProfile'));
        accountDetails.innerHTML = `
            <h2>Account Details</h2>
            <div class="details-row">
                <i class="fa-solid fa-user"></i>
                <div class="details-row-text">
                    <p>Name</p>
                    <p>${savedUser.name}</p>
                </div>
            </div>
            <div class="details-row">
                <i class="fa-solid fa-paw"></i>
                <div class="details-row-text">
                    <p>Dog's Name</p>
                    <p>${savedUser.dogName}</p>
                </div>
            </div>
            <div class="details-row">
                <i class="fa-solid fa-paw"></i>
                <div class="details-row-text">
                    <p>Dog's Breed</p>
                    <p>${savedUser.dogBreed}</p>
                </div>
            </div>
            <div class="details-row">
                <i class="fa-solid fa-at"></i>
                <div class="details-row-text">
                    <p>Email</p>
                    <p>${savedUser.email}</p>
                </div>
            </div>
        `
        renderUserBookings();
    };
};

function renderUserBookings() {
    const pendingBookings = getPendingBookings();
    if (userBookingList !== null) {
        userBookingList.innerHTML = '';
        const userType = localStorage.getItem('userType');

        if (userType === 'demo') {
            const demoBookings = getDemoBookings();
            const combinedBookings = [...demoBookings, ...pendingBookings];
            if (combinedBookings.length === 0) {
                userBookingList.innerHTML = `
                <div id="no-bookings">
                    <p>You have nothing booked yet!</p>
                    <a href="bookings.html">Click here to book</a>
                </div>`;
            } else {
                combinedBookings.forEach((booking, index) => {
                    userBookingList.innerHTML += `
                    <div class='user-booking-card'>
                        <h3>${booking.serviceTitle}</h3>
                        <div class="card-details">
                            <img src="${booking.image}" alt="${booking.serviceTitle}">
                            <div class="booking-info">
                                <p>${booking.dateLabel}</p>
                                <p>${booking.timeLabel}</p>
                                <p>${booking.duration} mins</p>
                            </div>
                        </div>
                        <button class="cancel-booking" data-index="${index}" aria-label="Cancel ${booking.serviceTitle} booking">Cancel booking</button>
                    </div>`;
                });
            }
        } else if (userType === 'custom') {
            if (pendingBookings.length === 0) {
                userBookingList.innerHTML = `
                <div id="no-bookings">
                    <p>You have nothing booked yet!</p>
                    <a href="bookings.html">Click here to book</a>
                </div>`;
            } else {
                pendingBookings.forEach((b, index) => {
                    userBookingList.innerHTML += `
                    <div class='user-booking-card'>
                        <h3>${b.serviceTitle}</h3>
                        <div class="card-details">
                            <img src="${b.image}" alt="${b.serviceTitle}">
                            <div class="booking-info">
                                <p>${b.dateLabel}</p>
                                <p>${b.timeLabel}</p>
                                <p>${b.duration} mins</p>
                            </div>
                        </div>
                        <button class="cancel-booking" data-index="${index}" aria-label="Cancel ${b.serviceTitle} booking">Cancel booking</button>
                    </div>`;
                });
            };
        };
    };
};

if (accountPage) {

    checkLoginStatus();
    
    if (userBookingList !== null) {
        userBookingList.addEventListener('click', (e) => {
            const cancelBtn = e.target.closest('.cancel-booking');
            if (!cancelBtn) return;

            const buttonIndex = Number(cancelBtn.dataset.index);
            const userType = localStorage.getItem('userType');

            if (userType === 'demo') {
                const currentDemoBookings = getDemoBookings();
                const currentPendingBookings = getPendingBookings();
                if (buttonIndex < currentDemoBookings.length) {
                    currentDemoBookings.splice(buttonIndex, 1);
                    localStorage.setItem('demoBookings', JSON.stringify(currentDemoBookings));
                } else {
                    currentPendingBookings.splice(buttonIndex - currentDemoBookings.length);
                    localStorage.setItem('pendingBooking', JSON.stringify(currentPendingBookings));
                }
                renderUserBookings();
            } else if (userType === 'custom') {
                const currentBookings = getPendingBookings();
                currentBookings.splice(buttonIndex, 1);
                localStorage.setItem('pendingBooking', JSON.stringify(currentBookings));
                renderUserBookings();
            }
        });
    }

};


// Booking Page //


const serviceData = [
    {
        title: "Bath",
        image: "./resources/images/wash.png",
        price: 30,
        time: 45,
        duration: 55
    },
    {
        title: "Brushing",
        image: "./resources/images/brush.png",
        price: 20,
        time: 30,
        duration: 40
    },
    {
        title: "Full groom",
        image: "./resources/images/groom.png",
        price: 45,
        time: 90,
        duration: 105
    },
    {
        title: "Nail clipping",
        image: "./resources/images/nails.png",
        price: 15,
        time: 10,
        duration: 15
    },
    {
        title: "Ear cleaning",
        image: "./resources/images/ears.png",
        price: 10,
        time: 10,
        duration: 15
    },
    {
        title: "Teeth Brushing",
        image: "./resources/images/teeth.png",
        price: 20,
        time: 15,
        duration: 20
    }
]

let selectedDayOffset = 0;
let selectedDuration = null;
let pendingBooking = null;

const existingBookings = [
    {
        bookingNum: 1,
        type: "Ear cleaning",
        start: 630,
        end: 645,
        dayOffset: 0
    },
    {
        bookingNum: 2,
        type: "Full Groom",
        start: 860,
        end: 965,
        dayOffset: 1
    },
    {
        bookingNum: 3,
        type: "Bath",
        start: 920,
        end: 975,
        dayOffset: 2
    },
    {
        bookingNum: 4,
        type: "Teeth Brushing",
        start: 740,
        end: 760,
        dayOffset: 0
    },
    {
        bookingNum: 5,
        type: "Nail clipping",
        start: 830,
        end: 845,
        dayOffset: 0
    },
    {
        bookingNum: 6,
        type: "Brushing",
        start: 645,
        end: 685,
        dayOffset: 1
    },
    {
        bookingNum: 7,
        type: "Full Groom",
        start: 540,
        end: 645,
        dayOffset: 2
    }
]

const serviceCard = document.getElementById('service-card-array');
const stepOne = document.getElementById('booking-step-one');

function renderServiceCards() {
    stepOne.style.display = 'block';
    serviceCard.style.display = 'flex';
    serviceCard.innerHTML = '';
    serviceData.forEach((service) => {
        serviceCard.innerHTML += `
            <div class="service-card" role="button" tabindex="0" aria-pressed="false" data-duration="${service.time}" data-service="${service.title}">
                <div class="card-top">
                    <img src="${service.image}" alt="${service.title}">
                    <h2 class="service-name">${service.title}</h2>
                </div>
                <div class="card-bottom">
                    <h3 class="time"><span><i class="fa-solid fa-clock" aria-hidden="true"></i></span>${service.time} m</h3>
                    <h3 class="price">£${service.price}</h3>
                </div>
            </div>
        `
    });
};

function updateBookingPage() {
    if (!bookingPage) return;
    if (!isLoggedIn) {
        bookingPage.style.display = 'none';
        document.getElementById('booking-logged-out').style.display = 'block';
    } else {
        document.getElementById('booking-logged-out').style.display = 'none';
        bookingPage.style.display = 'block';
        renderServiceCards();
        const preSelectedService = localStorage.getItem('selectedService');
        if (!preSelectedService) return;
        const matchedCard = Array.from(document.querySelectorAll('.service-card')).find((card) => card.dataset.service === preSelectedService);
        if (!matchedCard) return;
        selectServiceCard(matchedCard);
        localStorage.removeItem('selectedService');
    };
};

function selectServiceCard(card) {
    if (!card) return;
    serviceCard.querySelectorAll('.service-card').forEach((s) => {
        if (s !== card) {
            s.classList.remove('selected');
            s.setAttribute('aria-pressed', 'false');
        }
    });
    card.classList.add('selected');
    card.setAttribute('aria-pressed', 'true');
    selectedService = card;
    serviceTimeOptions.style.display = 'none';
    serviceDateOptions.style.display = 'block';
    selectedDuration = Number(card.dataset.duration);
    if (selectedDayOffset !== null) {
        renderServiceTimes(selectedDuration, selectedDayOffset);
    }
    renderServiceDates();
}

const serviceDateOptions = document.getElementById('service-date');
const serviceTimeOptions = document.getElementById('service-time');
const services = document.querySelectorAll('.service-card');
const dateSelect = document.getElementById('date-select');

if (bookingPage) {

    const toggleServiceCard = (clickedCard) => {
        if (clickedCard.classList.contains('selected')) {
            clickedCard.classList.remove('selected');
            clickedCard.setAttribute('aria-pressed', 'false');
            selectedService = null;
            serviceTimeOptions.style.display = 'none';
            serviceDateOptions.style.display = 'none';
        } else {
            selectServiceCard(clickedCard);
        }

        dateSelect.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    serviceCard.addEventListener('click', (e) => {
        const clickedCard = e.target.closest('.service-card');
        if (!clickedCard) return;
        toggleServiceCard(clickedCard);
    });

    serviceCard.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const clickedCard = e.target.closest('.service-card');
        if (!clickedCard) return;
        e.preventDefault();
        toggleServiceCard(clickedCard);
    });

    dateSelect.addEventListener('click', (event) => {
   
        const dateButton = event.target.closest('button[data-day-offset]');
        if (!dateButton) {
            return;
        }
        const dates = dateSelect.querySelectorAll('.date-card');
        dates.forEach((d) => {
            d.classList.remove('selected');
            d.setAttribute('aria-pressed', 'false');
        });
        dateButton.classList.toggle('selected');
        const isSelected = dateButton.classList.contains('selected');
        dateButton.setAttribute('aria-pressed', String(isSelected));
        if (isSelected) {
            serviceTimeOptions.style.display = 'block';
        };
        timeSelect.scrollIntoView({ behavior: 'smooth', block: 'center' });
        selectedDayOffset = Number(dateButton.dataset.dayOffset);
        if (selectedDuration !== null) {
            renderServiceTimes(selectedDuration, selectedDayOffset);
        }
    
    });

    timeSelect.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-time]');
        if (!button) {
            return;
        }
        if (selectedDuration === null || selectedDayOffset === null) { 
            return; 
        }
        const startMinutes = Number(button.dataset.time);
        const endMinutes = startMinutes + selectedDuration;
        const hasOverlap = existingBookings.some((booking) => {
            return (
                booking.dayOffset === selectedDayOffset &&
                startMinutes < booking.end && 
                booking.start < endMinutes
            );
        });
        if (hasOverlap) {
            return;
        }
        const timeButtons = timeSelect.querySelectorAll('button[data-time]');
        timeButtons.forEach((btn) => {
            btn.classList.remove('selected');
            btn.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('selected');
        button.setAttribute('aria-pressed', 'true');
        pendingBooking = { dayOffset: selectedDayOffset, start: startMinutes, end: endMinutes };
        const summary = document.getElementById('summary');
        const selectedService = document.querySelector('.service-card.selected');
        const selectedDate = new Date();
        selectedDate.setDate(selectedDate.getDate() + selectedDayOffset);
        const dayNum = selectedDate.getDate();
        const lastTwo = dayNum % 100;
        const suffix = (lastTwo >= 11 && lastTwo <= 13)
            ? 'th'
            : (dayNum % 10 === 1)
                ? 'st'
                : (dayNum % 10 === 2)
                    ? 'nd'
                    : (dayNum % 10 === 3)
                        ? 'rd'
                        : 'th';
        const weekday = selectedDate.toLocaleDateString('en-GB', { weekday: 'long' });
        const month = selectedDate.toLocaleDateString('en-GB', { month: 'short' });
        const hour24 = Math.floor(pendingBooking.start / 60);
        const period = hour24 < 12 ? 'am' : 'pm';
        const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
        const minutesFormatted = String(pendingBooking.start % 60).padStart(2, '0');
        summary.style.display = 'flex';
        summary.innerHTML = `
            <div id="summary-card">
                <div id="summary-top">
                    <div class="tooltip">
                        <button type="button" id="cancel-btn" aria-label="Cancel booking selection"><i class="fa-solid fa-xmark" aria-hidden="true"></i><span class="tooltip-text" aria-hidden="true">Cancel</span></button>
                    </div>
                    <h2>Your Booking</h2>
                </div>
                <div id="summary-details">
                    <div id="summary-middle">
                        <img id="summary-img" src="${selectedService.querySelector('img').src}" alt="${selectedService.querySelector('.service-name').textContent}">
                        <h2>${selectedService.querySelector('.service-name').textContent}</h2>
                    </div>
                    <div id="summary-date">
                        <p>${weekday} ${dayNum}${suffix} ${month}</p>
                        <p>${hour12}:${minutesFormatted} ${period}</p>
                        <p>${selectedService.querySelector('.price').textContent}</p>
                    </div>
                </div>
                <button id="confirm-booking">Confirm</button>
                <div class="alert">
                    <p>Portfolio Project</p>
                    <p>No real booking will be made</p>
                </div>
            </div>
            `
        initTooltips(summary);
        summary.scrollIntoView({ behavior: 'smooth' });
        const cancelBtn = document.getElementById('cancel-btn');
        const confirmBtn = document.getElementById('confirm-booking');
        cancelBtn.addEventListener('click', (e) => {
            summary.innerHTML = '';
            summary.style.display = 'none';
            document.querySelectorAll('.selected').forEach((btn) => {
                btn.classList.remove('selected');
                if (btn.hasAttribute('aria-pressed')) {
                    btn.setAttribute('aria-pressed', 'false');
                }
            });
            serviceDateOptions.classList.add('hidden');
            serviceTimeOptions.classList.add('hidden');
            setTimeout(() => {
                serviceDateOptions.style.display = 'none';
                serviceTimeOptions.style.display = 'none';
                serviceDateOptions.classList.remove('hidden');
                serviceTimeOptions.classList.remove('hidden');
                serviceCard.scrollIntoView({ behavior: 'smooth' });
                pendingBooking = null;
            }, 120);
        });
        confirmBtn.addEventListener('click', (e) => {
            if (!selectedService) return;
            const selectedTimeBtn = document.querySelector('#time-select button[data-time].selected');
            const bookingToSave = {
                ...pendingBooking,
                serviceTitle: selectedService.querySelector('.service-name').textContent,
                price: selectedService.querySelector('.price').textContent,
                image: selectedService.querySelector('img').src,
                dateLabel: `${weekday} ${dayNum}${suffix} ${month}`,
                timeLabel: selectedTimeBtn.textContent.trim(),
                duration: selectedDuration
            }
            let savedBookings = [];
            if (localStorage.getItem('pendingBooking') !== null) {
                const parsed = JSON.parse(localStorage.getItem('pendingBooking'));
                savedBookings = Array.isArray(parsed) ? parsed : [];
            };
            savedBookings.push(bookingToSave);
            localStorage.setItem('pendingBooking', JSON.stringify(savedBookings));
            if (selectedDuration !== null && selectedDayOffset !== null) {
                renderServiceTimes(selectedDuration, selectedDayOffset);
            }
            const confirmationBox = document.getElementById('confirmation-box');
            confirmationBox.innerHTML = `<div id="confirm-blur-overlay">
                <div id="summary-card">
                    <div id="summary-top">
                        <div class="tooltip">
                            <button type="button" id="confirm-close" aria-label="Close confirmation popup"><i class="fa-solid fa-xmark" aria-hidden="true"></i><span class="tooltip-text" aria-hidden="true">Close</span></button>
                        </div>
                        <h2>Booking Confirmed</h2>
                        <div class="alert">
                            <p>Portfolio Project</p>
                            <p>No real booking has been made</p>
                        </div>
                    </div>
                    <img id="confirm-img" src="./resources/images/happy.png" alt="Booking confirmed">
                    <a href="account.html">Check out your bookings here</a>
                    <div class="tooltip">
                        <a href="account.html" aria-label="View your bookings"><i id="calender-i" class="fa-solid fa-calendar-check" aria-hidden="true"></i><span class="tooltip-text" aria-hidden="true">View Bookings</span></a>
                    </div>
                </div>
                <button id="reset-bookings">Make a new booking</button>
            </div>`
            initTooltips(confirmationBox);
            document.querySelectorAll('.selected').forEach((btn) => {
                btn.classList.remove('selected');
                if (btn.hasAttribute('aria-pressed')) {
                    btn.setAttribute('aria-pressed', 'false');
                }
            });

            const confirmOverlay = document.getElementById('confirm-blur-overlay');
            serviceDateOptions.classList.add('hidden');
            serviceTimeOptions.classList.add('hidden');
            serviceDateOptions.style.display = 'none';
            summary.style.display = 'none';
            serviceTimeOptions.style.display = 'none';
            serviceDateOptions.classList.remove('hidden');
            serviceTimeOptions.classList.remove('hidden');
            confirmOverlay.style.display = 'flex';
            confirmationBox.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
            pendingBooking = null;
            const resetBookingsBtn = document.getElementById('reset-bookings');
            resetBookingsBtn.addEventListener('click', (e) => {
                confirmationBox.style.display = 'none';
                renderServiceCards();
            });

            document.addEventListener('click', (e) => {
                if (e.target === confirmOverlay) {
                    closeConfirmPopup();
                }
            });

            function closeConfirmPopup() {
                confirmationBox.style.display = 'none';
                confirmOverlay.style.display = 'none';
                if (lastFocusedElement) {
                    lastFocusedElement.focus();
                    lastFocusedElement = null;
                }
                
            };

            const closeConfirmBtn = document.getElementById('confirm-close');
            closeConfirmBtn.addEventListener('click', (e) => {
                closeConfirmPopup();
            });

        });
    
    
        const nextDateBtn = document.getElementById('next-dates');
        const prevDateBtn = document.getElementById('prev-dates');
        const nextTimeBtn = document.getElementById('next-times');
        const prevTimeBtn = document.getElementById('prev-times');

        nextDateBtn.addEventListener('click', (e) => {
            dateSelect.scrollBy({ left: dateSelect.clientWidth * 0.7, behavior: 'smooth' });
        });

        prevDateBtn.addEventListener('click', (e) => {
            dateSelect.scrollBy({ left: -dateSelect.clientWidth * 0.7, behavior: 'smooth' });
        });

        nextTimeBtn.addEventListener('click', (e) => {
            timeSelect.scrollBy({ left: dateSelect.clientWidth * 0.7, behavior: 'smooth' });
        });

        prevTimeBtn.addEventListener('click', (e) => {
            timeSelect.scrollBy({ left: -dateSelect.clientWidth * 0.7, behavior: 'smooth' });
        });
    

    }
)};
 



function renderServiceDates() {
    dateSelect.innerHTML = '';
    for (let i = 0; i < 14; i++) {
        const currentDate = new Date();
        currentDate.setDate(currentDate.getDate() + i);
        const dayName = currentDate.toLocaleDateString('en-GB', { weekday: 'short'});
        const dayNumber = currentDate.toLocaleDateString('en-GB', { day: 'numeric'});
        const monthName = currentDate.toLocaleDateString('en-GB', { month: 'short'});
        const fullDateLabel = currentDate.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
        dateSelect.innerHTML += `
            <button class="date-card" aria-pressed="false" aria-label="${fullDateLabel}" data-day-offset="${i}">
                <span class="day-name">${dayName}</span>
                <span class="day-num">${dayNumber}</span>
                <span class="month-name">${monthName}</span>
            </button>
        `
    };
};

function renderServiceTimes(duration, dayOffset) {
    selectedDuration = duration;
    selectedDayOffset = dayOffset;
    timeSelect.innerHTML = '';

    const allBookings = [...existingBookings, ...getPendingBookings()];
    const freeTimeSlots = getFreeTimes(duration, dayOffset);
    const availableTimeSlots = freeTimeSlots.filter((slotMinutes) => {
        const hasConflict = allBookings.some((booking) => {
            if (booking.dayOffset === dayOffset && slotMinutes < booking.end && booking.start < slotMinutes + duration) {
                return true;
            }
            return false;
        });
        return !hasConflict;
    });

    if (availableTimeSlots.length === 0) {
        stepThree.style.display = 'none';
        timeSelect.innerHTML = `<div id="no-slots" role="status"><h1>No available times.</h1>
        <p>Try another day.</p></div>`;
    } else {
        stepThree.style.display = 'block';
        availableTimeSlots.forEach((slotMinutes) => {
            const hours = String(Math.floor(slotMinutes / 60));
            const minutes = String(slotMinutes % 60);
            const formattedHours = hours.padStart(2, '0');
            const formattedMinutes = minutes.padStart(2, '0');
            const formattedTime = `${formattedHours}:${formattedMinutes}`;
            timeSelect.innerHTML += `<button class="time-btn" aria-pressed="false" data-time="${slotMinutes}">${formattedTime}</button>`;
            updateTimeTrackButtons();
        });
    }
    
    function updateTimeTrackButtons() {
        const hasOverflow = timeSelect.scrollWidth > timeSelect.clientWidth;
        const timeTrackBtns = document.querySelectorAll('.time-track-btn');

        timeTrackBtns.forEach((btn) => {
            btn.style.display = hasOverflow ? '' : 'none';
        });
    };
    window.addEventListener('resize', updateTimeTrackButtons);
};


function checkExistingBookings(dayOffset) {
    return existingBookings.filter(function (booking) {
        return booking.dayOffset === dayOffset;
    });
};

function getFreeTimes(duration, dayOffset) {
    const dayBookings = checkExistingBookings(dayOffset);
    const availableStarts = []
    for (let candidateStart = openingTime; candidateStart < closingTime; candidateStart += stepInterval) {
        const candidateEnd = candidateStart + duration
        if (candidateEnd > closingTime) {
            continue;
        }
        const hasOverlap = dayBookings.some((booking) => {
            return candidateStart < booking.end && candidateEnd > booking.start;
        });
        if (!hasOverlap) {
            availableStarts.push(candidateStart);
        }
    };
    return availableStarts;
};




function getPendingBookings() {
    const rawPending = localStorage.getItem('pendingBooking');
    if (rawPending === null) {
        return [];
    }
    let parsed = null;
    try {
        parsed = JSON.parse(rawPending);
    } catch (err) {
        return [];
    }
    if (Array.isArray(parsed)) {
        return parsed.filter((item) => item !== null && typeof item === 'object');
    }
    if (parsed !== null && typeof parsed === 'object') {
        return [parsed];
    }
    return [];
};

// Home Page //

const homePage = document.getElementById('home-body');

if (homePage) {
    const track = document.getElementById('quotes-track');
    const nextQuoteBtn = document.getElementById('next-quote');
    const prevQuoteBtn = document.getElementById('prev-quote');
    const card = track.querySelector('blockquote');
    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    let stepWidth = cardWidth + gap;
    const dotsContainer = document.getElementById('quote-dots');
    const cards = track.querySelectorAll('blockquote');
    let dots = [];

    function updateStepWidth() {
        const currentCardWidth = card.getBoundingClientRect().width;
        const currentGap = parseFloat(getComputedStyle(track).gap) || 0;
        stepWidth = currentCardWidth + currentGap;
    }

    function updateDots() {
        const activeIndex = Math.round(track.scrollLeft / stepWidth);
        dots.forEach((dot, index) => {
            const isActive = index === activeIndex;
            dot.classList.toggle('active', isActive);
            dot.setAttribute('aria-selected', String(isActive));
        });
    }

    function renderDots() {
        updateStepWidth();
        dotsContainer.innerHTML = '';
        dots = [];

        const visibleCards = Math.max(1, Math.round(track.clientWidth / stepWidth));
        const totalDots = Math.max(1, cards.length - visibleCards + 1);

        for (let index = 0; index < totalDots; index++) {
            const dot = document.createElement('button');
            dot.classList.add('quote-dot');
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', `Testimonial slide ${index + 1}`);
            dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
            if (index === 0) dot.classList.add('active');
            dotsContainer.appendChild(dot);
            dots.push(dot);

            dot.addEventListener('click', () => {
                track.scrollTo({ left: index * stepWidth, behavior: 'smooth' });
            });
        }

        updateDots();
    }

    renderDots();

    nextQuoteBtn.addEventListener('click', (e) => {
        track.scrollBy({ left: stepWidth, behavior: 'smooth' });
    });

    prevQuoteBtn.addEventListener('click', (e) => {
        track.scrollBy({ left: -stepWidth, behavior: 'smooth' });
    });

    track.addEventListener('scroll', updateDots);

    window.addEventListener('resize', renderDots);
};


// Services Page //

if (servicePage) {
    bookNowBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const selectedService = btn.dataset.service;
            localStorage.setItem('selectedService', selectedService);
            window.location.href = 'bookings.html';
        });
    });
};