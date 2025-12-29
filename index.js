const loginBtn = document.querySelector(".login-btn");
const emailInput = document.querySelector(".email");
const startBtn = document.querySelector(".start-btn");
//function for login button
loginBtn.addEventListener("click", function () {
  const image = document.createElement("img");
  image.src =
    "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=";
  image.className = "test-image";
  document.body.appendChild(image);
});
//function for start button
startBtn.addEventListener("auxclick", function() {
    window.location.href("https://youtube.com");
})
//function for language choosing button
function changeLanguage() {
  let language = document.getElementById("language").value;
  //let langEmail = document.getElementsByClassName("")
  if (language = "1") {
    console.log("1")
  } else {
    console.log("2")
  }
  document.getElementsById("language").innerHTML 
}


