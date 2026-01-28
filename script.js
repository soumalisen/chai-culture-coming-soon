const form = document.getElementById('emailForm')
const emailInput = document.getElementById('email')

form.addEventListener('submit', function (event) {
	event.preventDefault() // Stop page reload

	const emailValue = emailInput.value.trim()

	if (!isValidEmail(emailValue)) {
		alert('Please enter a valid email address.')
		return
	}

	//alert message
	alert('Thank you! We will notify you at ' + emailValue)

	//reset
	emailInput.value = ''
})

function isValidEmail(email) {
	const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
	return regex.test(email)
}
