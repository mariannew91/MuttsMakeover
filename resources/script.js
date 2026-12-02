const contactForm = document.getElementById('contact-form');
const submitDone = document.getElementById('submit-done');
const contactPage = document.getElementById('contact-body');
const newMessageBtn = document.getElementById('new-message');
const loginBtn = document.querySelectorAll('.login-btn');
const logoutBtn = document.getElementById('logout-btn');
const signupBtn = document.getElementById('signup-btn');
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
let userType = '';

document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
});


if (contactPage) {
    contactForm.addEventListener('submit', (e) => {
        contactForm.style.display = 'none';
        submitDone.style.display = 'flex';
        e.preventDefault();
    });

    newMessageBtn.addEventListener('click', (e) => {
        contactForm.style.display = 'flex';
        submitDone.style.display = 'none';
        document.getElementById('message').value = '';
    });
};

if (loginBtn && loginCloseBtn && loginSubmitBtn) {
    loginBtn.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            loginPopup.style.display = 'flex';
            blurOverlay.style.display = 'flex';
        });
    });

    loginCloseBtn.addEventListener('click', (e) => {
        loginPopup.style.display = 'none';
        blurOverlay.style.display = 'none';
    });

    document.addEventListener('click', (e) => {
        if (e.target === blurOverlay) {
            loginPopup.style.display = 'none';
            blurOverlay.style.display = 'none';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            loginPopup.style.display = 'none';
            blurOverlay.style.display = 'none';
            loginBtn.blur();
        }
    });

    const loginForm = document.getElementById('login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            localStorage.setItem('userType', 'demo');
            localStorage.removeItem('userProfile');
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('demoBookings', JSON.stringify(defaultUser.bookings));
            checkLoginStatus();
            loginPopup.style.display = 'none';
            blurOverlay.style.display = 'none';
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

function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
        loginBtn.forEach((btn) => {
            btn.style.display = 'none';
        });
        signupBtn.style.display = 'none';
        logoutBtn.style.display = 'inline-block';
        accountBtn.style.display = 'inline-block';
    } else {
        loginBtn.forEach((btn) => {
            btn.style.display = 'inline-block';
        });
        signupBtn.style.display = 'inline-block';
        logoutBtn.style.display = 'none';
        accountBtn.style.display = 'none';
    }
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
            serviceTitle: "Nail trimming",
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

