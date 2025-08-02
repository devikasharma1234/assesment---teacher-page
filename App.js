document.addEventListener('DOMContentLoaded', function() {
    const joinBtn = document.querySelector('.btn-primary');
    const mobileInput = document.querySelector('input[type="number"]');

    if (joinBtn && mobileInput) {
        joinBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (mobileInput.value.length !== 10) {
                alert('Please enter a valid 10-digit mobile number.');
            } else {
                alert('Thank you for joining!');
                // You can add code here to submit the form or send data to server
            }
        });
    }
}); 