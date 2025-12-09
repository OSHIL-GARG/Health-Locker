document.addEventListener('DOMContentLoaded', function () {
    const roleSelect = document.getElementById('role');
    const hospitalNameField = document.getElementById('hospital-only');
    const registrationNoField = document.getElementById('registration-no-block');
    const patientOnlyFields = document.getElementById('patient-only');

    roleSelect.addEventListener('change', function () {
        if (this.value === 'hospital') {
            hospitalNameField.style.display = 'block';
            registrationNoField.style.display = 'block';
            patientOnlyFields.style.display = 'none';

            document.getElementById('hospital-name').required = true;
            document.getElementById('registration-no').required = true;
            document.getElementById('dob').required = false;
            document.getElementById('aadhar').required = false;
        } else if (this.value === 'patient') {
            hospitalNameField.style.display = 'none';
            registrationNoField.style.display = 'none';
            patientOnlyFields.style.display = 'block';

            document.getElementById('hospital-name').required = false;
            document.getElementById('registration-no').required = false;
            document.getElementById('dob').required = true;
            document.getElementById('aadhar').required = true;
        }
    });

    document.getElementById('signup-form').addEventListener('submit', function (event) {
        event.preventDefault();

        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());

        console.log('Form Submitted:', data);

        // Show alert after form submission
        alert('Sign up successful !');
    });
});
