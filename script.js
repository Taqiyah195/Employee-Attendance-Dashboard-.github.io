const form = document.getElementById("attendanceForm");
const table = document.getElementById("tableBody");

form.addEventListener("submit", function(e){

e.preventDefault();

let id = document.getElementById("id").value;
let name = document.getElementById("name").value;
let dept = document.getElementById("dept").value;
let working = Number(document.getElementById("working").value);
let present = Number(document.getElementById("present").value);
let leave = Number(document.getElementById("leave").value);

if(present>working || leave>working){
alert("Present or Leave Days cannot exceed Working Days");
return;
}

let percent=((present/working)*100).toFixed(1);

let status="",cls="";

if(percent>=90){
status="Excellent";
cls="excellent";
}
else if(percent>=75){
status="Good";
cls="good";
}
else if(percent>=50){
status="Average";
cls="average";
}
else{
status="Poor";
cls="poor";
}

table.innerHTML+=`
<tr>
<td>${id}</td>
<td>${name}</td>
<td>${dept}</td>
<td>${percent}%</td>
<td><span class="badge ${cls}">${status}</span></td>
</tr>
`;

form.reset();

});