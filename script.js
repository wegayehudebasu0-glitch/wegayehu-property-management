let properties =
JSON.parse(localStorage.getItem("properties")) || [];

let editIndex = -1;

function toggleMenu(){
document.getElementById("sidebar").classList.toggle("active");
}

function showForm(){

document.getElementById("propertyForm").style.display="block";

}

function closeForm(){

document.getElementById("propertyForm").style.display="none";

document.getElementById("pname").value="";
document.getElementById("location").value="";
document.getElementById("units").value="";
document.getElementById("rent").value="";

editIndex=-1;

}

function saveProperty(){

const property={

name:document.getElementById("pname").value,

location:document.getElementById("location").value,

units:document.getElementById("units").value,

rent:document.getElementById("rent").value

};

if(editIndex==-1){

properties.push(property);

}else{

properties[editIndex]=property;

}

localStorage.setItem("properties",JSON.stringify(properties));

closeForm();

loadProperties();

}

function loadProperties(){

let html="";

properties.forEach((p,index)=>{

html+=`

<tr>

<td>${index+1}</td>

<td>${p.name}</td>

<td>${p.location}</td>

<td>${p.units}</td>

<td>$${p.rent}</td>

<td>

<button onclick="editProperty(${index})">Edit</button>

<button onclick="deleteProperty(${index})">Delete</button>

</td>

</tr>

`;

});

document.getElementById("propertyTable").innerHTML=html;

document.getElementById("properties").innerText=properties.length;

}

function deleteProperty(index){

if(confirm("Delete this property?")){

properties.splice(index,1);

localStorage.setItem("properties",JSON.stringify(properties));

loadProperties();

}

}

function editProperty(index){

editIndex=index;

const p=properties[index];

document.getElementById("pname").value=p.name;

document.getElementById("location").value=p.location;

document.getElementById("units").value=p.units;

document.getElementById("rent").value=p.rent;

showForm();

}

function searchProperty(){

const keyword=document.getElementById("search").value.toLowerCase();

let html="";

properties.forEach((p,index)=>{

if(

p.name.toLowerCase().includes(keyword)

||

p.location.toLowerCase().includes(keyword)

){

html+=`

<tr>

<td>${index+1}</td>

<td>${p.name}</td>

<td>${p.location}</td>

<td>${p.units}</td>

<td>$${p.rent}</td>

<td>

<button onclick="editProperty(${index})">Edit</button>

<button onclick="deleteProperty(${index})">Delete</button>

</td>

</tr>

`;

}

});

document.getElementById("propertyTable").innerHTML=html;

}

loadProperties();

// =======================
// TENANTS
// =======================
let tenants = JSON.parse(localStorage.getItem("tenants")) || [];

let editTenantIndex = -1;

const modal = document.getElementById("tenantModal");
const form = document.getElementById("tenantForm");

if (!modal || !form) {
    console.error("Tenant form not found.");
}


// Open Add Tenant Form

const addTenantBtn = document.getElementById("addTenantBtn");

if (addTenantBtn) {
    addTenantBtn.addEventListener("click", () => {
        modal.style.display = "flex";
        form.reset();
        editTenantIndex = -1;
    });
}

// Close Modal

const cancelBtn = document.getElementById("cancelBtn");

if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
        modal.style.display = "none";
        form.reset();
    });
}

// Save Tenant

if (form) {

form.addEventListener("submit", function(e){

    e.preventDefault();




let tenant={

name:
document.getElementById("tenantName").value,


phone:
document.getElementById("tenantPhone").value,


email:
document.getElementById("tenantEmail").value,


property:
document.getElementById("tenantProperty").value,


unit:
document.getElementById("tenantUnit").value,


rent:
document.getElementById("tenantRent").value,


leaseStart:
document.getElementById("leaseStart").value,


leaseEnd:
document.getElementById("leaseEnd").value,


status:
document.getElementById("tenantStatus").value,


photo:
document.getElementById("tenantPhoto").value
};

// Display Tenants


function loadTenants(){


let table =
document.getElementById("tenantTable");


table.innerHTML="";



tenants.forEach((tenant,index)=>{


let photo =
tenant.photo ?

`<img class="tenant-photo" src="${tenant.photo}">`

:

`<div class="tenant-photo">
👤
</div>`;


table.innerHTML += `

<tr>


<td>

${photo}

</td>


<td>
${tenant.name}
</td>


<td>
${tenant.phone}
</td>


<td>
${tenant.email}
</td>


<td>
${tenant.property}
</td>


<td>
${tenant.unit}
</td>


<td>
$${tenant.rent}
</td>



<td class="status-${tenant.status.toLowerCase()}">

${tenant.status}

</td>



<td>


<button 
class="action-btn edit-btn"
onclick="editTenant(${index})">

Edit

</button>



<button 
class="action-btn delete-btn"
onclick="deleteTenant(${index})">

Delete

</button>


</td>


</tr>

`;


});


}




// Edit Tenant


function editTenant(index){


let tenant =
tenants[index];


editTenantIndex=index;


document.getElementById("tenantName").value=
tenant.name;


document.getElementById("tenantPhone").value=
tenant.phone;


document.getElementById("tenantEmail").value=
tenant.email;


document.getElementById("tenantProperty").value=
tenant.property;


document.getElementById("tenantUnit").value=
tenant.unit;


document.getElementById("tenantRent").value=
tenant.rent;


document.getElementById("leaseStart").value=
tenant.leaseStart;


document.getElementById("leaseEnd").value=
tenant.leaseEnd;


document.getElementById("tenantStatus").value=
tenant.status;


modal.style.display="flex";


}




// Delete Tenant


function deleteTenant(index){


if(confirm("Delete this tenant?")){


tenants.splice(index,1);


localStorage.setItem(
"tenants",
JSON.stringify(tenants)
);


loadTenants();


}


}




// Search Tenant


document
.getElementById("searchTenant")
.addEventListener("keyup",function(){


let keyword=this.value.toLowerCase();


let rows=
document.querySelectorAll("#tenantTable tr");


rows.forEach(row=>{


if(row.innerText.toLowerCase()
.includes(keyword)){


row.style.display="";


}else{


row.style.display="none";


}



});


});




// Initial Load

loadTenants();

if (typeof loadDashboard === "function") {
    loadDashboard();

}
  
  
// Photo Upload

let photoFile =
document.getElementById("tenantPhoto").files[0];


if(photoFile){

let reader=new FileReader();


reader.onload=function(){

tenant.photo=reader.result;

saveTenant(tenant);

};


reader.readAsDataURL(photoFile);


}else{

saveTenant(tenant);

}



});




// Save Tenant Function


function saveTenant(tenant){


if(editTenantIndex===-1){


tenants.push(tenant);


}else{


tenants[editTenantIndex]=tenant;


}



localStorage.setItem(
"tenants",
JSON.stringify(tenants)
);


modal.style.display="none";


form.reset();


});

}






