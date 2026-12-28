const form = document.querySelector('#RegForm');
const namePattern = /^[a-zA-Z]{3,20}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const datePattern = /^(3[01]|[12][0-9]|0?[1-9])(\/|-)(1[0-2]|0?[1-9])\2([0-9]{2})?[0-9]{2}$/;
const fname = document.querySelector('#name1');
const lname = document.querySelector('#name2');
const email = document.querySelector('#email');
const dob = document.querySelector('#dob');
const origin = document.querySelector('#origin');
const fname_error = document.querySelector('#fname_error');
const lname_error = document.querySelector('#lname_error');
const email_error = document.querySelector('#email_error');
const dob_error = document.querySelector('#dob_error');
const origin_error = document.querySelector('#origin_error');

form.addEventListener('submit', (e) => {
e.preventDefault(); // This stops the browser from refreshing
const fname1 = form.fname.value;
const lname1 = form.lname.value;
const email1 = form.email.value.trim();
const dob1 = form.dob.value;
const origin1 = form.origin.value;

let isValid=true;
 if (namePattern.test(fname1)) {
 fname_error.textContent = '';
  } else {
 fname_error.textContent = 'Name must be between 3 & 20 characters long and contain only uppercase and or lowercase letters';
isValid = false;
  }
 if (namePattern.test(lname1)) {
 lname_error.textContent = '';
  } else {
 lname_error.textContent = 'Name must be between 3 & 20 characters long and contain only uppercase and or lowercase letters';

 isValid = false;
  }
if (!emailPattern.test(email1)) {
 email_error.textContent = 'Email should be in the form of myname@example.com';
 isValid = false;
  } else {
 email_error.textContent = '';
  }
 if (datePattern.test(dob1)) {
 dob_error.textContent = '';
  } else {
 dob_error.textContent = 'Date must be in the format of dd/mm/yyyy';
 isValid = false;
  }
 if (namePattern.test(origin1)) {
 origin_error.textContent = '';
  } else {
 origin_error.textContent = 'Name must be between 3 & 20 characters long and contain only uppercase and or lowercase letters';
 isValid = false;
  }

 if (isValid) {
    // All fields are filled correctly
  Alert('Thanks for registering');
  }
});