// =======================DIGITAL CLOCK===================

// Update the dashboard with the current system time

function updateClock(){
    const clock=document.getElementById("clock");

    if(clock) clock.textContent=new Date(). toLocaleTimeString();
}

//Call the function
updateClock();

//Repeats the clock update every once second (1000 milli seconds)
setInterval(updateClock,1000);
//===============ROVER DATA========================= 
//Stores information about all six rovers

const rovers = [
    {id:"R-01", zone:"Libarary", status:"online", battery: 90, temperature: 32, distance: 2.4},
    {id:"R-02", zone:"Research Lab", status:"online", battery: 85, temperature: 30, distance: 1.8},
    {id:"R-03", zone:"Storage Area", status:"offline", battery: 45, temperature: 35, distance: 3.5},
    {id:"R-04", zone:"Greenhouse", status:"offline", battery: 70, temperature: 28, distance: 3.2},
    {id:"R-05", zone:"Control Room", status:"offline", battery: 95, temperature: 29, distance: 1.5},
    {id:"R-06", zone:"Maintenance Bay", status:"offline", battery: 20, temperature: 40, distance: 1.1}
];
//Update the KPI Dashboard  

function updateDashboard(){
// #####################
// Change online count
// ######################
const online = rovers.filter(rover => rover.status === "online").length;
const onlineCount=document.getElementById("online-count");
onlineCount.textContent=online+ "/" +rovers.length;

// #####################
// Calculate average Battery
// ######################

const totalBattery=rovers.reduce((sum,rover)=>sum+rover.battery,0);
const average=totalBattery/rovers.length;
const averageBattery=document.getElementById("average-battery");
averageBattery.textContent=Math.round(average) + "%";

// #####################
// Calculate alert count
// ######################
const alertCount=rovers.reduce((count,rover)=>{
return count+
        (rover.battery < 20 ? 1 : 0)+
        (rover.temperature > 35 ? 1 : 0);
},0);
const alertElement=document.getElementById("alert-count");
alertElement.textContent=alertCount;


// #####################
// Calculate average distance
// ######################

const totalDistance=rovers.reduce((sum,rover)=>sum+rover.distance,0);
const distance_average=totalDistance/rovers.length;
const average_distance=document.getElementById("distance");
average_distance.textContent=Math.round(distance_average)+ " kms";


}
updateDashboard();

// #####################
// Render Fleet Data
// ######################

function renderFleet(rovers)
{
    const fleetBody = document.getElementById("fleet-body");
    fleetBody.innerHTML = "";

for(let rover of rovers)
{
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${rover.id}</td>
        <td>${rover.zone}</td>
        <td>${rover.status}</td>
        <td>${rover.battery}%</td>
        <td>${rover.temperature}°C</td>
        <td>${rover.distance} km</td>
    `;
    fleetBody.appendChild(row);
  }
}

renderFleet(rovers);
