document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.querySelector('.email');
    const numberInput = document.querySelector('.number');
    const submitBtn = document.querySelector('.btn-s');

    const errorEmail = document.createElement('div');
    errorEmail.style.color = 'red';
    emailInput.insertAdjacentElement('afterend', errorEmail);

    const errorNumber = document.createElement('div');
    errorNumber.style.color = 'red';
    numberInput.insertAdjacentElement('afterend', errorNumber);

    submitBtn.addEventListener('click', function(event) {
        let valid = true;

        if (!emailInput.value.includes('@')) {
            errorEmail.textContent = "البريد الإلكتروني يجب أن يحتوي على الرمز @";
            valid = false;
        } else {
            errorEmail.textContent = "";
        }

        if (!/^[0-9]+$/.test(numberInput.value)) {
            errorNumber.textContent = "رقم الهاتف يجب أن يحتوي على أرقام فقط";
            valid = false;
        } else {
            errorNumber.textContent = "";
        }

        if (!valid) {
            event.preventDefault();
        } else {
            const successMsg = document.createElement('div');
            successMsg.style.color = 'green';
            successMsg.textContent = "تم إدخال البيانات بشكل صحيح";
            submitBtn.insertAdjacentElement('afterend', successMsg);
            event.preventDefault();    
        }
    });
});