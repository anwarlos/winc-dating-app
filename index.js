"use strict";

const mockData = require("./mockData.js").data;
const prompt = require("prompt-sync")({ sigint: true, eot: true }); // Ctrl+C or Ctrl+D stops the program

const profile = {};

// --- Names: must contain at least one letter (so not empty) ---
// A character is a letter when its upper and lower case are different.
let firstName = "";
let firstNameHasLetter = false;
while (!firstNameHasLetter) {
  firstName = prompt("What is your first name? ").trim();
  for (const char of firstName) {
    if (char.toUpperCase() !== char.toLowerCase()) {
      firstNameHasLetter = true;
    }
  }
}
profile.first_name = firstName;

let lastName = "";
let lastNameHasLetter = false;
while (!lastNameHasLetter) {
  lastName = prompt("What is your last name? ").trim();
  for (const char of lastName) {
    if (char.toUpperCase() !== char.toLowerCase()) {
      lastNameHasLetter = true;
    }
  }
}
profile.last_name = lastName;

// --- Ages: numbers, 18 or older, max higher than min ---
let age = Number(prompt("What is your age? "));
while (!Number.isFinite(age) || age < 18) {
  age = Number(prompt("You must be 18 or older. Please enter your age: "));
}
profile.age = age;

let minAge = Number(prompt("What is the minimum age you are interested in? "));
while (!Number.isFinite(minAge) || minAge < 18) {
  minAge = Number(prompt("The minimum age must be 18 or higher: "));
}
profile.min_age_interest = minAge;

let maxAge = Number(prompt("What is the maximum age you are interested in? "));
while (!Number.isFinite(maxAge) || maxAge < 18 || maxAge <= minAge) {
  maxAge = Number(prompt(`The maximum age must be 18+ and higher than ${minAge}: `));
}
profile.max_age_interest = maxAge;

// --- Gender and gender interest: M, F or X ---
const genders = ["M", "F", "X"];

let gender = prompt("What is your gender? (M, F or X) ").trim().toUpperCase();
while (!genders.includes(gender)) {
  gender = prompt("Please enter M, F or X: ").trim().toUpperCase();
}
profile.gender = gender;

let genderInterest = prompt("Which gender are you interested in? (M, F or X) ").trim().toUpperCase();
while (!genders.includes(genderInterest)) {
  genderInterest = prompt("Please enter M, F or X: ").trim().toUpperCase();
}
profile.gender_preference = genderInterest;

// --- Location: rural or city ---
let location = prompt("Where do you live? (rural or city) ").trim().toLowerCase();
while (location !== "rural" && location !== "city") {
  location = prompt("Please enter rural or city: ").trim().toLowerCase();
}
profile.location = location;

// --- Find matches ---
const matches = [];

for (const person of mockData) {
  const theyFitMyAgeRange =
    person.age > profile.min_age_interest && person.age <= profile.max_age_interest;
  const iFitTheirAgeRange =
    profile.age > person.min_age_interest && profile.age <= person.max_age_interest;
  const theyLikeMyGender = person.gender_preference === profile.gender;
  const iLikeTheirGender = profile.gender_preference === person.gender;
  const sameLocation = person.location === profile.location;

  if (theyFitMyAgeRange && iFitTheirAgeRange && theyLikeMyGender && iLikeTheirGender && sameLocation) {
    matches.push(person);
  }
}

// --- Show results ---
console.log(`\nYou have ${matches.length} match(es)!\n`);

for (let i = 0; i < matches.length; i++) {
  const match = matches[i];
  console.log(`${i + 1}. ${match.first_name} ${match.last_name}, ${match.age} years old, lives in a ${match.location} area`);
}
