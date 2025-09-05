import { auth } from "./lib/firebase.js";
import { createUserWithEmailAndPassword } from "firebase/auth";

document.getElementById('signup-form').addEventListener('submit',async (event) => {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("회원가입 성공했습니다.");
        location.href = "login.html";
    } catch (error) {
        console.log(error.message);
        alert("에러가 났습니다. 다시 시도해주세요!");
    }
});

