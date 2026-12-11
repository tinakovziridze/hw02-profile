// profile.js - my profile card
const firstName = "tina";
let age = 33;
let sessionsDone = 2;
const city = "tbilisi";
let isStudent = true;
// Update completed sessions
sessionsDone = sessionsDone +1 ;
console.log(` I am ${age} years old.`);
console.log(` I am ${firstName} from ${city}.`);
console.log(` I have completed ${sessionsDone} sessions.`);
// Hobbies and interests
const hobby = "Djing";
const favoriteGenre = "Electronic";
console.log(`My hobby is ${hobby} and my favorite genre is ${favoriteGenre}.`);
console.log(`student: ${isStudent}`);
// Check data types
console.log(typeof hobby);
console.log(typeof age);
console.log(typeof isStudent);