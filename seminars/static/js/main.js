/* 1. Change the main heading text */
function changeTitle() {
  document.getElementById("mainTitle").innerText = "Welcome to FutureTech 2026";
}
/* 2. Change hero styles using the style property */
function highlightEvent() {
  const hero = document.getElementById("home");
  const title = document.getElementById("mainTitle");
  const isDark = document.getElementById("pageBody").classList.contains("dark");

  if (isDark) {
    hero.style.background = "linear-gradient(135deg, #134e4a 0%, #0f172a 100%)";
    title.style.color = "#fffff0";
    title.style.textShadow = "0 0 20px rgba(94, 234,212, 0.55)";
  } else {
    hero.style.background = "linear-gradient(135deg, #ccfbf1 0%, #0f766e 100%)";
    title.style.color = "#ffffff";
    title.style.textShadow = "0 2px 12px rgba(15, 23, 42, 0.25)";
  }
  title.style.fontSize = "50px";
  title.style.letterSpacing = "0.5px";
  hero.style.transition = "background 0.5s ease";
  title.style.transition = "color 0.5s ease, font-size 0.4s ease";
}

/* 3. Reset the original title and hero styles */
function resetHero() {
  const hero = document.getElementById("home");
  const title = document.getElementById("mainTitle");

  title.innerText = "FutureTech Student Seminar 2026";
  hero.style.background = "";
  title.style.color = "";
  title.style.fontSize = "";
  title.style.textShadow = "";
  title.style.letterSpacing = "";

}
/* 4. Hide the schedule */
function hideSchedule() {
  document.getElementById("scheduleDetails").style.display = "none";
  document.getElementById("toggleBtn").innerText = "Show Schedule";
}
/* 5. Show the schedule */
function showSchedule() {
  document.getElementById("scheduleDetails").style.display = "block";
  document.getElementById("toggleBtn").innerText = "Hide Schedule";
}
/* 6. Single toggle button for the schedule */
function toggleSchedule() {
  const schedule = document.getElementById("scheduleDetails");

  if (schedule.style.display === "none") {
    showSchedule();
  } else {
    hideSchedule();
  }
}

function registerStudent() {
  const name = document.getElementById('studentName').value.trim()
  const email = document.getElementById('studentEmail').value.trim()
  const college = document.getElementById('collegeName').value.trim()
  const course = document.getElementById('course').value

  const fields = [
    { el: document.getElementById('studentName'), value: name },
    { el: document.getElementById('studentEmail'), value: email },
    { el: document.getElementById('collegeName'), value: college },
    { el: document.getElementById('course'), value: course },
  ]

  let isValid = true
  fields.forEach((f) => {
    if (!f.value) {
      f.el.classList.add('error')
      isValid = false
    } else {
      f.el.classList.remove('error')
    }
  })

  const errorBox = document.getElementById('formError')
  if (!isValid) {
    if (errorBox) errorBox.textContent = 'Please fill in all fields before submitting.'
    return
  }
  if (errorBox) errorBox.textContent = ''

  const message = document.getElementById('registrationMessage')
  if (message) {
    message.textContent = `Welcome, ${name}! Your registration for ${course} at ${college} is confirmed. We have sent details to ${email}.`
  }

  const card = document.getElementById('confirmationCard')
  const nameEl = document.getElementById('confirmName')
  const details = document.getElementById('confirmationDetails')
  if (card && nameEl && details) {
    nameEl.textContent = `You're registered, ${name}!`
    details.innerHTML = `
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>College:</strong> ${college}</p>
      <p><strong>Course:</strong> ${course}</p>
      <p class="confirm-note">Keep an eye on your inbox for your entry pass to FutureTech 2026 on 20 August in Kochi.</p>
    `
    card.style.display = 'block'
    card.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
}

/* =========================================================
   Function 7: Clear the form and confirmation
   ========================================================= */
function clearForm() {
  document.getElementById('studentName').value = ''
  document.getElementById('studentEmail').value = ''
  document.getElementById('collegeName').value = ''
  document.getElementById('course').selectedIndex = 0

  const message = document.getElementById('registrationMessage')
  if (message) message.textContent = ''

  const card = document.getElementById('confirmationCard')
  if (card) card.style.display = 'none'

  const errorBox = document.getElementById('formError')
  if (errorBox) errorBox.textContent = ''

    ;['studentName', 'studentEmail', 'collegeName', 'course'].forEach((id) => {
      document.getElementById(id).classList.remove('error')
    })
}





/* 9. Dark mode for the page, cards, text and navigation */
function toggleDarkMode() {
  document.getElementById("pageBody").classList.toggle("dark");
  resetHero();
}