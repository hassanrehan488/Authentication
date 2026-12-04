function submitForm(event) {

            event.preventDefault();

            let uname = document.getElementById("name");
            let mail = document.getElementById("mail");
            let contact = document.getElementById("Contact");
            let password = document.getElementById("Password");
            let confirmPassword = document.getElementById("ConfirmPassword");

            if (
                uname.value.trim() === "" ||
                mail.value.trim() === "" ||
                contact.value.trim() === "" ||
                password.value === "" ||
                confirmPassword.value === ""
            ) {
                alert("Please Fill All Fields");
                return;
            }

            if (password.value.length < 6) {
                alert("Password must be at least 6 characters long");
                return;
            }

            if (password.value !== confirmPassword.value) {
                alert("Passwords do not match");
                return;
            }

            let users = JSON.parse(localStorage.getItem("user")) || [];

            let existingUser = users.find(
                user => user.mail === mail.value.trim()
            );

            if (existingUser) {
                alert("This email is already registered!");
                return;
            }

            let user = {
                name: uname.value.trim(),
                mail: mail.value.trim(),
                contact: contact.value.trim()
            };

            users.push(user);

            localStorage.setItem("user", JSON.stringify(users));

            localStorage.setItem("mail", mail.value.trim());
            localStorage.setItem("name", uname.value.trim());
            localStorage.setItem("contact", contact.value.trim());
            localStorage.setItem("Password", password.value);

            alert("Account Created Successfully!");

            window.location.href = "login.html";

        }