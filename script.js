function submit_form(){
    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value;
    let gender = document.querySelector("input[name='gender']:checked").value.trim();
    let country = document.getElementById("country").value;
    let techChecked = document.querySelectorAll(".tech-group input:checked");
    let address = document.getElementById("address").value.trim();
    let phone = document.getElementById("telephone").value;
    let email = document.getElementById("email").value;
    if(name === ""){
        alert("Name is required");
        return;
    }
    if(age === "" || age <= 0){
        alert("Age is required");
        return;
    }
    if(!gender){
        alert("Please select gender");
        return;
    }
    if(country === ""){
        alert("Please select country");
        return;
    }
    if(techChecked.length === 0){
        alert("Select at least one tech-stack");
        return;
    }
    if(address === ""){
        alert("Address is required");
        return;
    }
    if(!/^[0-9]{10}$/.test(phone)) {
        alert("Enter valid 10-digit phone number");
        return;
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Enter valid email address");
        return;
    }

    let techList = [...techChecked].map(t => t.value);


    document.getElementById("output").innerHTML = `
        <h3>Submitted Form Data</h3>
        <table>
            <tr><th>Field</th><th>Value</th></tr>
            <tr><td>Name</td><td>${name}</td></tr>
            <tr><td>Age</td><td>${age}</td></tr>
            <tr><td>Gender</td><td>${gender}</td></tr>
            <tr><td>Country</td><td>${country}</td></tr>
            <tr><td>Tech Stack</td><td>${techList.join(", ")}</td></tr>
            <tr><td>Address</td><td>${address}</td></tr>
            <tr><td>Phone</td><td>${phone}</td></tr>
            <tr><td>Email</td><td>${email}</td></tr>
        </table>
    `;
    return;
}
