document.addEventListener('DOMContentLoaded', function() {
    const feedbackForm = document.getElementById('feedbackForm');
    
    feedbackForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Create an object to store form data
        const formData = {
            daily_computer_hours: parseInt(document.getElementById('daily_computer_hours').value) || 0,
            email_frequency: getSelectedRadioValue('email_frequency'),
            social_media_frequency: getSelectedRadioValue('social_media_frequency'),
            online_shopping_frequency: getSelectedRadioValue('online_shopping_frequency'),
            uses_windows: getSelectedRadioValue('uses_windows') === 'true',
            uses_mac: getSelectedRadioValue('uses_mac') === 'true',
            uses_mobile: getSelectedRadioValue('uses_mobile') === 'true',
            uses_tablet: getSelectedRadioValue('uses_tablet') === 'true',
            does_online_banking: getSelectedRadioValue('does_online_banking') === 'true',
            uses_work_email: getSelectedRadioValue('uses_work_email') === 'true',
            uses_public_wifi: getSelectedRadioValue('uses_public_wifi') === 'true',
            stores_sensitive_data: getSelectedRadioValue('stores_sensitive_data') === 'true',
            concern_identity_theft: getSelectedRadioValue('concern_identity_theft'),
            concern_financial_fraud: getSelectedRadioValue('concern_financial_fraud'),
            concern_data_privacy: getSelectedRadioValue('concern_data_privacy'),
            concern_device_security: getSelectedRadioValue('concern_device_security')
        };

        try {
            const response = await fetch('/home/api/model-feedback', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();

            // Update popup content with the response
            document.getElementById('popupModule').textContent = data.recommended_module;
            document.getElementById('popupReason').textContent = data.reason;
            document.getElementById('popupConfidence').textContent = `${data.confidence}%`;

            // Show popup
            document.getElementById('recommendationPopup').style.display = 'flex';

        } catch (error) {
            console.error('Error:', error);
            alert('There was an error submitting your feedback. Please try again.');
        }
    });
});

// Helper function to get the value of selected radio button
function getSelectedRadioValue(name) {
    const selectedRadio = document.querySelector(`input[name="${name}"]:checked`);
    return selectedRadio ? selectedRadio.value : null;
} 