// AUTHOR ELEMENTS //
const authorEmail = 'trantrunghg89@gmail.com'
const authForm = document.getElementById('auth-form');
const checkForm = document.querySelector('.check-form');
const infoForm = document.querySelector('.private-info')
// INFO - HOBBIES - SKILLS ELEMENTS //
const info = document.getElementById('info-section');
const infoCards = info.querySelectorAll('.info-card');

// EVENT LISTENERS
authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = authForm.querySelector('#email').value;
    const label = authForm.querySelector('#email-label')
    if (email == authorEmail) {
        infoForm.classList.remove('d-none');
        checkForm.classList.add('d-none');
    } else {
        label.classList.add('text-danger')
        label.textContent = 'Email xác thực không hợp lệ!'
    }
})

// EXCUTABLE //
infoCards.forEach((value, index) => {
    const infoContents = value.querySelectorAll('.content');
    const viewButton = value.querySelector('.view-button');
    const viewButtonText = viewButton.querySelector('#textContent');
    let closed = true;
    infoContents.forEach((value) => value.classList.add('d-none'));

    viewButton.addEventListener('click', () => {
        if (closed) {
            infoContents.forEach((value) => value.classList.remove('d-none'));
            viewButtonText.textContent = 'View less'
            closed = !closed
        } else {
            infoContents.forEach((value) => value.classList.add('d-none'));
            viewButtonText.textContent = 'View more'
            closed = !closed
        }
    })
})