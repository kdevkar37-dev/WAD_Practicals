const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const user = {
        name: name,
        email: email
    };

    localStorage.setItem("userData", JSON.stringify(user));

    alert("Registration Successful");

    console.log(user);
});