if (accountPage) {

    checkLoginStatus();
    if (localStorage.getItem('isLoggedIn') === 'true') {
        accountPage.style.display = 'flex';
        accountPageLoggedOut.style.display = 'none';
        renderAccountPage();
    } else {
        accountPage.style.display = 'none';
        accountPageLoggedOut.style.display = 'block';
    };

    function renderAccountPage() {

        if (!localStorage.getItem('userProfile')) {
            accountDetails.innerHTML = `
                <h2>Account Details</h2>
                <p>Name: ${defaultUser.name}</p>
                <p>Dog's Name: ${defaultUser.dogName}</p>
                <p>Dog's Breed: ${defaultUser.dogBreed}</p>
                <p>Email: ${defaultUser.email}</p>
            `
            renderUserBookings();
            
        } else {
            const savedUser = JSON.parse(localStorage.getItem('userProfile'));
            accountDetails.innerHTML = `
                <h2>Account Details</h2>
                <p>Name: ${savedUser.name}</p>
                <p>Dog's Name: ${savedUser.dogName}</p>
                <p>Dog's Breed: ${savedUser.dogBreed}</p>
                <p>Email: ${savedUser.email}</p>
            `
            renderUserBookings();
        };
    };

    function renderUserBookings() {
        if (userBookingList !== null) {
            userBookingList.innerHTML = '';
            const userType = localStorage.getItem('userType');

            if (userType === 'demo') {
                const demoBookings = getDemoBookings();
                if (demoBookings.length === 0) {
                    userBookingList.innerHTML = `
                    <div id="no-bookings">
                        <p>You have nothing booked yet!</p>
                        <a href="bookings.html">Click here to book</a>
                    </div>`;
                } else {
                    demoBookings.forEach((booking, index) => {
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
                            <button class="cancel-booking" data-index="${index}">Cancel booking</button>
                        </div>`;
                    });
                }
            } else if (userType === 'custom') {
                const pendingBookings = getPendingBookings();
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
                            <button class="cancel-booking" data-index="${index}">Cancel booking</button>
                        </div>`;
                    });
                }
            }
        }
    }
    
    if (userBookingList !== null) {
        userBookingList.addEventListener('click', (e) => {
            const cancelBtn = e.target.closest('.cancel-booking');
            if (!cancelBtn) return;

            const buttonIndex = Number(cancelBtn.dataset.index);
            const userType = localStorage.getItem('userType');

            if (userType === 'demo') {
                const currentDemoBookings = getDemoBookings();
                currentDemoBookings.splice(buttonIndex, 1);
                localStorage.setItem('demoBookings', JSON.stringify(currentDemoBookings));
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
        title: "Nail trimming",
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
        type: "Nail trimming",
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
const resetBookingsBtn = document.getElementById('reset-bookings');

function renderServiceCards() {
    stepOne.style.display = 'block';
    serviceCard.style.display = 'flex';
    resetBookingsBtn.style.display = 'none';
    serviceCard.innerHTML = '';
    serviceData.forEach((service) => {
        serviceCard.innerHTML += `
            <div class="service-card" data-duration="${service.time}">
                <div class="card-top">
                    <img src="${service.image}">
                    <h2 class="service-name">${service.title}</h2>
                </div>
                <div class="card-bottom">
                    <h3 class="time"><span><i class="fa-solid fa-clock"></i></span>${service.time} m</h3>
                    <h3 class="price">£${service.price}</h3>
                </div>
            </div>
        `
    });
};

if (bookingPage) {
    renderServiceCards();

    const serviceDateOptions = document.getElementById('service-date');
    const serviceTimeOptions = document.getElementById('service-time');
    const services = document.querySelectorAll('.service-card');
    const dateSelect = document.getElementById('date-select');

    serviceCard.addEventListener('click', (e) => {
        const clickedCard = e.target.closest('.service-card');
        if (!clickedCard) return;
        serviceCard.querySelectorAll('.service-card').forEach((s) => {
            if (s !== clickedCard) s.classList.remove('selected');
        });
        clickedCard.classList.toggle('selected');
        selectedService = clickedCard.classList.contains('selected') ? clickedCard : null;
        serviceTimeOptions.style.display = 'none';
        if (clickedCard.classList.contains('selected')) {
            serviceDateOptions.style.display = 'block';
            selectedDuration = Number(clickedCard.dataset.duration);
            if (selectedDayOffset !== null) {
                renderServiceTimes(selectedDuration, selectedDayOffset);
            }
            renderServiceDates();
        }
        dateSelect.scrollIntoView({ behavior: 'smooth' });
    });
    



    function renderServiceDates() {
        dateSelect.innerHTML = '';
        for (let i = 0; i < 14; i++) {
            const currentDate = new Date();
            currentDate.setDate(currentDate.getDate() + i);
            const dayName = currentDate.toLocaleDateString('en-GB', { weekday: 'short'});
            const dayNumber = currentDate.toLocaleDateString('en-GB', { day: 'numeric'});
            const monthName = currentDate.toLocaleDateString('en-GB', { month: 'short'});
            dateSelect.innerHTML += `
                <button class="date-card" data-day-offset="${i}">
                    <span class="day-name">${dayName}</span>
                    <span class="day-num">${dayNumber}</span>
                    <span class="month-name">${monthName}</span>
                </button>
            `
        };
    };

    dateSelect.addEventListener('click', (event) => {

        
        const dateButton = event.target.closest('button[data-day-offset]');
        if (!dateButton) {
            return;
        }
        const dates = dateSelect.querySelectorAll('.date-card');
        dates.forEach((d) => {
            d.classList.remove('selected');
        });
        dateButton.classList.toggle('selected');
        if (dateButton.classList.contains('selected')) {
            serviceTimeOptions.style.display = 'block';
        };
        timeSelect.scrollIntoView({ behavior: 'smooth' });
        selectedDayOffset = Number(dateButton.dataset.dayOffset);
        if (selectedDuration !== null) {
            renderServiceTimes(selectedDuration, selectedDayOffset);
        }

    
    });

    const timeSelect = document.getElementById('time-select');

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
            timeSelect.innerHTML = `<div id="no-slots"><h1>No available times.</h1>
            <p>Try another day.</p></div>`;
        } else {
            stepThree.style.display = 'block';
            availableTimeSlots.forEach((slotMinutes) => {
                const hours = String(Math.floor(slotMinutes / 60));
                const minutes = String(slotMinutes % 60);
                const formattedHours = hours.padStart(2, '0');
                const formattedMinutes = minutes.padStart(2, '0');
                const formattedTime = `${formattedHours}:${formattedMinutes}`;
                timeSelect.innerHTML += `<button data-time="${slotMinutes}">${formattedTime}</button>`;
            });
        }
    };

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
        });
        button.classList.add('selected');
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
                    <i id="cancel-btn" class="fa-solid fa-xmark"></i>
                    <h2>Your Booking</h2>
                </div>
                <div id="summary-middle">
                    <img id="summary-img" src="${selectedService.querySelector('img').src}">
                    <h2>${selectedService.querySelector('.service-name').textContent}</h2>
                </div>
                <div id="summary-date">
                    <p>${weekday} ${dayNum}${suffix} ${month}</p>
                    <p>${hour12}:${minutesFormatted} ${period}</p>
                </div>
                <p>${selectedService.querySelector('.price').textContent}</p>
            </div>
            <button id="confirm-booking">Confirm</button>`
        summary.scrollIntoView({ behavior: 'smooth' });
        const cancelBtn = document.getElementById('cancel-btn');
        const confirmBtn = document.getElementById('confirm-booking');
        cancelBtn.addEventListener('click', (e) => {
            summary.innerHTML = '';
            summary.style.display = 'none';
            document.querySelectorAll('.selected').forEach((btn) => {
                btn.classList.remove('selected');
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
            resetBookingsBtn.style.display = 'block';
            summary.innerHTML = `<div id="summary-card">
                <div id="summary-top">
                    <h2>Booking Confirmed</h2>
                </div>
                <img id="confirm-img" src="./resources/images/happy.png">
                <a href="account.html">Check out your bookings here</a>
                <a href="account.html"><i id="calender-i" class="fa-solid fa-calendar-check"></i></a>
            </div>`
            document.querySelectorAll('.selected').forEach((btn) => {
                btn.classList.remove('selected');
            });
            serviceDateOptions.classList.add('hidden');
            serviceTimeOptions.classList.add('hidden');
            setTimeout(() => {
                serviceDateOptions.style.display = 'none';
                serviceCard.style.display = 'none';
                stepOne.style.display = 'none';
                serviceTimeOptions.style.display = 'none';
                serviceDateOptions.classList.remove('hidden');
                serviceTimeOptions.classList.remove('hidden');
                pendingBooking = null;
            }, 120);
        });
        resetBookingsBtn.addEventListener('click', (e) => {
            summary.style.display = 'none';
            renderServiceCards();
        });
    });

    const openingTime = 9 * 60;
    const closingTime = 17 * 60;
    const stepInterval = 30;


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
const track = document.getElementById('quotes-track');
const nextQuoteBtn = document.getElementById('next-quote');
const prevQuoteBtn = document.getElementById('prev-quote');
const card = track.querySelector('blockquote');
const cardWidth = card.getBoundingClientRect().width;
const gap = parseFloat(getComputedStyle(track).gap) || 0;
let stepWidth = cardWidth + gap;

if (homePage) {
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
            dot.classList.toggle('active', index === activeIndex);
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





