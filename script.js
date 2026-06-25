const counters=document.querySelectorAll('.counter');

counters.forEach(counter=>{

const update=()=>{

const target=+counter.dataset.target;

const count=+counter.innerText;

const increment=target/100;

if(count<target){

counter.innerText=Math.ceil(count+increment);

setTimeout(update,20);

}else{

counter.innerText=target;

}

};

update();

});

function filterCourse(category){

const courses=document.querySelectorAll('.course');

courses.forEach(course=>{

if(category==="all"){

course.style.display="block";

}else{

course.style.display=
course.classList.contains(category)
? "block"
: "none";

}

});

}

document
.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

document.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

const name =
this.querySelector('input[type="text"]').value;

const email =
this.querySelector('input[type="email"]').value;

if(name.trim()===""){
alert("Enter Your Name");
return;
}

if(!email.includes("@")){
alert("Enter Valid Email");
return;
}

alert("Form Submitted Successfully");

});

});
function sortTable(columnIndex){

const table =
document.getElementById("feeTable");

let switching = true;

while(switching){

switching = false;

let rows = table.rows;

for(let i=1;i<rows.length-1;i++){

let shouldSwitch = false;

let x =
rows[i].getElementsByTagName("TD")[columnIndex];

let y =
rows[i+1].getElementsByTagName("TD")[columnIndex];

if(
x.innerHTML.toLowerCase() >
y.innerHTML.toLowerCase()
){

shouldSwitch = true;
break;

}

}

if(shouldSwitch){

rows[i].parentNode.insertBefore(
rows[i+1],
rows[i]
);

switching = true;

}

}

}
function sortTable(columnIndex){

const table = document.getElementById("feeTable");
const tbody = table.querySelector("tbody");

const rows = Array.from(tbody.querySelectorAll("tr"));

rows.sort((a,b)=>{

const aText = a.cells[columnIndex].innerText;
const bText = b.cells[columnIndex].innerText;

return aText.localeCompare(bText, undefined, {numeric:true});

});

tbody.innerHTML="";

rows.forEach(row=>{
tbody.appendChild(row);
});

}
const galleryImages =
document.querySelectorAll(".gallery-container img");

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightbox-img");

galleryImages.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImg.src=img.src;

});

});

lightbox.addEventListener("click",()=>{

lightbox.style.display="none";

});