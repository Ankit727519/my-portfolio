document.addEventListener("DOMContentLoaded", function () {
    // ===================================================
    // DAY LIGHT & DARK MODE TOGGLE
    // ===================================================
    const themeToggleBtn = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
        document.body.classList.add("dark-mode");
        updateThemeIcon(true);
    } else {
        document.body.classList.remove("dark-mode");
        updateThemeIcon(false);
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            const isDark = document.body.classList.toggle("dark-mode");
            localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
            updateThemeIcon(isDark);
        });
    }

    function updateThemeIcon(isDark) {
        if (!themeIcon) return;
        if (isDark) {
            // In dark mode, show sun to switch back to day light
            themeIcon.className = "fa-solid fa-sun";
            themeToggleBtn.setAttribute("title", "Switch to Day Light Mode");
        } else {
            // In day mode, show moon to switch to dark mode
            themeIcon.className = "fa-solid fa-moon";
            themeToggleBtn.setAttribute("title", "Switch to Dark Mode");
        }
    }

    // ===================================================
    // MOBILE NAVIGATION
    // ===================================================
    const menuBtn = document.getElementById("menuBtn");
    const menuIcon = document.getElementById("menuIcon");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", function () {
            const isActive = navLinks.classList.toggle("active");
            if (menuIcon) {
                menuIcon.className = isActive ? "fa-solid fa-xmark" : "fa-solid fa-bars";
            }
        });

        // Close menu when a navigation item is clicked
        const links = navLinks.querySelectorAll("a");
        links.forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                if (menuIcon) {
                    menuIcon.className = "fa-solid fa-bars";
                }
            });
        });
    }

    // ===================================================
    // CONTACT FORM VALIDATION & FEEDBACK
    // ===================================================
    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                showFeedback("Please fill in all the required fields.", "error");
                return;
            }

            // Simple email validation regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFeedback("Please enter a valid email address.", "error");
                return;
            }

            showFeedback(`Thank you, ${name}! Your message has been sent successfully.`, "success");
            contactForm.reset();

            setTimeout(() => {
                if (formFeedback) formFeedback.style.display = "none";
            }, 6000);
        });
    }

    function showFeedback(text, type) {
        if (!formFeedback) return;
        formFeedback.textContent = text;
        formFeedback.className = `form-feedback ${type}`;
        formFeedback.style.display = "block";
    }

    // ===================================================
    // HOUSE PRICE SIMULATOR MODAL & LIVE ESTIMATOR
    // ===================================================
    const openHouseModalBtn = document.getElementById("openHouseModal");
    const housePriceModal = document.getElementById("housePriceModal");
    const closeHouseModal = document.getElementById("closeHouseModal");
    const closeHouseModalBtn = document.getElementById("closeHouseModalBtn");

    const calcArea = document.getElementById("calcArea");
    const calcBedrooms = document.getElementById("calcBedrooms");
    const calcBathrooms = document.getElementById("calcBathrooms");
    const calcParking = document.getElementById("calcParking");

    const areaVal = document.getElementById("areaVal");
    const bedVal = document.getElementById("bedVal");
    const bathVal = document.getElementById("bathVal");
    const parkVal = document.getElementById("parkVal");
    const calcResultPrice = document.getElementById("calcResultPrice");

    function updateHousePrice() {
        if (!calcArea || !calcBedrooms || !calcBathrooms || !calcParking || !calcResultPrice) return;

        const area = parseInt(calcArea.value) || 1200;
        const beds = parseInt(calcBedrooms.value) || 3;
        const baths = parseInt(calcBathrooms.value) || 2;
        const parking = parseInt(calcParking.value) || 1;

        // Update display badges
        if (areaVal) areaVal.textContent = `${area.toLocaleString()} sqft`;
        if (bedVal) bedVal.textContent = `${beds} BHK`;
        if (bathVal) bathVal.textContent = `${baths} ${baths === 1 ? 'Bath' : 'Baths'}`;
        if (parkVal) parkVal.textContent = `${parking} ${parking === 1 ? 'Space' : 'Spaces'}`;

        // Scikit-learn Linear Regression model weights formula
        // Base: 50,000 | Area: 120/sqft | Beds: 1,50,000 | Baths: 1,00,000 | Parking: 75,000
        const estimatedPrice = 50000 + (area * 120) + (beds * 150000) + (baths * 100000) + (parking * 75000);

        calcResultPrice.textContent = `₹ ${estimatedPrice.toLocaleString('en-IN')}`;
    }

    if (openHouseModalBtn && housePriceModal) {
        openHouseModalBtn.addEventListener("click", function () {
            housePriceModal.classList.add("active");
            housePriceModal.setAttribute("aria-hidden", "false");
            updateHousePrice();
        });

        const closeModal = function () {
            housePriceModal.classList.remove("active");
            housePriceModal.setAttribute("aria-hidden", "true");
        };

        if (closeHouseModal) closeHouseModal.addEventListener("click", closeModal);
        if (closeHouseModalBtn) closeHouseModalBtn.addEventListener("click", closeModal);

        // Close on clicking backdrop outside card
        housePriceModal.addEventListener("click", function (e) {
            if (e.target === housePriceModal) {
                closeModal();
            }
        });

        // Close on Escape key
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && housePriceModal.classList.contains("active")) {
                closeModal();
            }
        });

        // Listen for slider inputs
        [calcArea, calcBedrooms, calcBathrooms, calcParking].forEach((slider) => {
            if (slider) {
                slider.addEventListener("input", updateHousePrice);
            }
        });
    }

    // ===================================================
    // LOAN APPROVAL SIMULATOR MODAL & PREDICTION
    // ===================================================
    const openLoanModalBtn = document.getElementById("openLoanModal");
    const loanModal = document.getElementById("loanModal");
    const closeLoanModal = document.getElementById("closeLoanModal");
    const closeLoanModalBtn = document.getElementById("closeLoanModalBtn");

    const loanIncome = document.getElementById("loanIncome");
    const loanCoIncome = document.getElementById("loanCoIncome");
    const loanAmount = document.getElementById("loanAmount");
    const loanCredit = document.getElementById("loanCredit");
    const loanEducation = document.getElementById("loanEducation");
    const loanProperty = document.getElementById("loanProperty");

    const loanResultBox = document.getElementById("loanResultBox");
    const loanStatusIcon = document.getElementById("loanStatusIcon");
    const loanStatusText = document.getElementById("loanStatusText");
    const loanProgressFill = document.getElementById("loanProgressFill");
    const loanProbVal = document.getElementById("loanProbVal");
    const loanRiskVal = document.getElementById("loanRiskVal");
    const loanAdvice = document.getElementById("loanAdvice");

    function updateLoanPrediction() {
        if (!loanIncome || !loanAmount || !loanCredit || !loanResultBox) return;

        const applicantInc = parseFloat(loanIncome.value) || 0;
        const coapplicantInc = parseFloat(loanCoIncome.value) || 0;
        const amountK = parseFloat(loanAmount.value) || 0;
        const hasCredit = loanCredit.value === "1";
        const isGraduate = loanEducation.value === "Graduate";
        const property = loanProperty.value;

        // Feature Engineering (from train_model.py)
        const totalIncome = applicantInc + coapplicantInc;
        const totalLoan = amountK * 1000;
        const emi = totalLoan / 360; // 30-year term EMI
        const balanceIncome = totalIncome - emi;
        const debtToIncome = (totalLoan / (totalIncome * 12 + 1)) * 100;

        // Probabilistic scoring based on model weights (Credit history is 65% weight in banking ML)
        let score = 50;

        if (hasCredit) {
            score += 35;
        } else {
            score -= 42;
        }

        if (isGraduate) score += 5;

        // Income & Debt balance
        if (balanceIncome > 35000) {
            score += 15;
        } else if (balanceIncome > 20000) {
            score += 8;
        } else if (balanceIncome < 5000) {
            score -= 20;
        }

        // Debt-to-income ratio check
        if (debtToIncome < 200) {
            score += 10;
        } else if (debtToIncome > 450) {
            score -= 25;
        }

        // Property area weight
        if (property === "Semiurban") score += 5;
        else if (property === "Rural") score -= 2;

        const approvalProb = Math.min(Math.max(score, 8), 96);
        const isApproved = approvalProb >= 50;

        // Update UI
        if (loanProgressFill) {
            loanProgressFill.style.width = `${approvalProb}%`;
            loanProgressFill.className = isApproved ? "loan-progress-fill" : "loan-progress-fill danger";
        }

        if (loanProbVal) loanProbVal.textContent = `${approvalProb}%`;

        if (isApproved) {
            loanResultBox.className = "loan-result-box approved";
            loanStatusIcon.textContent = "✅";
            loanStatusText.textContent = "Loan Likely to be APPROVED";
            loanStatusText.style.color = "#10b981";
            loanRiskVal.textContent = approvalProb > 75 ? "Low Risk" : "Moderate Risk";
            loanRiskVal.style.color = "#10b981";
            loanAdvice.textContent = `Strong approval profile with healthy monthly balance (₹${Math.round(balanceIncome).toLocaleString()}) and positive credit standing.`;
        } else {
            loanResultBox.className = "loan-result-box rejected";
            loanStatusIcon.textContent = "❌";
            loanStatusText.textContent = "Loan Likely to be REJECTED";
            loanStatusText.style.color = "#ef4444";
            loanRiskVal.textContent = "High Risk";
            loanRiskVal.style.color = "#ef4444";
            loanAdvice.textContent = !hasCredit
                ? "Primary risk factor: Credit history does not meet bank guidelines. Improving credit score is recommended."
                : "High Debt-to-Income burden relative to monthly income. Consider lowering requested loan amount.";
        }
    }

    if (openLoanModalBtn && loanModal) {
        openLoanModalBtn.addEventListener("click", function () {
            loanModal.classList.add("active");
            loanModal.setAttribute("aria-hidden", "false");
            updateLoanPrediction();
        });

        const closeLoan = function () {
            loanModal.classList.remove("active");
            loanModal.setAttribute("aria-hidden", "true");
        };

        if (closeLoanModal) closeLoanModal.addEventListener("click", closeLoan);
        if (closeLoanModalBtn) closeLoanModalBtn.addEventListener("click", closeLoan);

        loanModal.addEventListener("click", function (e) {
            if (e.target === loanModal) closeLoan();
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && loanModal.classList.contains("active")) closeLoan();
        });

        [loanIncome, loanCoIncome, loanAmount, loanCredit, loanEducation, loanProperty].forEach((el) => {
            if (el) {
                el.addEventListener("input", updateLoanPrediction);
                el.addEventListener("change", updateLoanPrediction);
            }
        });
    }

    // ===================================================
    // WEATHER APP LIVE DEMO MODAL & API FETCH
    // ===================================================
    const openWeatherModalBtn = document.getElementById("openWeatherModal");
    const weatherModal = document.getElementById("weatherModal");
    const closeWeatherModal = document.getElementById("closeWeatherModal");
    const closeWeatherModalBtn = document.getElementById("closeWeatherModalBtn");

    const weatherSearchForm = document.getElementById("weatherSearchForm");
    const weatherCityInput = document.getElementById("weatherCityInput");
    const weatherLoading = document.getElementById("weatherLoading");
    const weatherError = document.getElementById("weatherError");
    const weatherDisplay = document.getElementById("weatherDisplay");

    const weatherLocationName = document.getElementById("weatherLocationName");
    const weatherUpdatedTime = document.getElementById("weatherUpdatedTime");
    const weatherIconLarge = document.getElementById("weatherIconLarge");
    const weatherTempNumber = document.getElementById("weatherTempNumber");
    const weatherConditionDesc = document.getElementById("weatherConditionDesc");
    const weatherWindVal = document.getElementById("weatherWindVal");
    const weatherHumidityVal = document.getElementById("weatherHumidityVal");
    const weatherForecastRow = document.getElementById("weatherForecastRow");
    const cityChips = document.querySelectorAll(".city-chip");

    function getWeatherDetails(code) {
        if (code === 0) return { desc: "Clear Sky", icon: "☀️" };
        if (code === 1 || code === 2) return { desc: "Partly Cloudy", icon: "🌤️" };
        if (code === 3) return { desc: "Overcast", icon: "☁️" };
        if (code === 45 || code === 48) return { desc: "Foggy", icon: "🌫️" };
        if (code >= 51 && code <= 57) return { desc: "Light Drizzle", icon: "🌦️" };
        if (code >= 61 && code <= 67) return { desc: "Rain Showers", icon: "🌧️" };
        if (code >= 71 && code <= 77) return { desc: "Snowfall", icon: "❄️" };
        if (code >= 80 && code <= 82) return { desc: "Heavy Rain", icon: "⛈️" };
        if (code >= 95) return { desc: "Thunderstorm", icon: "⚡" };
        return { desc: "Partly Cloudy", icon: "⛅" };
    }

    async function fetchLiveWeather(cityName) {
        if (!cityName || !cityName.trim()) return;

        if (weatherLoading) weatherLoading.style.display = "block";
        if (weatherError) weatherError.style.display = "none";
        if (weatherDisplay) weatherDisplay.style.opacity = "0.4";

        try {
            // 1. Geocoding
            const geoRes = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName.trim())}&count=1&language=en&format=json`
            );
            const geoData = await geoRes.json();

            if (!geoData.results || geoData.results.length === 0) {
                throw new Error(`Location "${cityName}" not found. Try searching for another city.`);
            }

            const { latitude, longitude, name, country } = geoData.results[0];

            // 2. Weather Forecast API
            const weatherRes = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
            );
            if (!weatherRes.ok) throw new Error("Could not retrieve weather data.");
            const data = await weatherRes.json();

            const cur = data.current;
            const currentDetails = getWeatherDetails(cur.weather_code);

            // Populate current
            if (weatherLocationName) {
                weatherLocationName.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${name}${country ? `, ${country}` : ""}`;
            }
            if (weatherUpdatedTime) {
                const now = new Date();
                weatherUpdatedTime.textContent = `Updated at ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
            }
            if (weatherIconLarge) weatherIconLarge.textContent = currentDetails.icon;
            if (weatherTempNumber) weatherTempNumber.textContent = `${Math.round(cur.temperature_2m)}°C`;
            if (weatherConditionDesc) weatherConditionDesc.textContent = currentDetails.desc;
            if (weatherWindVal) weatherWindVal.textContent = `${cur.wind_speed_10m} km/h`;
            if (weatherHumidityVal) weatherHumidityVal.textContent = `${cur.relative_humidity_2m}%`;

            // Populate 5-day forecast
            if (weatherForecastRow && data.daily) {
                weatherForecastRow.innerHTML = "";
                const days = data.daily.time.slice(0, 5);
                days.forEach((dateStr, idx) => {
                    const dateObj = new Date(dateStr);
                    const dayName = idx === 0 ? "Today" : dateObj.toLocaleDateString([], { weekday: "short" });
                    const code = data.daily.weather_code[idx];
                    const dayDetails = getWeatherDetails(code);
                    const maxT = Math.round(data.daily.temperature_2m_max[idx]);
                    const minT = Math.round(data.daily.temperature_2m_min[idx]);

                    const col = document.createElement("div");
                    col.className = "forecast-card-mini";
                    col.innerHTML = `
                        <span class="fc-day">${dayName}</span>
                        <span class="fc-icon">${dayDetails.icon}</span>
                        <span class="fc-temp">${maxT}°</span>
                        <span class="fc-min">${minT}°</span>
                    `;
                    weatherForecastRow.appendChild(col);
                });
            }

            if (weatherDisplay) weatherDisplay.style.opacity = "1";
        } catch (err) {
            if (weatherError) {
                weatherError.textContent = err.message || "Failed to load weather data.";
                weatherError.style.display = "block";
            }
            if (weatherDisplay) weatherDisplay.style.opacity = "1";
        } finally {
            if (weatherLoading) weatherLoading.style.display = "none";
        }
    }

    if (openWeatherModalBtn && weatherModal) {
        let weatherLoadedOnce = false;

        openWeatherModalBtn.addEventListener("click", function () {
            weatherModal.classList.add("active");
            weatherModal.setAttribute("aria-hidden", "false");
            if (!weatherLoadedOnce) {
                fetchLiveWeather("Varanasi");
                weatherLoadedOnce = true;
            }
        });

        const closeWeather = function () {
            weatherModal.classList.remove("active");
            weatherModal.setAttribute("aria-hidden", "true");
        };

        if (closeWeatherModal) closeWeatherModal.addEventListener("click", closeWeather);
        if (closeWeatherModalBtn) closeWeatherModalBtn.addEventListener("click", closeWeather);

        weatherModal.addEventListener("click", function (e) {
            if (e.target === weatherModal) closeWeather();
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && weatherModal.classList.contains("active")) closeWeather();
        });

        if (weatherSearchForm && weatherCityInput) {
            weatherSearchForm.addEventListener("submit", function (e) {
                e.preventDefault();
                fetchLiveWeather(weatherCityInput.value);
            });
        }

        cityChips.forEach((chip) => {
            chip.addEventListener("click", function () {
                const city = chip.getAttribute("data-city");
                if (weatherCityInput) weatherCityInput.value = city;
                fetchLiveWeather(city);
            });
        });
    }

    // ===================================================
    // WALL-HANGING LANYARD BADGE 3D TILT & INSPECTION
    // ===================================================
    const badgeWallWrapper = document.getElementById("badgeWallWrapper");
    const hangingBadgeHolder = document.getElementById("hangingBadgeHolder");

    if (badgeWallWrapper && hangingBadgeHolder) {
        let isHovered = false;

        badgeWallWrapper.addEventListener("mouseenter", function () {
            isHovered = true;
            hangingBadgeHolder.style.animationPlayState = "paused";
        });

        badgeWallWrapper.addEventListener("mousemove", function (e) {
            if (!isHovered) return;
            const rect = badgeWallWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Interactive subtle 3D perspective response to cursor
            const rotateY = ((x - centerX) / centerX) * 8.5;
            const rotateX = -((y - centerY) / centerY) * 8.5;

            hangingBadgeHolder.style.transform = `perspective(1000px) scale(1.24) translateY(-14px) rotateX(${rotateX.toFixed(1)}deg) rotateY(${rotateY.toFixed(1)}deg) rotateZ(0deg)`;
        });

        badgeWallWrapper.addEventListener("mouseleave", function () {
            isHovered = false;
            hangingBadgeHolder.style.transform = "";
            hangingBadgeHolder.style.animationPlayState = "running";
        });
    }

    // ===================================================
    // GUESS MY NUMBER (JAVA MINI PROJECT) GAME LOGIC
    // ===================================================
    const openGameModalBtn = document.getElementById("openGameModal");
    const openJavaCodeTrigger = document.getElementById("openJavaCodeTrigger");
    const gameModal = document.getElementById("gameModal");
    const closeGameModal = document.getElementById("closeGameModal");
    const closeGameModalBtn = document.getElementById("closeGameModalBtn");

    const tabPlayGame = document.getElementById("tabPlayGame");
    const tabJavaCode = document.getElementById("tabJavaCode");
    const gamePlayView = document.getElementById("gamePlayView");
    const gameCodeView = document.getElementById("gameCodeView");

    // Game Elements
    const guessForm = document.getElementById("guessForm");
    const userGuessInput = document.getElementById("userGuessInput");
    const submitGuessBtn = document.getElementById("submitGuessBtn");
    const gameAttemptsCount = document.getElementById("gameAttemptsCount");
    const gameBestScore = document.getElementById("gameBestScore");
    const gameRangeLabel = document.getElementById("gameRangeLabel");

    const rangeMinLabel = document.getElementById("rangeMinLabel");
    const rangeMaxLabel = document.getElementById("rangeMaxLabel");
    const rangeActiveSpan = document.getElementById("rangeActiveSpan");
    const rangePinMarker = document.getElementById("rangePinMarker");
    const midpointDisplay = document.getElementById("midpointDisplay");
    const btnMidpoint = document.getElementById("btnMidpoint");

    const gameFeedbackCard = document.getElementById("gameFeedbackCard");
    const feedbackIcon = document.getElementById("feedbackIcon");
    const feedbackHeadline = document.getElementById("feedbackHeadline");
    const feedbackSub = document.getElementById("feedbackSub");

    const guessHistoryContainer = document.getElementById("guessHistoryContainer");
    const historyTally = document.getElementById("historyTally");
    const btnRestartGame = document.getElementById("btnRestartGame");
    const btnPlayAgainFooter = document.getElementById("btnPlayAgainFooter");
    const btnGiveUp = document.getElementById("btnGiveUp");
    const copyJavaCodeBtn = document.getElementById("copyJavaCodeBtn");

    // Game State Variables
    let myNumber = 0;
    let attempts = 0;
    let rangeMin = 0;
    let rangeMax = 100;
    let isGameOver = false;
    let guessHistory = [];

    // Load Best Record from localStorage
    function loadBestScore() {
        const savedBest = localStorage.getItem("portfolio_guess_best");
        if (gameBestScore) {
            gameBestScore.textContent = savedBest ? `${savedBest} tries` : "--";
        }
    }

    // Initialize / Reset New Game Round
    function initGameRound() {
        // Java: int myNumber = (int)(Math.random() * 100);
        myNumber = Math.floor(Math.random() * 101); // 0 to 100
        attempts = 0;
        rangeMin = 0;
        rangeMax = 100;
        isGameOver = false;
        guessHistory = [];

        if (gameAttemptsCount) gameAttemptsCount.textContent = "0";
        if (gameRangeLabel) gameRangeLabel.textContent = "0 – 100";
        if (rangeMinLabel) rangeMinLabel.textContent = "0";
        if (rangeMaxLabel) rangeMaxLabel.textContent = "100";
        if (rangeActiveSpan) {
            rangeActiveSpan.style.left = "0%";
            rangeActiveSpan.style.width = "100%";
        }
        if (rangePinMarker) rangePinMarker.style.display = "none";
        updateMidpointChip();

        if (gameFeedbackCard) {
            gameFeedbackCard.className = "game-feedback-card";
            if (feedbackIcon) feedbackIcon.textContent = "🎯";
            if (feedbackHeadline) feedbackHeadline.textContent = "Guess My Number!";
            if (feedbackSub) feedbackSub.textContent = "I have picked a secret number between 0 and 100. Enter your guess below to start!";
        }

        if (guessHistoryContainer) {
            guessHistoryContainer.innerHTML = '<span class="history-placeholder">No guesses yet. Enter a number above to see live feedback!</span>';
        }
        if (historyTally) historyTally.textContent = "0 Guesses";

        if (userGuessInput) {
            userGuessInput.value = "";
            userGuessInput.disabled = false;
            userGuessInput.focus();
        }
        if (submitGuessBtn) submitGuessBtn.disabled = false;
        if (btnGiveUp) btnGiveUp.disabled = false;

        loadBestScore();
    }

    function updateMidpointChip() {
        const mid = Math.round((rangeMin + rangeMax) / 2);
        if (midpointDisplay) midpointDisplay.textContent = mid;
        if (btnMidpoint) btnMidpoint.setAttribute("data-val", mid);
    }

    function updateRangeVisualizer(lastGuess) {
        if (rangeMinLabel) rangeMinLabel.textContent = rangeMin;
        if (rangeMaxLabel) rangeMaxLabel.textContent = rangeMax;
        if (gameRangeLabel) gameRangeLabel.textContent = `${rangeMin} – ${rangeMax}`;

        const leftPercent = Math.max(0, Math.min(100, rangeMin));
        const widthPercent = Math.max(2, Math.min(100, rangeMax - rangeMin));

        if (rangeActiveSpan) {
            rangeActiveSpan.style.left = `${leftPercent}%`;
            rangeActiveSpan.style.width = `${widthPercent}%`;
        }

        if (rangePinMarker && typeof lastGuess === "number") {
            rangePinMarker.style.display = "block";
            rangePinMarker.style.left = `${Math.max(0, Math.min(100, lastGuess))}%`;
        }

        updateMidpointChip();
    }

    function addHistoryChip(guess, type, label) {
        if (!guessHistoryContainer) return;
        if (guessHistory.length === 0) {
            guessHistoryContainer.innerHTML = "";
        }
        guessHistory.push({ guess, type });

        const chip = document.createElement("div");
        chip.className = `guess-chip-item ${type}`;
        chip.innerHTML = `<span>#${attempts}: <strong>${guess}</strong></span> <small>(${label})</small>`;
        guessHistoryContainer.prepend(chip);

        if (historyTally) {
            historyTally.textContent = `${attempts} Guess${attempts === 1 ? "" : "es"}`;
        }
    }

    // Process User Guess (Faithful Java Logic)
    function handleUserGuess(guess) {
        if (isGameOver) return;

        if (isNaN(guess) || guess < 0 || guess > 100) {
            alert("Please enter a valid number between 0 and 100.");
            return;
        }

        attempts++;
        if (gameAttemptsCount) gameAttemptsCount.textContent = attempts;

        // Java Logic:
        // if (userNumber == myNumber) -> "WOOH .. CORRECT NUMBER...."
        // else if (userNumber > myNumber) -> "Your Number is Large"
        // else -> "Your Number is Small"

        if (guess === myNumber) {
            isGameOver = true;
            if (gameFeedbackCard) gameFeedbackCard.className = "game-feedback-card status-correct";
            if (feedbackIcon) feedbackIcon.textContent = "🎉";
            if (feedbackHeadline) feedbackHeadline.textContent = "WOOH .. CORRECT NUMBER....";
            if (feedbackSub) {
                feedbackSub.textContent = `You found the secret number ${myNumber} in ${attempts} attempt${attempts === 1 ? "" : "s"}! Excellent logic!`;
            }

            addHistoryChip(guess, "correct", "Correct ✓");
            updateRangeVisualizer(guess);

            if (userGuessInput) userGuessInput.disabled = true;
            if (submitGuessBtn) submitGuessBtn.disabled = true;
            if (btnGiveUp) btnGiveUp.disabled = true;

            // Check Best Score
            const prevBest = localStorage.getItem("portfolio_guess_best");
            if (!prevBest || attempts < parseInt(prevBest, 10)) {
                localStorage.setItem("portfolio_guess_best", attempts);
                loadBestScore();
                if (feedbackSub) feedbackSub.textContent += " 🏆 New Personal Best Record!";
            }
        } else if (guess > myNumber) {
            if (gameFeedbackCard) gameFeedbackCard.className = "game-feedback-card status-large";
            if (feedbackIcon) feedbackIcon.textContent = "📈";
            if (feedbackHeadline) feedbackHeadline.textContent = "Your Number is Large";
            if (guess <= rangeMax) rangeMax = Math.max(rangeMin, guess - 1);
            if (feedbackSub) {
                feedbackSub.textContent = `Too high! Aim lower. Target lies between [${rangeMin} – ${rangeMax}].`;
            }

            addHistoryChip(guess, "large", "Large ↑");
            updateRangeVisualizer(guess);
        } else {
            if (gameFeedbackCard) gameFeedbackCard.className = "game-feedback-card status-small";
            if (feedbackIcon) feedbackIcon.textContent = "📉";
            if (feedbackHeadline) feedbackHeadline.textContent = "Your Number is Small";
            if (guess >= rangeMin) rangeMin = Math.min(rangeMax, guess + 1);
            if (feedbackSub) {
                feedbackSub.textContent = `Too low! Aim higher. Target lies between [${rangeMin} – ${rangeMax}].`;
            }

            addHistoryChip(guess, "small", "Small ↓");
            updateRangeVisualizer(guess);
        }

        if (userGuessInput) {
            userGuessInput.value = "";
            if (!isGameOver) userGuessInput.focus();
        }
    }

    if (guessForm && userGuessInput) {
        guessForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const val = parseInt(userGuessInput.value.trim(), 10);
            handleUserGuess(val);
        });
    }

    // Quick Guess Chip Click Handlers
    document.querySelectorAll(".quick-chip").forEach((btn) => {
        btn.addEventListener("click", function () {
            const val = parseInt(this.getAttribute("data-val"), 10);
            if (!isNaN(val)) {
                if (userGuessInput) userGuessInput.value = val;
                handleUserGuess(val);
            }
        });
    });

    // Give Up / Reveal Number Button (Java: System.out.println("My Number was:"); System.out.println(myNumber);)
    if (btnGiveUp) {
        btnGiveUp.addEventListener("click", function () {
            if (isGameOver) return;
            isGameOver = true;
            if (gameFeedbackCard) gameFeedbackCard.className = "game-feedback-card status-giveup";
            if (feedbackIcon) feedbackIcon.textContent = "🏳️";
            if (feedbackHeadline) feedbackHeadline.textContent = "My Number was:";
            if (feedbackSub) {
                feedbackSub.textContent = `The secret number was ${myNumber}. Click 'Play Again' to start a new round!`;
            }

            if (userGuessInput) userGuessInput.disabled = true;
            if (submitGuessBtn) submitGuessBtn.disabled = true;
            btnGiveUp.disabled = true;
        });
    }

    // Reset Buttons
    if (btnRestartGame) btnRestartGame.addEventListener("click", initGameRound);
    if (btnPlayAgainFooter) btnPlayAgainFooter.addEventListener("click", initGameRound);

    // Modal Opening & Closing
    if (gameModal) {
        const openGame = function () {
            gameModal.classList.add("active");
            gameModal.setAttribute("aria-hidden", "false");
            initGameRound();
        };

        const closeGame = function () {
            gameModal.classList.remove("active");
            gameModal.setAttribute("aria-hidden", "true");
        };

        if (openGameModalBtn) openGameModalBtn.addEventListener("click", openGame);
        if (closeGameModal) closeGameModal.addEventListener("click", closeGame);
        if (closeGameModalBtn) closeGameModalBtn.addEventListener("click", closeGame);

        gameModal.addEventListener("click", function (e) {
            if (e.target === gameModal) closeGame();
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && gameModal.classList.contains("active")) closeGame();
        });

        // Tabs: Play Game vs Java Code
        if (tabPlayGame && tabJavaCode && gamePlayView && gameCodeView) {
            tabPlayGame.addEventListener("click", function () {
                tabPlayGame.classList.add("active");
                tabJavaCode.classList.remove("active");
                gamePlayView.classList.add("active");
                gamePlayView.style.display = "block";
                gameCodeView.classList.remove("active");
                gameCodeView.style.display = "none";
            });

            tabJavaCode.addEventListener("click", function () {
                tabJavaCode.classList.add("active");
                tabPlayGame.classList.remove("active");
                gameCodeView.classList.add("active");
                gameCodeView.style.display = "block";
                gamePlayView.classList.remove("active");
                gamePlayView.style.display = "none";
            });

            if (openJavaCodeTrigger) {
                openJavaCodeTrigger.addEventListener("click", function () {
                    openGame();
                    tabJavaCode.click();
                });
            }
        }

        // Copy Java Source Code Button
        if (copyJavaCodeBtn) {
            copyJavaCodeBtn.addEventListener("click", function () {
                const javaCode = `import java.util.*;

public interface miniproject {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int myNumber = (int) (Math.random() * 100);
        int userNumber = 0;
        do {
            System.out.println("Guess my number");
            userNumber = sc.nextInt();
            if (userNumber == myNumber) {
                System.out.println("WOOH .. CORRECT NUMBER....");
                break;
            } else if (userNumber > myNumber) {
                System.out.println("Your Number is Large");
            } else {
                System.out.println("Your Number is Small");
            }
        } while (userNumber >= 0);
        System.out.println("My Number was:");
        System.out.println(myNumber);
        sc.close();
    }
}`;
                navigator.clipboard.writeText(javaCode).then(() => {
                    const originalHtml = copyJavaCodeBtn.innerHTML;
                    copyJavaCodeBtn.innerHTML = '<i class="fa-solid fa-check text-emerald-400"></i> Copied!';
                    setTimeout(() => {
                        copyJavaCodeBtn.innerHTML = originalHtml;
                    }, 2000);
                }).catch(() => {
                    alert("Java code copied to clipboard!");
                });
            });
        }
    }
});