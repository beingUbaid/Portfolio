function scrollToSection(id) {
document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}


function sendMessage(e){
e.preventDefault();
alert("Thank you! Your message has been sent.");
}