// =======================
// DASHBOARD
// =======================
// =================================
// DASHBOARD DATA
// =================================


function loadDashboard(){


// Tenants

let tenants =
JSON.parse(localStorage.getItem("tenants")) || [];
  
// ===============================
// Maintenance Calculation
// ===============================


let maintenance =

JSON.parse(

localStorage.getItem("maintenance")

) || [];





let pendingRepair = 0;

let maintenanceExpense = 0;



maintenance.forEach(m=>{


if(m.status !== "Completed"){


pendingRepair++;


}


maintenanceExpense += Number(m.cost);



});







let pendingElement =

document.getElementById(
"pendingMaintenance"
);



if(pendingElement){


pendingElement.innerHTML =
pendingRepair;


}







let costElement =

document.getElementById(
"maintenanceCost"
);



if(costElement){


costElement.innerHTML =

"$" +
maintenanceExpense.toLocaleString();


}







// Recent Maintenance


let maintenanceTable =

document.getElementById(
"recentMaintenance"
);




if(maintenanceTable){


maintenanceTable.innerHTML="";



maintenance

.slice(-5)

.reverse()

.forEach(m=>{


maintenanceTable.innerHTML += `


<tr>


<td>
${m.tenant}
</td>


<td>
${m.category}
</td>


<td>
${m.status}
</td>


<td>
${m.technician}
</td>


<td>
$${m.cost}
</td>


</tr>


`;



});



}

  
// Properties

let properties =
JSON.parse(localStorage.getItem("properties")) || [];


// Rent Records

let rents =
JSON.parse(localStorage.getItem("rents")) || [];




// Total tenants

let tenantElement =
document.getElementById("totalTenants");


if(tenantElement){

tenantElement.innerHTML =
tenants.length;

}




// Total properties

let propertyElement =
document.getElementById("properties");


if(propertyElement){

propertyElement.innerHTML =
properties.length;

}





// Rent Calculation


let collected = 0;

let pending = 0;



rents.forEach(r=>{


if(r.status==="Paid"){


collected += Number(r.amount);


}


else{


pending += Number(r.amount);


}



});




// Display Income


let collectedElement =
document.getElementById("collectedRent");


if(collectedElement){

collectedElement.innerHTML =
"$"+collected.toLocaleString();

}




let pendingElement =
document.getElementById("pendingRent");


if(pendingElement){

pendingElement.innerHTML =
"$"+pending.toLocaleString();

}





// Recent Rent Payments


let table =
document.getElementById("recentRent");



if(table){


table.innerHTML="";



rents
.slice(-5)
.reverse()
.forEach(r=>{


table.innerHTML += `


<tr>

<td>
${r.tenant}
</td>


<td>
${r.property}
</td>


<td>
$${r.amount}
</td>


<td>
${r.status}
</td>


<td>
${r.paymentDate}
</td>


</tr>


`;


});


}



}




loadDashboard():
// ===============================
// Utility Calculation
// ===============================


let utilities =

JSON.parse(
localStorage.getItem("utilities")
) || [];



let utilityTotal = 0;



utilities.forEach(u=>{


utilityTotal += Number(u.total);



});





let utilityElement =
document.getElementById("utilityCost");



if(utilityElement){


utilityElement.innerHTML =

"$" + utilityTotal.toLocaleString();


}




let utilityCountElement =

document.getElementById("utilityCount");



if(utilityCountElement){


utilityCountElement.innerHTML =

utilities.length;


}






// Recent Utility Bills


let utilityTable =

document.getElementById("recentUtilities");



if(utilityTable){



utilityTable.innerHTML="";



utilities

.slice(-5)

.reverse()

.forEach(u=>{


utilityTable.innerHTML += `


<tr>


<td>
${u.tenant}
</td>


<td>
${u.type}
</td>


<td>
${u.usage} Units
</td>


<td>
$${u.total}
</td>


<td>
${u.month}
</td>


</tr>


`;



});


};
js/rent.js
// ===================================
// RENT COLLECTION SYSTEM
// ===================================


let rents = 
JSON.parse(localStorage.getItem("rents")) || [];


