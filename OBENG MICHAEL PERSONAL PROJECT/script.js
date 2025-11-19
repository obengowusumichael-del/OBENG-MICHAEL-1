 document.getElementById('signup').addEventListener('submit',(event) => 
    {
    
event.preventDefault();

let username = document.getElementById('username').value.trim();
let age = document.getElementById('age').value.trim();
let email = document.getElementById('email').value.trim();
let password = document.getElementById('password').value;
let confrimpassword = document.getElementById('confirm-password').value;

let message = document.getElementById('message')

if (username === ''){
    message.textContent = 'Name is required!';
    message.style.color = 'red';
    return;

}
if(username.length < 3){
    message.textContent = 'The minimum character limit is 3'
    message.style.color = 'red' 
}

if (age ===''||isNaN(age)||age<18){
    message.textContent = 'Age is required and must be 18 and above!'
    message.style.color = 'red';
    return;
}

if (email ===''){
    message.textContent = 'email is required!'
    message.style.color = 'red';
    return;
    
}

if (password ===''|| confrimpassword === ''){
    message.textContent = 'password fields can not be empty!'
    message.style.color = 'red';
    return;
    
}
if(password !== confrimpassword){
    message.textContent = "Passwords don't match"
}

message.textContent = 'Sign up sucessful!'
message.style.color = 'green'


 })


