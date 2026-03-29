let validationErrorClass = 'validation-error';
let sendButton = document.getElementById('send');

function checkValidity(el){
    if(el) {
        if(!el.value){
            el.classList.add(validationErrorClass);
            return false;
        }
        else {
            el.classList.remove(validationErrorClass);
            return true;
        }
    }
    else {
        return false;
    }
}

sendButton.addEventListener('click',function(){
    let name = document.getElementById('name');
    let email = document.getElementById('email');
    let comments = document.getElementById('comments');

    if(checkValidity(name) & checkValidity(email) & checkValidity(comments)){
        alert('Your comment has been sent, thank you.');
    }
    else {
        alert('Please, fill all required fields and try again.');
    }
})

function checkUserInput(el) {
    if(el.validity.valid) {
        el.classList.remove(validationErrorClass);
    }
    else {
        el.classList.add(validationErrorClass);
    }
}