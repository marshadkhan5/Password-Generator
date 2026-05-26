// console.log("Javascript is running ....");


let showPassword = document.getElementById("showPassword")
let generatePasswordBtn = document.getElementById("generatePasswordBtn")


let randomPosswordCharacters = "!@#adgdFGYUIOsfsd$$%356^&777^AAAFGHH8934"


const generatePassword = () => {
    let randomPassword = "";
    // console.log("generate password handler is working...");


for (let i = 0; i < 10; i++) {
    let randomNum = Math.floor(Math.random() * randomPosswordCharacters.length)
    // console.log(randomPosswordCharacters[randomNum]);
    // console.log(randomNum);

    randomPassword += randomPosswordCharacters[randomNum]




        // console.log(randomNum);

    }

showPassword.innerText = randomPassword;
}


generatePasswordBtn.addEventListener("click", generatePassword)