let editRentIndex = -1;



const rentModal =
document.getElementById("rentModal");


const rentForm =
document.getElementById("rentForm");



// Open Modal

document
.getElementById("addRentBtn")
.addEventListener("click",()=>{


rentModal.style.display="flex";


rentForm.reset();


editRentIndex=-1;


});




// Close Modal


document
.getElementById("cancelRent")
.addEventListener("click",()=>{


rentModal.style.display="none";


rentForm.reset();


});




// Save Rent Payment


rentForm.addEventListener("submit",function(e){


e.preventDefault();



let rent={


tenant:
document.getElementById("rentTenant").value,


property:
document.getElementById("rentProperty").value,


month:
document.getElementById("rentMonth").value,


amount:
Number(
document.getElementById("rentAmount").value
),


status:
document.getElementById("rentStatus").value,


paymentDate:
document.getElementById("paymentDate").value



};




if(editRentIndex===-1){


rents.push(rent);


}

else{


rents[editRentIndex]=rent;


}



localStorage.setItem(

"rents",

JSON.stringify(rents)

);



rentModal.style.display="none";


rentForm.reset();


loadRents();

if(typeof loadDashboard === "function"){

loadDashboard();

}



});





// Display Rent Records


function loadRents(){



let table =
document.getElementById("rentTable");



table.innerHTML="";



rents.forEach((rent,index)=>{


table.innerHTML += `


<tr>


<td>
${rent.tenant}
</td>



<td>
${rent.property}
</td>



<td>
${rent.month}
</td>



<td>
$${rent.amount.toLocaleString()}
</td>




<td class="status-${rent.status.toLowerCase()}">

${rent.status}

</td>




<td>

${rent.paymentDate}

</td>



<td>


<button

class="action-btn edit-btn"

onclick="editRent(${index})">

Edit

</button>



<button

class="action-btn delete-btn"

onclick="deleteRent(${index})">

Delete

</button>


</td>



</tr>


`;



});



}




// Edit Rent


function editRent(index){


let rent =
rents[index];



editRentIndex=index;



document.getElementById("rentTenant").value=
rent.tenant;



document.getElementById("rentProperty").value=
rent.property;



document.getElementById("rentMonth").value=
rent.month;



document.getElementById("rentAmount").value=
rent.amount;



document.getElementById("rentStatus").value=
rent.status;



document.getElementById("paymentDate").value=
rent.paymentDate;




rentModal.style.display="flex";



}






// Delete Rent


function deleteRent(index){


if(confirm("Delete this payment record?")){


rents.splice(index,1);



localStorage.setItem(

"rents",

JSON.stringify(rents)

);



loadRents();

if(typeof loadDashboard === "function"){

loadDashboard();

}


}



}






// Search Rent


document

.getElementById("searchRent")

.addEventListener("keyup",function(){



let keyword =
this.value.toLowerCase();




let rows =
document.querySelectorAll("#rentTable tr");



rows.forEach(row=>{


if(

row.innerText
.toLowerCase()
.includes(keyword)

){


row.style.display="";


}

else{


row.style.display="none";


}


});



});





// Dashboard Income Update


function calculateRentIncome(){



let total=0;



rents.forEach(r=>{


if(r.status==="Paid"){


total += Number(r.amount);


}



});



return total;


}




// Initial Load


loadRents();

if(typeof loadDashboard === "function"){

loadDashboard();

}
js/utilities.js
// =====================================
// UTILITY BILLING SYSTEM
// =====================================


let utilities = 
JSON.parse(localStorage.getItem("utilities")) || [];


let editUtilityIndex = -1;



const utilityModal =
document.getElementById("utilityModal");


const utilityForm =
document.getElementById("utilityForm");




// Open Modal


document
.getElementById("addUtilityBtn")
.addEventListener("click",()=>{


utilityModal.style.display="flex";


utilityForm.reset();


editUtilityIndex=-1;


});





// Close Modal


document
.getElementById("cancelUtility")
.addEventListener("click",()=>{


utilityModal.style.display="none";


utilityForm.reset();


});






// Save Utility Bill


utilityForm.addEventListener("submit",function(e){


e.preventDefault();



let previous =
Number(
document.getElementById("previousReading").value
);



let current =
Number(
document.getElementById("currentReading").value
);



let rate =
Number(
document.getElementById("utilityRate").value
);




let usage = current - previous;


let total = usage * rate;





let bill={


tenant:
document.getElementById("utilityTenant").value,


property:
document.getElementById("utilityProperty").value,


type:
document.getElementById("utilityType").value,


previous:previous,


current:current,


usage:usage,


rate:rate,


total:total,


month:
document.getElementById("utilityMonth").value



};





if(editUtilityIndex===-1){


utilities.push(bill);


}

else{


utilities[editUtilityIndex]=bill;


}





localStorage.setItem(

"utilities",

JSON.stringify(utilities)

);



utilityModal.style.display="none";


utilityForm.reset();



loadUtilities();
if(typeof loadDashboard === "function"){

loadDashboard();

}

});






// Display Utility Bills


function loadUtilities(){



let table =
document.getElementById("utilityTable");



table.innerHTML="";




utilities.forEach((u,index)=>{



table.innerHTML += `


<tr>


<td>

${u.tenant}

</td>


<td>

${u.property}

</td>


<td class="${u.type.toLowerCase()}">

${u.type}

</td>



<td>

${u.usage}

Units

</td>



<td>

${u.rate}

</td>



<td>

$${u.total.toLocaleString()}

</td>



<td>

${u.month}

</td>




<td>



<button

class="action-btn edit-btn"

onclick="editUtility(${index})">

Edit

</button>



<button

class="action-btn delete-btn"

onclick="deleteUtility(${index})">

Delete

</button>



</td>


</tr>


`;



});



}







