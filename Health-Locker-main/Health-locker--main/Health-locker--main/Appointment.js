// script.js
document.getElementById('appointment-form').addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent form submission (for demonstration purposes)
    const formData = new FormData(event.target);
    const appointmentData = {
        name: formData.get('name'),
        email: formData.get('email'),
        date: formData.get('date'),
        time: formData.get('time'),
    };
    console.log('Appointment data:', appointmentData); // You can customize this part
    // Add your logic to handle form submission (e.g., send data to the server)
});
// script.js
let otpGen;
let timer;
let secondsRemaining = 60; // Adjust as needed

function generateOTP() {
    const btn = document.getElementById('generateBtn');
    btn.disabled = true;
    clearDisplay();
    otpGen = Math.floor(1000 + Math.random() * 9000);
    const showOtp = document.createElement('div');
    showOtp.classList.add('otp-display');
    showOtp.innerHTML = `<p class="otp-text">Generated OTP: <span>${otpGen}</span></p>`;
    document.getElementById('otpForm').style.display = 'flex';
    document.getElementById('otpForm').appendChild(showOtp);
    startTimer();
     // Send OTP via SMS (replace with actual API call)
     sendOTPviaSMS(otpGen, 'YOUR_PHONE_NUMBER');
}
function sendOTPviaSMS(otp, phoneNumber) {
    // Replace with your actual SMS gateway API call
    // Example using Twilio (requires your Twilio account credentials)
    const accountSid = 'YOUR_TWILIO_ACCOUNT_SID';
    const authToken = 'YOUR_TWILIO_AUTH_TOKEN';
    const client = require('twilio')(accountSid, authToken);

    client.messages
        .create({
            body: `Your OTP is: ${otp}`,
            from: 'YOUR_TWILIO_PHONE_NUMBER',
            to: phoneNumber
        })
        .then(message => console.log(`OTP sent: ${message.sid}`))
        .catch(error => console.error(`Error sending OTP: ${error.message}`));
}

function clearDisplay() {
    const prevOtp = document.querySelector('.otp-display');
    if (prevOtp) {
        prevOtp.remove();
    }
    resetTimer();
    document.getElementById('errorMessage').innerText = '';
}

function verifyOTP() {
    const userOtp = document.getElementById('userOTP').value;
    if (userOtp === "") {
        alert("Please enter OTP.");
        return;
    }
    const enterOtp = parseInt(userOtp);
    if (!isNaN(enterOtp)) {
        if (secondsRemaining > 0) {
            if (enterOtp === otpGen) {
                showSuccessMessage();
                document.getElementById('generateBtn').disabled = false;
                resetTimer();
            } else {
                document.getElementById('errorMessage').innerText = 'Invalid OTP. Please try again.';
            }
        } else {
            document.getElementById('errorMessage').innerText = 'OTP Expired. Please generate a new OTP.';
            resetTimer();
        }
    } else {
        alert("Invalid OTP. Please try again.");
    }
}

function showSuccessMessage() {
    // You can customize this function to handle successful verification
    alert("OTP verified successfully!");
}

function startTimer() {
    timer = setInterval(updateTimer, 1000);

}

// function updateTimer() {
//     secondsRemaining--;
//     if (secondsRemaining <= 0) {
//         clearInterval(timer);
//         document.getElementById('generateBtn').disabled = false;
//     }
// }

function resetTimer() {
    clearInterval(timer);
    secondsRemaining = 60;
}
// script.js
// ... (existing code)

function updateTimerDisplay() {
    const minutes = Math.floor(secondsRemaining / 60);
    const seconds = secondsRemaining % 60;
    const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    document.getElementById('timerDisplay').innerText = `Time remaining: ${formattedTime}`;
}

function updateTimer() {
    secondsRemaining--;
    if (secondsRemaining <= 0) {
        clearInterval(timer);
        document.getElementById('generateBtn').disabled = false;
        document.getElementById('timerDisplay').innerText = 'Time expired.';
    } else {
        updateTimerDisplay();
    }
}
