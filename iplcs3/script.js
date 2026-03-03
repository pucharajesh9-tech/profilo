// ================= TEAM DATA =================

const teams = [
    {name:"Mumbai Indians", captain:"Rohit Sharma", ground:"Wankhede", wins:5},
    {name:"Chennai Super Kings", captain:"MS Dhoni", ground:"Chepauk", wins:5},
    {name:"Royal Challengers Bangalore", captain:"Faf du Plessis", ground:"Chinnaswamy", wins:0}
];

// ================= PLAYER DATA =================

const players = [
    {name:"Rohit Sharma", team:"Mumbai Indians", role:"Batsman", matches:250, runs:6000},
    {name:"MS Dhoni", team:"Chennai Super Kings", role:"Wicket-Keeper", matches:260, runs:5000},
    {name:"Virat Kohli", team:"Royal Challengers Bangalore", role:"Batsman", matches:240, runs:7000}
];

// ================= MATCH DATA =================

const matches = [
    {date:"2026-04-10", teams:"MI vs CSK", venue:"Mumbai", result:"Upcoming"},
    {date:"2026-04-15", teams:"RCB vs MI", venue:"Bangalore", result:"Completed"}
];

// ================= POINTS TABLE =================

let points = [
    {team:"Mumbai Indians", played:10, wins:7, loss:3, points:14},
    {team:"Chennai Super Kings", played:10, wins:6, loss:4, points:12},
    {team:"Royal Challengers Bangalore", played:10, wins:4, loss:6, points:8}
];

// ================= LOAD TEAMS =================

function loadTeams(){
    const container = document.getElementById("teamsContainer");
    if(!container) return;
    container.innerHTML="";
    teams.forEach(t=>{
        container.innerHTML += `
        <div class="card">
            <h3>${t.name}</h3>
            <p>Captain: ${t.captain}</p>
            <p>Home Ground: ${t.ground}</p>
            <p>Titles Won: ${t.wins}</p>
        </div>`;
    });
}

// ================= LOAD PLAYERS =================

function loadPlayers(){
    const container = document.getElementById("playersContainer");
    if(!container) return;
    container.innerHTML="";
    players.forEach(p=>{
        container.innerHTML += `
        <div class="card">
            <h3>${p.name}</h3>
            <p>Team: ${p.team}</p>
            <p>Role: ${p.role}</p>
            <p>Matches: ${p.matches}</p>
            <p>Runs: ${p.runs}</p>
        </div>`;
    });
}

// ================= LOAD MATCHES =================

function loadMatches(){
    const container = document.getElementById("matchesContainer");
    if(!container) return;
    container.innerHTML="";
    matches.forEach(m=>{
        container.innerHTML += `
        <div class="card">
            <h3>${m.teams}</h3>
            <p>Date: ${m.date}</p>
            <p>Venue: ${m.venue}</p>
            <p>Status: ${m.result}</p>
        </div>`;
    });
}

// ================= LOAD POINTS =================

function loadPoints(){
    const tbody = document.querySelector("#pointsTable tbody");
    if(!tbody) return;
    tbody.innerHTML="";
    points.forEach((p,i)=>{
        tbody.innerHTML += `
        <tr class="${i<2?'top-team':''}">
            <td>${p.team}</td>
            <td>${p.played}</td>
            <td>${p.wins}</td>
            <td>${p.loss}</td>
            <td>${p.points}</td>
        </tr>`;
    });
}

function sortPoints(){
    points.sort((a,b)=>b.points-a.points);
    loadPoints();
}

// ================= CONTACT VALIDATION =================

document.addEventListener("DOMContentLoaded",()=>{
    loadTeams();
    loadPlayers();
    loadMatches();
    loadPoints();

    const form=document.getElementById("contactForm");
    if(form){
        form.addEventListener("submit",function(e){
            e.preventDefault();
            const name=document.getElementById("name").value;
            const email=document.getElementById("email").value;
            const message=document.getElementById("message").value;

            if(name===""||email===""||message===""){
                alert("All fields required!");
                return;
            }
            alert("Message submitted successfully!");
            form.reset();
        });
    
    }

    // Player Search + Filter
const searchInput = document.getElementById("playerSearch");
const roleFilter = document.getElementById("roleFilter");

if(searchInput && roleFilter){
    searchInput.addEventListener("input", filterPlayers);
    roleFilter.addEventListener("change", filterPlayers);
}

function filterPlayers(){
    const searchValue = searchInput.value.toLowerCase();
    const selectedRole = roleFilter.value;

    const container = document.getElementById("playersContainer");
    container.innerHTML = "";

    players
        .filter(p => 
            p.name.toLowerCase().includes(searchValue) &&
            (selectedRole === "" || p.role === selectedRole)
        )
        .forEach(p => {
            container.innerHTML += `
                <div class="card">
                    <h3>${p.name}</h3>
                    <p>Team: ${p.team}</p>
                    <p>Role: ${p.role}</p>
                    <p>Matches: ${p.matches}</p>
                    <p>Runs/Wickets: ${p.runs || p.wickets || 0}</p>
                </div>
            `;
        });
}
});