// Edit Utility


function editUtility(index){


let u =
utilities[index];



editUtilityIndex=index;




document.getElementById("utilityTenant").value =
u.tenant;



document.getElementById("utilityProperty").value =
u.property;



document.getElementById("utilityType").value =
u.type;



document.getElementById("previousReading").value =
u.previous;



document.getElementById("currentReading").value =
u.current;



document.getElementById("utilityRate").value =
u.rate;



document.getElementById("utilityMonth").value =
u.month;




utilityModal.style.display="flex";



}








// Delete Utility


function deleteUtility(index){


if(confirm("Delete this utility bill?")){


utilities.splice(index,1);



localStorage.setItem(

"utilities",

JSON.stringify(utilities)

);



loadUtilities();
if(typeof loadDashboard === "function"){

loadDashboard();

}

}



}









// Search Utility


document

.getElementById("searchUtility")

.addEventListener("keyup",function(){



let keyword =
this.value.toLowerCase();



let rows =
document.querySelectorAll("#utilityTable tr");



rows.forEach(row=>{


if(

row.innerText

.toLowerCase()

.includes(keyword)

){


row.style.display="";


}

else{


row.style.display="none";


}



});



});






// Total Utility Cost


function calculateUtilityCost(){


let total=0;



utilities.forEach(u=>{


total += Number(u.total);



});



return total;


}






// Initial Load


loadUtilities();

js/maintenance.js
// =====================================
// MAINTENANCE MANAGEMENT SYSTEM
// =====================================


let maintenanceRequests =

JSON.parse(
localStorage.getItem("maintenance")
) || [];



let editMaintenanceIndex = -1;



const maintenanceModal =

document.getElementById(
"maintenanceModal"
);



const maintenanceForm =

document.getElementById(
"maintenanceForm"
);




// Open Modal


document

.getElementById("addMaintenanceBtn")

.addEventListener("click",()=>{


maintenanceModal.style.display="flex";


maintenanceForm.reset();


editMaintenanceIndex=-1;


});






// Close Modal


document

.getElementById("cancelMaintenance")

.addEventListener("click",()=>{


maintenanceModal.style.display="none";


maintenanceForm.reset();


});







// Save Request


maintenanceForm

.addEventListener("submit",function(e){


e.preventDefault();




let request={



tenant:

document.getElementById(
"maintenanceTenant"
).value,



category:

document.getElementById(
"maintenanceCategory"
).value,



problem:

document.getElementById(
"maintenanceProblem"
).value,



technician:

document.getElementById(
"technician"
).value,



priority:

document.getElementById(
"priority"
).value,



status:

document.getElementById(
"maintenanceStatus"
).value,



cost:

Number(
document.getElementById(
"repairCost"
).value
)



};






if(editMaintenanceIndex===-1){


maintenanceRequests.push(request);


}

else{


maintenanceRequests[editMaintenanceIndex]
=
request;


}





localStorage.setItem(

"maintenance",

JSON.stringify(
maintenanceRequests
)

);




maintenanceModal.style.display="none";


maintenanceForm.reset();



loadMaintenance();

if(typeof loadDashboard === "function"){

loadDashboard();

}
});







// Display Maintenance Requests



function loadMaintenance(){



let table =

document.getElementById(
"maintenanceTable"
);



table.innerHTML="";




maintenanceRequests.forEach(
(request,index)=>{



table.innerHTML += `



<tr>



<td>

${request.tenant}

</td>



<td>

${request.category}

</td>



<td>

${request.problem}

</td>



<td>

${request.technician}

</td>




<td class="priority-${request.priority.toLowerCase()}">

${request.priority}

</td>





<td class="status-${request.status.toLowerCase().replace(" ","-")}">

${request.status}

</td>




<td>

$${request.cost}

</td>




<td>



<button

class="action-btn edit-btn"

onclick="editMaintenance(${index})">

Edit

</button>




<button

class="action-btn delete-btn"

onclick="deleteMaintenance(${index})">

Delete

</button>



</td>




</tr>



`;



}

);



}








// Edit Request


function editMaintenance(index){


let r =

maintenanceRequests[index];



editMaintenanceIndex=index;




document.getElementById(
"maintenanceTenant"
).value=r.tenant;



document.getElementById(
"maintenanceCategory"
).value=r.category;



document.getElementById(
"maintenanceProblem"
).value=r.problem;



document.getElementById(
"technician"
).value=r.technician;



document.getElementById(
"priority"
).value=r.priority;



document.getElementById(
"maintenanceStatus"
).value=r.status;



document.getElementById(
"repairCost"
).value=r.cost;




maintenanceModal.style.display="flex";



}







// Delete Request


function deleteMaintenance(index){



if(confirm(
"Delete this maintenance request?"
)){



maintenanceRequests.splice(
index,
1
);



localStorage.setItem(

"maintenance",

JSON.stringify(
maintenanceRequests
)

);



loadMaintenance();

if(typeof loadDashboard === "function"){

loadDashboard();

}
}



}







// Search


document

.getElementById(
"searchMaintenance"
)

.addEventListener(
"keyup",
function(){



let keyword =

this.value.toLowerCase();




let rows =

document.querySelectorAll(
"#maintenanceTable tr"
);



rows.forEach(row=>{


if(

row.innerText
.toLowerCase()
.includes(keyword)

){


row.style.display="";


}

else{


row.style.display="none";


}



});



});







