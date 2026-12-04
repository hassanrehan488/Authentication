
        function loginUser(event) {

            event.preventDefault();

            let mail = document.getElementById("mail");
            let password = document.getElementById("Password");

            if (
                mail.value.trim() === "" ||
                password.value === ""
            ) {
                alert("Please enter your email and password.");
                return;
            }

            let savedMail = localStorage.getItem("mail");
            let savedPassword = localStorage.getItem("Password");

            if (
                mail.value.trim() === savedMail &&
                password.value === savedPassword
            ) {

                alert("Login Successful!");

                window.location.href = "welcome.html";

            } else {

                alert("Invalid Email or Password.");

            }

        }