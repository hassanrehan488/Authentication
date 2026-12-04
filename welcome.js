  let uname = localStorage.getItem("name");

        if (!uname) {
            window.location.href = "login.html";
        } else {
            document.getElementById("uname").textContent = uname;
        }

        function logoutUser() {

            alert("Logged Out Successfully!");

            window.location.href = "login.html";

        }