// Total Maintenance Cost


function calculateMaintenanceCost(){



let total=0;



maintenanceRequests.forEach(r=>{


total += Number(r.cost);



});



return total;


}







// Initial Load


loadMaintenance();

js/reports.js
/*==========================================
 Property Management Reports Engine
 Part 7C-1
==========================================*/

// -------------------------------
// Load Data
// -------------------------------

const properties =
JSON.parse(localStorage.getItem("properties")) || [];

const tenants =
JSON.parse(localStorage.getItem("tenants")) || [];

const rents =
JSON.parse(localStorage.getItem("rents")) || [];

const utilities =
JSON.parse(localStorage.getItem("utilities")) || [];

const maintenance =
JSON.parse(localStorage.getItem("maintenance")) || [];



// -------------------------------
// Currency Formatter
// -------------------------------

function money(value){

return "$" + Number(value).toLocaleString(undefined,{
minimumFractionDigits:2,
maximumFractionDigits:2
});

}



// -------------------------------
// KPI Variables
// -------------------------------

let totalRentCollected = 0;

let pendingRent = 0;

let utilityExpense = 0;

let maintenanceExpense = 0;

let occupiedUnits = 0;

let vacantUnits = 0;

let occupancyRate = 0;

let netIncome = 0;



// -------------------------------
// Rent Calculation
// -------------------------------

rents.forEach(r=>{

const amount = Number(r.amount) || 0;

if(r.status==="Paid"){

totalRentCollected += amount;

}else{

pendingRent += amount;

}

});



// -------------------------------
// Utility Expenses
// -------------------------------

utilities.forEach(u=>{

utilityExpense += Number(u.total) || 0;

});



// -------------------------------
// Maintenance Cost
// -------------------------------

maintenance.forEach(m=>{

maintenanceExpense += Number(m.cost) || 0;

});



// -------------------------------
// Occupancy
// -------------------------------

occupiedUnits = tenants.filter(

t=>t.status==="Active"

).length;



vacantUnits =

Math.max(

properties.length - occupiedUnits,

0

);



if(properties.length>0){

occupancyRate =

(occupiedUnits/properties.length)*100;

}



// -------------------------------
// Net Income
// -------------------------------

netIncome =

totalRentCollected

-

utilityExpense

-

maintenanceExpense;



// -------------------------------
// Dashboard Cards
// -------------------------------

document.getElementById("totalRent").innerHTML =
money(totalRentCollected);

document.getElementById("pendingRent").innerHTML =
money(pendingRent);

document.getElementById("utilityExpense").innerHTML =
money(utilityExpense);

document.getElementById("maintenanceExpense").innerHTML =
money(maintenanceExpense);

document.getElementById("netIncome").innerHTML =
money(netIncome);

document.getElementById("occupancyRate").innerHTML =
occupancyRate.toFixed(1)+"%";



// -------------------------------
// Building Statistics
// -------------------------------

document.getElementById("statProperties").innerHTML =
properties.length;

document.getElementById("statTenants").innerHTML =
tenants.length;

document.getElementById("statOccupied").innerHTML =
occupiedUnits;

document.getElementById("statVacant").innerHTML =
vacantUnits;

document.getElementById("statUtilities").innerHTML =
utilities.length;

document.getElementById("statMaintenance").innerHTML =
maintenance.length;
/*==========================================
 Part 7C-2
 Monthly Financial Summary
==========================================*/

// Store monthly data
const monthlyData = {};

// Create a month if it doesn't exist
function createMonth(month) {

    if (!month) return;

    if (!monthlyData[month]) {

        monthlyData[month] = {

            rent: 0,
            utilities: 0,
            maintenance: 0

        };

    }

}

// -------------------------
// Rent
// -------------------------

rents.forEach(r => {

    const month = r.month || "Unknown";

    createMonth(month);

    if (r.status === "Paid") {

        monthlyData[month].rent += Number(r.amount) || 0;

    }

});

// -------------------------
// Utilities
// -------------------------

utilities.forEach(u => {

    const month = u.month || "Unknown";

    createMonth(month);

    monthlyData[month].utilities += Number(u.total) || 0;

});

// -------------------------
// Maintenance
// -------------------------

maintenance.forEach(m => {

    // If you add a repairDate field later,
    // this report will automatically become
    // more accurate.

    const month = m.month || "Unknown";

    createMonth(month);

    monthlyData[month].maintenance += Number(m.cost) || 0;

});

// -------------------------
// Build Monthly Table
// -------------------------

const monthlyTable =
document.getElementById("monthlySummary");

if (monthlyTable) {

    monthlyTable.innerHTML = "";

    Object.keys(monthlyData)
        .sort()
        .forEach(month => {

            const rent = monthlyData[month].rent;

            const utilities = monthlyData[month].utilities;

            const maintenanceCost =
                monthlyData[month].maintenance;

            const profit =
                rent -
                utilities -
                maintenanceCost;

            monthlyTable.innerHTML += `

<tr>

<td>${month}</td>

<td>${money(rent)}</td>

<td>${money(utilities)}</td>

<td>${money(maintenanceCost)}</td>

<td class="${profit >= 0 ? "positive" : "negative"}">

${money(profit)}

</td>

</tr>

`;

        });

}
/*==========================================
 Part 7C-3
 Recent Transactions
==========================================*/

const transactions = [];

// ----------------------------------
// Rent Payments
// ----------------------------------

