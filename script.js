let students = [];

document.getElementById("studentForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let age = document.getElementById("age").value;
let email = document.getElementById("email").value;

let gender = document.querySelector('input[name="gender"]:checked');

let courseCheckbox = document.querySelectorAll('.checkbox-group input:checked');

let courses = [];

courseCheckbox.forEach(function(c){

courses.push(c.value);

});


if(name === ""){

alert("Name cannot be empty");
return;

}

if(age < 18 || age > 60){

alert("Age must be between 18 and 60");
return;

}

if(!gender){

alert("Please select gender");
return;

}

if(courses.length === 0){

alert("Select at least one course");
return;

}


let student = {

name : name,
age : age,
email : email,
gender : gender.value,
courses : courses

};

students.push(student);

displayStudents();

document.getElementById("studentForm").reset();

});



function displayStudents(){

let list = document.getElementById("studentsList");

list.innerHTML = "";

students.forEach(function(s, index){

let card = document.createElement("div");

card.classList.add("student-card");

card.innerHTML = `
<button class="delete-btn" onclick="deleteStudent(${index})">
<i class="fa-solid fa-trash"></i>
</button>

<h3>${s.name}</h3>

<p><b>Age:</b> ${s.age}</p>
<p><b>Email:</b> ${s.email}</p>
<p><b>Gender:</b> ${s.gender}</p>
<p><b>Courses:</b> ${s.courses.join(", ")}</p>
`;

list.appendChild(card);

});

}

function deleteStudent(index){

students.splice(index,1);

displayStudents();

}