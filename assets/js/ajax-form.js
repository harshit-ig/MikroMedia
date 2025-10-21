$(function() {

	// Get the form.
	var form = $('#contact-form');

	// Get the messages div.
	var formMessages = $('.ajax-response');

	// Set up an event listener for the contact form.
	$(form).on("submit", function(e) {
		// Stop the browser from submitting the form.
		e.preventDefault();

		// Get form data
		var formData = {
			name: $('input[name="name"]').val(),
			email: $('input[name="email"]').val(),
			subject: $('input[name="subject"]').val() || 'Contact Form Submission',
			message: $('textarea[name="message"]').val(),
			timestamp: new Date().toLocaleString(),
			source: 'MikroMedia Website'
		};

		// Get selected interests if any
		var selectedInterests = [];
		$('.tp-contact-category-btn.active').each(function() {
			selectedInterests.push($(this).text());
		});
		if (selectedInterests.length > 0) {
			formData.interests = selectedInterests.join(', ');
		}

		// Check if NoCodeAPI is configured
		if (typeof window.APP_CONFIG !== 'undefined' && 
		    window.APP_CONFIG.nocodeapi && 
		    window.APP_CONFIG.nocodeapi.enabled) {
			
			// Format data as 2D array for NoCodeAPI Google Sheets
			var rowData = [
				formData.timestamp || new Date().toLocaleString(),
				formData.name || '',
				formData.email || '',
				formData.subject || '',
				formData.message || '',
				formData.interests || '',
				formData.source || 'MikroMedia Website'
			];
			
			// Debug: Log the data being sent
			console.log('Sending to NoCodeAPI:', window.APP_CONFIG.nocodeapi.googleSheetsUrl);
			console.log('Data format:', JSON.stringify([rowData]));
			
			// Submit to NoCodeAPI Google Sheets
			$.ajax({
				type: 'POST',
				url: window.APP_CONFIG.nocodeapi.googleSheetsUrl,
				data: JSON.stringify([rowData]),
				contentType: 'application/json',
				dataType: 'json'
			})
			.done(function(response) {
				// Success
				$(formMessages).removeClass('error');
				$(formMessages).addClass('success');
				$(formMessages).text(window.APP_CONFIG.contactForm.successMessage);
				
				// Clear the form
				$('#contact-form input, #contact-form textarea').val('');
				$('.tp-contact-category-btn').removeClass('active');
			})
			.fail(function(error) {
				// Error
				$(formMessages).removeClass('success');
				$(formMessages).addClass('error');
				$(formMessages).text(window.APP_CONFIG.contactForm.errorMessage);
				console.error('Form submission error:', error);
			});
			
		} else {
			// Fallback: Show message that NoCodeAPI is not configured
			$(formMessages).removeClass('success');
			$(formMessages).addClass('error');
			$(formMessages).html('NoCodeAPI is not configured yet. Please check the <a href="#" style="color: inherit; text-decoration: underline;">setup instructions</a> in config.js');
			console.warn('NoCodeAPI not configured. Please update config.js with your NoCodeAPI endpoint.');
		}
	});

	// Handle interest category selection
	$(document).on('click', '.tp-contact-category-btn', function() {
		$(this).toggleClass('active');
	});

});