rents.forEach(r => {

    transactions.push({

        type: "Rent",

        description:
            (r.tenant || "Unknown Tenant") +
            " (" +
            (r.property || "Property") +
            ")",

        amount: Number(r.amount) || 0,

        date:
            r.paymentDate ||
            r.month ||
            "",

        sortDate:
            r.paymentDate ||
            r.month ||
            "1900-01-01"

    });

});

// ----------------------------------
// Utility Bills
// ----------------------------------

utilities.forEach(u => {

    transactions.push({

        type: u.type || "Utility",

        description:
            (u.tenant || "Unknown Tenant") +
            " - " +
            (u.property || ""),

        amount: -(Number(u.total) || 0),

        date:
            u.month || "",

        sortDate:
            u.month || "1900-01"

    });

});

// ----------------------------------
// Maintenance
// ----------------------------------

maintenance.forEach(m => {

    transactions.push({

        type: "Maintenance",

        description:
            m.category +
            " - " +
            (m.technician || "No Technician"),

        amount: -(Number(m.cost) || 0),

        date:
            m.repairDate ||
            m.month ||
            "",

        sortDate:
            m.repairDate ||
            m.month ||
            "1900-01-01"

    });

});

// ----------------------------------
// Sort newest first
// ----------------------------------

transactions.sort((a, b) => {

    return new Date(b.sortDate) - new Date(a.sortDate);

});

// ----------------------------------
// Populate Table
// ----------------------------------

const transactionTable =
document.getElementById("recentTransactions");

if (transactionTable) {

    transactionTable.innerHTML = "";

    transactions
        .slice(0, 20)
        .forEach(t => {

            transactionTable.innerHTML += `

<tr>

<td>${t.type}</td>

<td>${t.description}</td>

<td class="${t.amount >= 0 ? "positive" : "negative"}">

${money(t.amount)}

</td>

<td>${t.date}</td>

</tr>

`;

        });

}
/*==========================================
 Part 7C-4
 Advanced Analytics
==========================================*/

// ----------------------------------
// Property Performance
// ----------------------------------

const propertyAnalytics = {};

properties.forEach(property => {

    const propertyName =
        property.name ||
        property.propertyName ||
        property.title ||
        "Unknown Property";

    propertyAnalytics[propertyName] = {

        rent: 0,
        utility: 0,
        maintenance: 0,
        tenants: 0

    };

});

// ------------------------------
// Rent by Property
// ------------------------------

rents.forEach(r => {

    if (!propertyAnalytics[r.property]) {

        propertyAnalytics[r.property] = {

            rent: 0,
            utility: 0,
            maintenance: 0,
            tenants: 0

        };

    }

    if (r.status === "Paid") {

        propertyAnalytics[r.property].rent +=
            Number(r.amount) || 0;

    }

});

// ------------------------------
// Utilities by Property
// ------------------------------

utilities.forEach(u => {

    if (!propertyAnalytics[u.property]) {

        propertyAnalytics[u.property] = {

            rent: 0,
            utility: 0,
            maintenance: 0,
            tenants: 0

        };

    }

    propertyAnalytics[u.property].utility +=
        Number(u.total) || 0;

});

// ------------------------------
// Maintenance by Property
// ------------------------------

maintenance.forEach(m => {

    const property =
        m.property || "Unknown Property";

    if (!propertyAnalytics[property]) {

        propertyAnalytics[property] = {

            rent: 0,
            utility: 0,
            maintenance: 0,
            tenants: 0

        };

    }

    propertyAnalytics[property].maintenance +=
        Number(m.cost) || 0;

});

// ------------------------------
// Tenant Count
// ------------------------------

tenants.forEach(t => {

    const property =
        t.property || "Unknown Property";

    if (!propertyAnalytics[property]) {

        propertyAnalytics[property] = {

            rent: 0,
            utility: 0,
            maintenance: 0,
            tenants: 0

        };

    }

    propertyAnalytics[property].tenants++;

});

// ------------------------------
// Calculate Net Income
// ------------------------------

const analytics = Object.entries(propertyAnalytics)
.map(([name,data])=>{

    return{

        property:name,

        rent:data.rent,

        utility:data.utility,

        maintenance:data.maintenance,

        tenants:data.tenants,

        netIncome:

            data.rent

            -

            data.utility

            -

            data.maintenance

    };

});

// ------------------------------
// Highest Income Property
// ------------------------------

analytics.sort((a,b)=>

b.netIncome-a.netIncome

);

console.table(analytics);

// ------------------------------
// Dashboard Console Summary
// ------------------------------

console.log(

"Best Performing Property:",

analytics.length ?

analytics[0].property :

"None"

);

console.log(

"Total Properties:",

analytics.length

);

console.log(

"Total Net Income:",

money(netIncome)

);
/*==========================================
 Part 7C-5
 Export & Printing
==========================================*/


// ----------------------------------
// Export CSV
// ----------------------------------

const exportButton =
document.getElementById("exportCSV");


if(exportButton){


exportButton.addEventListener("click",()=>{


let csv = [];


// Header

csv.push([

"Report Type",
"Description",
"Amount",
"Date"

]);



// Add Transactions

transactions.forEach(t=>{


csv.push([

t.type,

t.description,

t.amount,

t.date

]);


});



// Convert to CSV

let csvContent =

csv.map(row=>

row.join(",")

).join("\n");




// Create File

let blob = new Blob(

[csvContent],

{

type:"text/csv"

}

);




// Download

let url =
URL.createObjectURL(blob);


let link =
document.createElement("a");


link.href=url;


link.download =
"Property_Management_Report.csv";


document.body.appendChild(link);


link.click();


document.body.removeChild(link);



URL.revokeObjectURL(url);



});



}







