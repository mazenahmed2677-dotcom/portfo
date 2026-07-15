
document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();


    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");


    if(username === "" || email === "" || password === ""){

        message.innerHTML = "Please fill all fields";
        message.style.color = "red";

    }
    else if(password.length < 6){

        message.innerHTML = "Password must be at least 6 characters";
        message.style.color = "red";

    }
    else{

        message.innerHTML = "Login Successful!";
        message.style.color = "green";


        setTimeout(function(){
            window.location.href = "home.html";
        },1000);

    }

});