function uploadReport() {
    const uploadForm = document.getElementById('upload-form');
    const formData = new FormData(uploadForm);

    // Simulate report upload
    setTimeout(() => {
        console.log('Report uploaded:', Object.fromEntries(formData.entries()));
        document.getElementById('upload-success').style.display = 'block';
        showPopup('TRANSACTION SUCCESSFUL!<br>Transaction ID: 0xf683c36f9de23b398259f239c6b750031ef4bf9642a86cf3c7d5340a3331c63b');
    }, 1000);
}

function checkReport() {
    const checkForm = document.getElementById('check-form');
    const formData = new FormData(checkForm);

    // Simulate report checking
    setTimeout(() => {
        console.log('Report checked for:', Object.fromEntries(formData.entries()));
        document.getElementById('report-result').style.display = 'block';
        document.getElementById('report-result').textContent = 'Report found and details displayed here.';
    }, 1000);
}

function requestReport() {
    const requestForm = document.getElementById('request-form');
    const formData = new FormData(requestForm);

    // Simulate report request submission
    setTimeout(() => {
        console.log('Report request submitted:', Object.fromEntries(formData.entries()));
        alert('Report request submitted successfully!');
    }, 1000);
}

function showPopup(message) {
    const popup = document.getElementById('popup');
    const messageElement = document.getElementById('popup-message');
    messageElement.innerHTML = message;
    popup.style.display = 'block';
}

function closePopup() {
    document.getElementById('popup').style.display = 'none';
}