// ----------------------------------
// Print Report
// ----------------------------------


const printButton =

document.getElementById(
"printReport"
);



if(printButton){


printButton.addEventListener(

"click",

()=>{


window.print();


}

);


}







// ----------------------------------
// Generate Report Date
// ----------------------------------


function reportDate(){


let today =
new Date();



return today.toLocaleDateString();



}




console.log(

"Report Generated:",

reportDate()

);
js/auth.js
// =================================
// PROPERTY MANAGEMENT LOGIN SYSTEM
// =================================


// Default Users

let users =

JSON.parse(

localStorage.getItem("users")

)

||


[

{

username:"admin",

password:"1234",

role:"Admin"

},


{

username:"manager",

password:"1234",

role:"Manager"

},


{

username:"account",

password:"1234",

role:"Accountant"

},


{

username:"guard",

password:"1234",

role:"Guard"

}


];





localStorage.setItem(

"users",

JSON.stringify(users)

);







// Login


document

.getElementById("loginForm")

.addEventListener(

"submit",

function(e){



e.preventDefault();




let username =

document.getElementById(
"username"
).value;



let password =

document.getElementById(
"password"
).value;



let role =

document.getElementById(
"role"
).value;





let user = users.find(u=>


u.username === username &&

u.password === password &&

u.role === role


);





if(user){



localStorage.setItem(

"currentUser",

JSON.stringify(user)

);



window.location.href="../index.html";



}

else{


document.getElementById(
"loginMessage"
).innerHTML =

"Invalid username or password";



}



});
js/permissions.js
// =====================================
// ROLE PERMISSION SYSTEM
// =====================================


const currentUser =

JSON.parse(

localStorage.getItem("currentUser")

);




// If no login redirect

if(!currentUser){

window.location.href =
"pages/login.html";

}





const permissions = {



Admin:[

"dashboard",

"properties",

"tenants",

"rent",

"utilities",

"maintenance",

"reports",

"users"

],



Manager:[

"dashboard",

"properties",

"tenants",

"rent",

"utilities",

"maintenance"

],



Accountant:[

"dashboard",

"rent",

"utilities",

"reports"

],



Guard:[

"dashboard",

"maintenance"

]


};





function checkPermission(page){



return permissions

[currentUser.role]

.includes(page);



}







function logout(){



localStorage.removeItem(
"currentUser"
);



window.location.href=
"pages/login.html";

let userDisplay =
document.getElementById("userName");


if(userDisplay){


userDisplay.innerHTML =

currentUser.username +

" ("+

currentUser.role+

")";


}
  // Hide unauthorized menu items


document

.querySelectorAll("[data-page]")

.forEach(menu=>{


let page =
menu.dataset.page;



if(!checkPermission(page)){


menu.style.display="none";


}


});
}

js/users.js
// =====================================
// USER MANAGEMENT SYSTEM
// =====================================



let users =

JSON.parse(

localStorage.getItem("users")

) || [];





let userModal =

document.getElementById(
"userModal"
);



let userForm =

document.getElementById(
"userForm"
);







// Open Modal


document

.getElementById("addUserBtn")

.addEventListener("click",()=>{


userModal.style.display="flex";


userForm.reset();


});








// Close Modal


document

.getElementById("cancelUser")

.addEventListener("click",()=>{


userModal.style.display="none";


});







// Save User


userForm.addEventListener(

"submit",

function(e){



e.preventDefault();




let user={



username:

document.getElementById(
"newUsername"
).value,



password:

document.getElementById(
"newPassword"
).value,



role:

document.getElementById(
"newRole"
).value



};






users.push(user);





localStorage.setItem(

"users",

JSON.stringify(users)

);





userModal.style.display="none";



loadUsers();



});








// Display Users


function loadUsers(){



let table =

document.getElementById(
"userTable"
);



table.innerHTML="";




users.forEach((u,index)=>{


table.innerHTML += `


<tr>


<td>

${u.username}

</td>



<td>

${u.role}

</td>




<td>


<button

class="delete-btn"

onclick="deleteUser(${index})">

Delete

</button>


</td>



</tr>


`;



});


}








// Delete User


function deleteUser(index){


if(confirm(

"Delete this user?"

)){



users.splice(index,1);



localStorage.setItem(

"users",

JSON.stringify(users)

);



loadUsers();


}



}





loadUsers();

js/security.js
// =====================================
// SECURITY MANAGEMENT SYSTEM
// =====================================


// Check login session

function checkSession(){


let user =

localStorage.getItem(
"currentUser"
);



if(!user){


window.location.href =
"pages/login.html";


return false;


}



return true;


}




// Run security check

checkSession();






// ================================
// Session Timeout
// ================================


let timeoutMinutes = 30;


let timeout =
timeoutMinutes * 60 * 1000;



let sessionTimer;




function resetSessionTimer(){



clearTimeout(sessionTimer);



sessionTimer = setTimeout(()=>{


alert(
"Session expired. Please login again."
);



logout();



},timeout);



}





document.addEventListener(

"click",

resetSessionTimer

);



document.addEventListener(

"keypress",

resetSessionTimer

);



resetSessionTimer();








// ================================
// Secure Logout
// ================================


function logout(){



createAuditLog(

"Logout",

"User logged out"

);



localStorage.removeItem(

"currentUser"

);



window.location.href =
"pages/login.html";


}

