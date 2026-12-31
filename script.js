async function formvalidate(event) {
    event.preventDefault();

    const formData = {
        firstname: document.getElementById("firstname").value.trim(),
        lastname: document.getElementById("lastname").value.trim(),
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value
    };

    try {
        const response = await fetch("http://localhost:3001/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();
        if (!response.ok) {
            alert(data.message || `Registration failed (${response.status})`);
            return false;
        }

        alert(data.message);
        document.forms["reg-frm"].reset();
        return true;
    } catch (error) {
        alert("Unable to contact the server. Please try again.");
        return false;
    }
}