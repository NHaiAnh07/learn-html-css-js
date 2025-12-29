const loginBtn = document.querySelector(".login-btn");
const emailInput = document.querySelector(".email");
const startBtn = document.querySelector(".start-btn")

loginBtn.addEventListener("click", function () {
  const image = document.createElement("img");
  image.src =
    "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=";
  image.className = "test-image";
  document.body.appendChild(image);
});
loginBtn.addEventListener("auxclick", function() {
    window.location.href("https://youtube.com");
})

startBtn.addEventListener("click", function(){
    emailInput.value += value
})