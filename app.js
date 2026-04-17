function handleSubmit(event){  
event.preventDefault();
    var email = document.getElementById("email");
    var password = document.getElementById("password");
    var storage = JSON.parse(localStorage.getItem("data"));

    if (!storage){
        storage =[]

    }
    var data = {
        email   : email.value,
        password: password.value
    }
    storage.push(data);
    console.log(data);
    localStorage.setItem("data", JSON.stringify(storage));
    console.log("Saved:", data);
}