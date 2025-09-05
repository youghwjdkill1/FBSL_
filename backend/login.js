import { auth } from "./lib/firebase.js";
import { signInWithEmailAndPassword } from "firebase/auth";

document.getElementById('login-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value; 

    try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("로그인 성공했습니다.");
        location.href = "index.html";
    } catch (error) {
        console.log(error.message);
        alert("에러났가 났습니다. 다시 시도해주세요");
    }   
});
