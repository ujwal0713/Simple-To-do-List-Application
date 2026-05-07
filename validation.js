const form = document.getElementById('form')
const firstname_input = document.getElementById('firstname-input')
const email_input = document.getElementById('email-input')
const password_input = document.getElementById('password-input')
const repeat_password_input = document.getElementById('repeat-password-input')
const error_message = document.getElementById('error-message')

if (form) {
  form.addEventListener('submit', async (e) => {
    // Prevent the default browser form submission
    e.preventDefault()

    let errors = []

    if(firstname_input){
      // If we have a firstname input then we are in the signup
      errors = getSignupFormErrors(
        firstname_input.value, 
        email_input ? email_input.value : '', 
        password_input ? password_input.value : '', 
        repeat_password_input ? repeat_password_input.value : ''
      )
    }
    else{
      // If we don't have a firstname input then we are in the login
      errors = getLoginFormErrors(email_input.value, password_input.value)
    }

    if(errors.length > 0){
      // If there are any errors
      if (error_message) {
        error_message.innerText  = errors.join(". ")
      }
    } else {
      if (firstname_input) {
        // Send signup data to the backend
        try {
          const response = await fetch('http://localhost:3000/api/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              firstname: firstname_input.value,
              email: email_input.value,
              password: password_input.value
            })
          })
          const data = await response.json()
          if (response.ok) {
            // Redirect to index.html immediately upon success
            window.location.replace('index.html')
            alert('Signup successful! Redirecting to login page...')
          } else {
            if (error_message) error_message.innerText = data.message
          }
        } catch (err) {
          if (error_message) error_message.innerText = "Server error. Is the backend running?"
        }
      } else {
        // Send login data to the backend
        try {
          const response = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: email_input.value,
              password: password_input.value
            })
          })
          const data = await response.json()
          if (response.ok) {
            // Save the logged-in user's email to associate with their specific to-do list
            localStorage.setItem('loggedInUser', email_input.value)
            window.location.href = 'todo.html'
          } else {
            if (error_message) error_message.innerText = data.message
          }
        } catch (err) {
          if (error_message) error_message.innerText = "Server error. Is the backend running?"
        }
      }
    }
  })
}

function getSignupFormErrors(firstname, email, password, repeatPassword){
  let errors = []

  if (!firstname_input || !email_input || !password_input || !repeat_password_input) {
    errors.push('HTML Error: Make sure your input IDs match exactly (firstname-input, email-input, password-input, repeat-password-input).')
    return errors;
  }
  if(firstname === '' || firstname == null){
    errors.push('Firstname is required')
    firstname_input.parentElement.classList.add('incorrect')
  }
  if(email === '' || email == null){
    errors.push('Email is required')
    email_input.parentElement.classList.add('incorrect')
  }
  if(password === '' || password == null){
    errors.push('Password is required')
    password_input.parentElement.classList.add('incorrect')
  }
  else if(password.length < 8){
    errors.push('Password must have at least 8 characters')
    password_input.parentElement.classList.add('incorrect')
  }
  if(password !== repeatPassword){
    errors.push('Password does not match repeated password')
    password_input.parentElement.classList.add('incorrect')
    repeat_password_input.parentElement.classList.add('incorrect')
  }

  return errors;
}

function getLoginFormErrors(email, password){
  let errors = []

  if(email === '' || email == null){
    errors.push('Email is required')
    email_input.parentElement.classList.add('incorrect')
  }
  if(password === '' || password == null){
    errors.push('Password is required')
    password_input.parentElement.classList.add('incorrect')
  }

  return errors;
}

const allInputs = [firstname_input, email_input, password_input, repeat_password_input].filter(input => input != null)

allInputs.forEach(input => {
  input.addEventListener('input', () => {
    if(input.parentElement.classList.contains('incorrect')){
      input.parentElement.classList.remove('incorrect')
      if (error_message) {
        error_message.innerText = ''
      }
    }
  })
})

// Add password visibility toggle
function setupPasswordToggle(inputElement) {
  if (!inputElement) return;

  const EYE_OPEN = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#757575" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
  const EYE_CLOSED = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#757575" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;

  const toggleIcon = document.createElement('span');
  toggleIcon.innerHTML = EYE_OPEN;
  toggleIcon.style.cursor = 'pointer';
  toggleIcon.style.position = 'absolute';
  toggleIcon.style.right = '15px';
  toggleIcon.style.top = '50%';
  toggleIcon.style.transform = 'translateY(-50%)';
  toggleIcon.style.userSelect = 'none';
  toggleIcon.style.display = 'flex';
  toggleIcon.style.alignItems = 'center';
  
  inputElement.parentElement.style.position = 'relative';
  inputElement.parentElement.appendChild(toggleIcon);

  toggleIcon.addEventListener('click', () => {
    const isPassword = inputElement.type === 'password';
    inputElement.type = isPassword ? 'text' : 'password';
    toggleIcon.innerHTML = isPassword ? EYE_CLOSED : EYE_OPEN;
  });
}

setupPasswordToggle(password_input);
setupPasswordToggle(repeat_password_input);