js/audit.js
// =====================================
// AUDIT LOG SYSTEM
// =====================================



let auditLogs =

JSON.parse(

localStorage.getItem(
"auditLogs"

)

)||[];





function createAuditLog(action,details){



let user =

JSON.parse(

localStorage.getItem(
"currentUser"

)

);





let log={



user:

user ?

user.username :

"Unknown",



role:

user ?

user.role :

"",



action:action,



details:details,



date:

new Date()

.toLocaleString()



};






auditLogs.push(log);




localStorage.setItem(

"auditLogs",

JSON.stringify(
auditLogs

)

);



}







// Example usage:
//
// createAuditLog(
// "Rent Added",
// "Tenant paid monthly rent"
// );

js/tenant-auth.js
const tenantAccounts =
JSON.parse(
localStorage.getItem("tenantAccounts")
) || [];

document
.getElementById("tenantLoginForm")
.addEventListener("submit",function(e){

e.preventDefault();

const username =
document.getElementById(
"tenantUsername"
).value;

const password =
document.getElementById(
"tenantPassword"
).value;

const tenant =
tenantAccounts.find(t=>

t.username===username &&

t.password===password

);

if(tenant){

localStorage.setItem(

"tenantSession",

JSON.stringify(tenant)

);

window.location.href="index.html";

}else{

document.getElementById(
"tenantMessage"
).innerHTML=

"Invalid login.";

}

});

server/app.js

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        app: "PropertyMS API",
        version: "1.0.0",
        status: "Running"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

js/payment.js

/* ==========================================
   PAYMENT MANAGEMENT SYSTEM
========================================== */

// Load data from LocalStorage

let invoices =
JSON.parse(
localStorage.getItem("invoices")
) || [];

let payments =
JSON.parse(
localStorage.getItem("payments")
) || [];

let selectedInvoice = null;


// ----------------------------
// Create Demo Data
// ----------------------------

if(invoices.length===0){

    invoices = [

        {
            id:1,
            type:"Monthly Rent",
            amount:18000,
            status:"Pending"
        },

        {
            id:2,
            type:"Water Bill",
            amount:620,
            status:"Pending"
        },

        {
            id:3,
            type:"Electricity Bill",
            amount:1240,
            status:"Pending"
        }

    ];

    localStorage.setItem(
        "invoices",
        JSON.stringify(invoices)
    );

}



// ----------------------------
// Load Dashboard
// ----------------------------

function loadDashboard(){

    let rent = 0;

    let utility = 0;

    let total = 0;

    let table =
    document.getElementById(
    "invoiceTable"
    );

    table.innerHTML="";

    invoices.forEach(invoice=>{

        if(invoice.status==="Pending"){

            total += invoice.amount;

            if(invoice.type==="Monthly Rent"){

                rent += invoice.amount;

            }else{

                utility += invoice.amount;

            }

        }

        table.innerHTML += `

        <tr>

        <td>#${invoice.id}</td>

        <td>${invoice.type}</td>

        <td>ETB ${invoice.amount.toLocaleString()}</td>

        <td>

        <span class="status-${invoice.status.toLowerCase()}">

        ${invoice.status}

        </span>

        </td>

        <td>

        ${
        invoice.status==="Pending"
        ?

        `<button class="pay-button"
        onclick="selectInvoice(${invoice.id})">
        Select
        </button>`

        :

        "-"

        }

        </td>

        </tr>

        `;

    });

    document.getElementById(
    "rentDue"
    ).innerHTML =
    "ETB " + rent.toLocaleString();

    document.getElementById(
    "utilityDue"
    ).innerHTML =
    "ETB " + utility.toLocaleString();

    document.getElementById(
    "totalDue"
    ).innerHTML =
    "ETB " + total.toLocaleString();

}






// ----------------------------
// Select Invoice
// ----------------------------

function selectInvoice(id){

    selectedInvoice =

    invoices.find(i=>i.id===id);

    alert(

    selectedInvoice.type +

    " selected."

    );

}






// ----------------------------
// Payment Button
// ----------------------------

document

.getElementById(
"payNowBtn"
)

.addEventListener(

"click",

makePayment

);






// ----------------------------
// Make Payment
// ----------------------------

function makePayment(){

    if(!selectedInvoice){

        alert(
        "Please select an invoice."
        );

        return;

    }

    selectedInvoice.status="Paid";

    let receiptNumber =

    "RCT-" +

    Date.now();

    payments.push({

        receipt:receiptNumber,

        date:new Date().toLocaleDateString(),

        description:selectedInvoice.type,

        amount:selectedInvoice.amount

    });

    localStorage.setItem(

        "payments",

        JSON.stringify(payments)

    );

    localStorage.setItem(

        "invoices",

        JSON.stringify(invoices)

    );

    loadDashboard();

    loadHistory();

    alert(

    "Payment Successful\n\nReceipt: "

    + receiptNumber

    );

    selectedInvoice=null;

}







// ----------------------------
// Payment History
// ----------------------------

function loadHistory(){

    let history =

    document.getElementById(
    "paymentHistory"
    );

    history.innerHTML="";

    payments.forEach(payment=>{

        history.innerHTML += `

        <tr>

        <td>${payment.date}</td>

        <td>${payment.description}</td>

        <td>ETB ${payment.amount.toLocaleString()}</td>

        <td>${payment.receipt}</td>

        </tr>

        `;

    });

}






// ----------------------------
// Initialize
// ----------------------------

loadDashboard();

loadHistory();