console.log("StudyNest JS is working!");
const buttons = document.querySelectorAll(".nav-btn");

const pages = document.querySelectorAll(".page");

// Show the initially active page (dashboard) with the visible state
document.querySelectorAll(".page.active-page").forEach(p => {
    p.classList.add("page-visible");
});

function switchToPage(pageId) {

    const current = document.querySelector(".page.active-page");
    const next = document.getElementById(pageId);

    if (!next || current === next) return;

    if (current) {
        current.classList.remove("page-visible");

        setTimeout(() => {
            current.classList.remove("active-page");
            next.classList.add("active-page");

            // Wait a frame so the browser registers "display:block"
            // before animating in, otherwise the transition won't fire.
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    next.classList.add("page-visible");
                });
            });
        }, 250);
    } else {
        next.classList.add("active-page");
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                next.classList.add("page-visible");
            });
        });
    }
}

buttons.forEach(button => {

    button.addEventListener("click", () => {

        buttons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const pageId = button.dataset.page;

        switchToPage(pageId);

    });

});
// ----------------------
// DAILY GOALS
// ----------------------


const goalInput = document.getElementById("goalInput");

const addGoalButton = document.getElementById("addGoal");

const goalList = document.getElementById("goalList");


// Load saved goals

let goals = JSON.parse(localStorage.getItem("goals")) || [];


// Display existing goals

function displayGoals(){

    goalList.innerHTML = "";


    goals.forEach((goal,index)=>{


        const li = document.createElement("li");

        li.className = "goal-item";


        const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.checked = goal.completed;

const span = document.createElement("span");
span.textContent = goal.text;

if (goal.completed) {
    span.classList.add("completed");
}

const deleteBtn = document.createElement("button");
deleteBtn.className = "delete-btn";
deleteBtn.textContent = "🗑️";

li.appendChild(checkbox);
li.appendChild(span);
li.appendChild(deleteBtn);


        // Complete goal

        li.querySelector("input")
        .addEventListener("change",(e)=>{

            goals[index].completed =
            !goals[index].completed;

            if (goals[index].completed) {
                const rect = e.target.getBoundingClientRect();
                launchConfetti(rect.left, rect.top);
                logActivity(1);
            }

            saveGoals();

            displayGoals();
            loadDashboard();
updateDashboardStats();

        });



        // Delete goal

        li.querySelector(".delete-btn")
        .addEventListener("click",()=>{

            goals.splice(index,1);

            saveGoals();

            displayGoals();
            loadDashboard();
updateDashboardStats();

        });


        goalList.appendChild(li);


    });

}


// Add new goal

addGoalButton.addEventListener("click",()=>{


    const text = goalInput.value.trim();


    if(text === ""){

        return;

    }


    goals.push({

        text:text,

        completed:false

    });


    saveGoals();


    goalInput.value="";


    displayGoals();
    loadDashboard();
updateDashboardStats();


});



// Save goals

function saveGoals(){

    localStorage.setItem(
        "goals",
        JSON.stringify(goals)
    );

}


displayGoals();
loadDashboard();
updateDashboardStats();
// ----------------------
// POMODORO TIMER
// ----------------------


let timeLeft = 25 * 60;

let timerInterval = null;



const timerDisplay =
document.getElementById("timer");


const startButton =
document.getElementById("startTimer");


const pauseButton =
document.getElementById("pauseTimer");


const resetButton =
document.getElementById("resetTimer");





function updateTimer(){


    let minutes =
    Math.floor(timeLeft / 60);


    let seconds =
    timeLeft % 60;



    seconds =
    seconds < 10
    ? "0" + seconds
    : seconds;



    timerDisplay.innerHTML =
    `${minutes}:${seconds}`;
    const dashboardTimer =
document.getElementById("dashboardTimer");

if(dashboardTimer){

dashboardTimer.textContent =
`${minutes}:${seconds}`;

}


}

function startPomodoro() {

    if (timerInterval !== null) return;

    timerInterval = setInterval(() => {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            timerInterval = null;

            let sessions = parseInt(localStorage.getItem("pomodoroSessions")) || 0;

            sessions++;

            localStorage.setItem("pomodoroSessions", sessions);

            updateDashboardStats();
            logActivity(2); logPomodoroSession(25);

            launchConfetti(window.innerWidth / 2, window.innerHeight / 3);
            alert("Nice job bro");

        }

    }, 1000);

}

function pausePomodoro() {

    clearInterval(timerInterval);

    timerInterval = null;

}

function resetPomodoro() {

    clearInterval(timerInterval);

    timerInterval = null;

    timeLeft = 25 * 60;

    updateTimer();

}





startButton.addEventListener("click", startPomodoro);







pauseButton.addEventListener("click", pausePomodoro);







resetButton.addEventListener("click", resetPomodoro);



updateTimer();
// ----------------------
// ROAMING LADYBUGS
// ----------------------


const ladybugs = document.querySelectorAll(".ladybug");


ladybugs.forEach((bug)=>{


    // random starting positions

    bug.style.left =
    Math.random() * 90 + "%";


    bug.style.top =
    Math.random() * 70 + "%";



    function roam(){
    const pomodoroPage = document.getElementById("pomodoro-page");
    if (!pomodoroPage.classList.contains("active-page")) {
        setTimeout(roam, 2000); // just check again later, don't animate
        return;
    }

    const newX = Math.random() * 90;
    const newY = Math.random() * 40;

    bug.style.left = newX + "%";
    bug.style.top = newY + "%";

    bug.style.transform = Math.random() > 0.5 ? "scaleX(-1)" : "scaleX(1)";

    setTimeout(roam, Math.random()*4000 + 3000);
}



    roam();


});
// =====================================
// NOTES SYSTEM
// =====================================


// Elements

const newNoteBtn = document.getElementById("newNoteBtn");

const noteModal = document.getElementById("noteModal");

const closeNoteBtn = document.getElementById("closeNoteBtn");

const saveNoteBtn = document.getElementById("saveNoteBtn");

const noteTitle = document.getElementById("noteTitle");

const noteContent = document.getElementById("noteContent");

const notesContainer = document.getElementById("notesContainer");



// Load notes from storage

let notes = JSON.parse(localStorage.getItem("notes")) || [];





// Display notes

function displayNotes(){


    notesContainer.innerHTML = "";



    notes.forEach((note,index)=>{


        const noteCard = document.createElement("div");


        noteCard.className = "note-card";



        noteCard.innerHTML = `

            <h3>${note.title}</h3>


            <p>${note.content}</p>


            <button class="delete-note">
                🗑️ Delete
            </button>

        `;



        // Delete note button

        noteCard
        .querySelector(".delete-note")
        .addEventListener("click",()=>{


            notes.splice(index,1);


            saveNotes();


            displayNotes();


        });



        notesContainer.appendChild(noteCard);



    });



}






// Open note popup


newNoteBtn.addEventListener("click",()=>{


    noteModal.style.display="flex";


});







// Close popup


closeNoteBtn.addEventListener("click",()=>{


    noteModal.style.display="none";


    clearEditor();


});








// Save note


saveNoteBtn.addEventListener("click",()=>{


    const title =
    noteTitle.value.trim();



    const content =
    noteContent.value.trim();




    // Stop empty notes


    if(title === "" || content === ""){


        alert("Please write a title and some content");


        return;


    }





    const newNote = {


        title:title,


        content:content,


        date:new Date().toLocaleDateString()


    };





    notes.push(newNote);





    saveNotes();



    displayNotes();



    noteModal.style.display="none";



    clearEditor();



});








// Save to local storage


function saveNotes(){


    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );


}








// Clear popup inputs


function clearEditor(){


    noteTitle.value="";


    noteContent.value="";


}








// Close modal if clicking outside


noteModal.addEventListener("click",(event)=>{


    if(event.target === noteModal){


        noteModal.style.display="none";


        clearEditor();


    }


});








// Load existing notes

displayNotes();
// =====================================
// READING LIST SYSTEM
// OPEN LIBRARY API
// =====================================


// Elements

const bookSearch = document.getElementById("bookSearch");

const searchBooksBtn = document.getElementById("searchBooksBtn");

const bookResults = document.getElementById("bookResults");

const myLibrary = document.getElementById("myLibrary");




// Load saved books

let libraryBooks = JSON.parse(
    localStorage.getItem("libraryBooks")
) || [];




// Search button

searchBooksBtn.addEventListener("click", ()=>{


    const query = bookSearch.value.trim();


    if(query === ""){

        return;

    }


    searchBooks(query);


});




// Press Enter to search

bookSearch.addEventListener("keypress",(event)=>{


    if(event.key === "Enter"){


        const query = bookSearch.value.trim();


        if(query !== ""){

            searchBooks(query);

        }


    }


});






// =====================================
// SEARCH OPEN LIBRARY
// =====================================


async function searchBooks(query){


    bookResults.innerHTML = `

    <p>
    Searching library... 📚✨
    </p>

    `;



    try{


        const response = await fetch(

        `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`

        );



        const data = await response.json();



        console.log(data);



        displaySearchResults(data.docs.slice(0,10));



    }



    catch(error){


        console.log(error);



        bookResults.innerHTML = `

        <p>
        The library is unavailable right now
        </p>

        `;


    }


}









// =====================================
// DISPLAY SEARCH RESULTS
// =====================================


function displaySearchResults(books){



    bookResults.innerHTML = "";




    if(books.length === 0){


        bookResults.innerHTML = `

        <p>
        No books found 📖
        </p>

        `;


        return;


    }






    books.forEach(book=>{



        const cover = book.cover_i

        ?

        `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`

        :

        "";





        const author = book.author_name

        ?

        book.author_name.join(", ")

        :

        "Unknown author";





        const card = document.createElement("div");



        card.className="book-card";



        card.innerHTML = `


        ${
            cover 
            ?
            `<img src="${cover}">`
            :
            ""
        }



        <h3>
        ${book.title}
        </h3>



        <p>
        ${author}
        </p>




        <button class="add-book-btn">

        + Add to Library

        </button>


        `;







        card.querySelector(".add-book-btn")
        .addEventListener("click",()=>{


            addBook({

                title:book.title,


                author:author,


                cover:cover,


                status:"Want to Read"


            });


        });






        bookResults.appendChild(card);



    });



}








// =====================================
// ADD BOOK
// =====================================


function addBook(book){



    const exists = libraryBooks.some(item =>

        item.title === book.title

    );



    if(exists){


        alert("This book is already in your library");


        return;


    }




    libraryBooks.push(book);



    saveLibrary();


    displayLibrary();
    bookResults.innerHTML = "";



}








// =====================================
// DISPLAY PERSONAL LIBRARY
// =====================================


function displayLibrary(){



    myLibrary.innerHTML="";




    if(libraryBooks.length === 0){


        myLibrary.innerHTML = `

        <div class="empty-library">

        Your library is empty

        </div>

        `;


        return;


    }





    libraryBooks.forEach((book,index)=>{



        const card = document.createElement("div");



        card.className =
        "book-card library-book";




        card.innerHTML = `



        ${
            book.cover

            ?

            `<img src="${book.cover}">`

            :

            ""

        }




        <h3>
        ${book.title}
        </h3>



        <p>
        ${book.author}
        </p>



        <span class="book-status">

        ${book.status}

        </span>




        <button class="delete-book-btn">

        🗑 Remove

        </button>


        `;





        card.querySelector(".delete-book-btn")
        .addEventListener("click",()=>{


            libraryBooks.splice(index,1);


            saveLibrary();


            displayLibrary();


        });





        myLibrary.appendChild(card);



    });



}








// =====================================
// SAVE
// =====================================


function saveLibrary(){


    localStorage.setItem(

        "libraryBooks",

        JSON.stringify(libraryBooks)

    );


}






// Load saved library

displayLibrary();
// ==========================
// SIDEBAR COLLAPSE SYSTEM
// ==========================


const sidebar = document.querySelector(".sidebar");

const collapseBtn = document.getElementById("collapseBtn");



collapseBtn.addEventListener("click",()=>{


    sidebar.classList.toggle("collapsed");


});
// =====================================
// DASHBOARD LIVE DATA
// =====================================


function loadDashboard(){



    // -----------------
    // GOALS
    // -----------------


    const dashboardGoals =
document.getElementById("dashboardGoals");

if (!dashboardGoals) return;


    let goals =
    JSON.parse(localStorage.getItem("goals"))
    || [];



    dashboardGoals.innerHTML="";



    if(goals.length===0){


        dashboardGoals.innerHTML =
        "<p>No goals yet </p>";


    }

    else{


        goals.slice(0,4).forEach((goal,index)=>{


    const item =
    document.createElement("div");


    item.className = "dashboard-goal-item";


    item.innerHTML = `

    <input 
    type="checkbox"
    ${goal.completed ? "checked" : ""}
    >

    <span class="${goal.completed ? "completed" : ""}">
        ${goal.text}
    </span>

    `;



    const checkbox =
    item.querySelector("input");



    checkbox.addEventListener("change",()=>{


        // Update the real goal

        goals[index].completed =
        checkbox.checked;



        // Save changes

        localStorage.setItem(
            "goals",
            JSON.stringify(goals)
        );



        // Refresh dashboard

        loadDashboard();


    });



    dashboardGoals.appendChild(item);


});


    }





    // -----------------
    // BOOKS
    // -----------------


    const dashboardBooks =
document.getElementById("dashboardBooks");

if (!dashboardBooks) return;



    let books =
    JSON.parse(localStorage.getItem("libraryBooks"))
    || [];



    dashboardBooks.innerHTML="";



    if(books.length===0){


        dashboardBooks.innerHTML =
        "<p>No books yet </p>";


    }

    else{


        books.slice(0,3).forEach(book=>{


            const item =
            document.createElement("p");


            item.innerHTML = `

            📖 ${book.title}

            `;


            dashboardBooks.appendChild(item);


        });


    }





    // -----------------
    // NOTES
    // -----------------


    const dashboardNotes =
document.getElementById("dashboardNotes");

if (!dashboardNotes) return;



    let notes =
    JSON.parse(localStorage.getItem("notes"))
    || [];



    dashboardNotes.innerHTML="";



    if(notes.length===0){


        dashboardNotes.innerHTML =
        "<p>No notes yet 📝</p>";


    }


    else{


        notes.slice(0,3).forEach(note=>{


            const item =
            document.createElement("p");


            item.innerHTML =
            `📝 ${note.title}`;


            dashboardNotes.appendChild(item);


        });


    }



}




loadDashboard();
// =====================================
// PREMIUM DASHBOARD
// =====================================

const greetings = [

"Good Morning bro",

"Good Afternoon dawg",

"Good Evening man",

"Already past midnight. You good?"

];

const quotes = [

"Small progress is still progress",

"Discipline is self-love in disguise.",

"Your future self will thank you.",

"Every page studied matters.",

"Consistency beats intensity.",

"One chapter at a time bro",

"Dream big. Study bigger.",

"Focus now or else you're cooked"

];

function updateGreeting() {
    const hour = new Date().getHours();
    let greeting = "";
    if (hour >= 5 && hour < 12) {
        greeting = "Good Morning bro";
    } else if (hour >= 12 && hour < 17) {
        greeting = "Good Afternoon dawg";
    } else if (hour >= 17 && hour < 24) {
        greeting = "Good Evening man";
    } else {
        greeting = "Already past midnight. You good?";
    }
    document.getElementById("greeting").textContent = greeting;
}

function updateClock(){

    const now = new Date();

    const time = now.toLocaleTimeString([],{

        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit"

    });

    const date = now.toLocaleDateString([],{

        weekday:"long",
        month:"long",
        day:"numeric"

    });

    document.getElementById("clockTime").textContent = time;

    document.getElementById("clockDate").textContent = date;

}

function updateQuote(){
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").textContent = quotes[randomIndex];
}

function updateDashboardStats(){

const goals=

JSON.parse(localStorage.getItem("goals"))||[];

const notes=

JSON.parse(localStorage.getItem("notes"))||[];

const books=

JSON.parse(localStorage.getItem("libraryBooks"))||[];

const sessions=

parseInt(localStorage.getItem("pomodoroSessions"))||0;

const completed=

goals.filter(g=>g.completed).length;

const percent=

goals.length===0

?0

:Math.round(completed/goals.length*100);

animateNumber(

document.getElementById("goalPercent"),

percent,

"%"

);

animateNumber(

document.getElementById("notesCount"),

notes.length

);

animateNumber(

document.getElementById("booksCount"),

books.length

);

animateNumber(

document.getElementById("pomodoroCount"),

sessions

);

}

function animateNumber(element,target,suffix=""){

let current=0;

const step=Math.max(1,Math.ceil(target/30));

const interval=setInterval(()=>{

current+=step;

if(current>=target){

current=target;

clearInterval(interval);

}

element.textContent=current+suffix;

},15);

}

updateGreeting();

updateClock();

updateQuote();

updateDashboardStats();

setInterval(() => {
    updateClock();
    updateGreeting();
}, 1000);
function refreshEverything(){

    displayGoals();

    displayNotes();

    displayLibrary();

    loadDashboard();

    updateDashboardStats();

}
const dashboardStart = document.getElementById("dashboardStart");
const dashboardPause = document.getElementById("dashboardPause");
const dashboardReset = document.getElementById("dashboardReset");

document.getElementById("dashboardStart").addEventListener("click", startPomodoro);

document.getElementById("dashboardPause").addEventListener("click", pausePomodoro);

document.getElementById("dashboardReset").addEventListener("click", resetPomodoro);
function logActivity(amount = 1){
    const log = JSON.parse(localStorage.getItem("activityLog")) || {};
    const today = new Date().toISOString().slice(0,10);
    log[today] = (log[today] || 0) + amount;
    localStorage.setItem("activityLog", JSON.stringify(log));
    renderStreak();
    renderHeatmap();
}

function computeStreak(log){
    let streak = 0;
    let d = new Date();
    while(true){
        const key = d.toISOString().slice(0,10);
        if(log[key] && log[key] > 0){
            streak++;
            d.setDate(d.getDate() - 1);
        } else break;
    }
    return streak;
}

function renderStreak(){
    const log = JSON.parse(localStorage.getItem("activityLog")) || {};
    document.getElementById("streakCount").textContent = computeStreak(log);
}

function renderHeatmap(){
    const log = JSON.parse(localStorage.getItem("activityLog")) || {};
    const container = document.getElementById("heatmapGrid");
    container.innerHTML = "";
    const today = new Date();
    for(let i = 90; i >= 0; i--){
        const d = new Date();
        d.setDate(today.getDate() - i);
        const key = d.toISOString().slice(0,10);
        const count = log[key] || 0;
        const div = document.createElement("div");
        let level = 0;
        if(count > 0) level = 1;
        if(count >= 3) level = 2;
        if(count >= 6) level = 3;
        if(count >= 10) level = 4;
        div.className = `heatmap-cell level-${level}`;
        div.title = `${key}: ${count} activities`;
        container.appendChild(div);
    }
}

renderStreak();
renderHeatmap();
const themeToggle = document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

    themeToggle.textContent="☀️";

}

themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeToggle.textContent="☀";

    }else{

        localStorage.setItem("theme","light");

        themeToggle.textContent="☾";

    }

});
function logPomodoroSession(minutes = 25){
    const log = JSON.parse(localStorage.getItem("pomodoroLog")) || [];
    log.push({ date: new Date().toISOString().slice(0,10), minutes });
    localStorage.setItem("pomodoroLog", JSON.stringify(log));
    renderWeeklyChart();
}

function renderWeeklyChart(){
    const log = JSON.parse(localStorage.getItem("pomodoroLog")) || [];
    const today = new Date();
    const days = [];
    for(let i = 6; i >= 0; i--){
        const d = new Date();
        d.setDate(today.getDate() - i);
        const key = d.toISOString().slice(0,10);
        const label = d.toLocaleDateString([], { weekday: "short" });
        const minutes = log.filter(s => s.date === key).reduce((sum,s) => sum + s.minutes, 0);
        days.push({ label, minutes });
    }
    const max = Math.max(...days.map(d => d.minutes), 25);
    const container = document.getElementById("weeklyChart");
    container.innerHTML = "";
    days.forEach(day => {
        const wrap = document.createElement("div");
        wrap.className = "chart-bar-wrap";
        const bar = document.createElement("div");
        bar.className = "chart-bar";
        bar.style.height = Math.max(4, (day.minutes / max) * 100) + "%";
        bar.title = `${day.minutes} min`;
        const label = document.createElement("span");
        label.textContent = day.label;
        wrap.appendChild(bar);
        wrap.appendChild(label);
        container.appendChild(wrap);
    });
}

renderWeeklyChart();
// =====================================
// 🎉 PASTEL CONFETTI CELEBRATION
// =====================================
// Fires a burst of theme-colored confetti from a given point (or the
// center of the screen if no point is given). Pure canvas, no libraries.

const confettiColors = ["#F8AFCF", "#8b5cf6", "#FFD6E7", "#E9B7FF", "#A78BFA", "#FFE29A"];

function launchConfetti(originX, originY) {

    const canvas = document.createElement("canvas");
    canvas.className = "confetti-canvas";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const x = originX ?? window.innerWidth / 2;
    const y = originY ?? window.innerHeight / 3;

    const particles = Array.from({ length: 70 }, () => ({
        x,
        y,
        r: 4 + Math.random() * 5,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        vx: (Math.random() - 0.5) * 12,
        vy: -(Math.random() * 10 + 6),
        rotation: Math.random() * 360,
        spin: (Math.random() - 0.5) * 12,
        gravity: 0.35 + Math.random() * 0.15,
        life: 1
    }));

    function frame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let alive = false;

        particles.forEach(p => {
            p.vy += p.gravity;
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.spin;
            p.life -= 0.012;

            if (p.life > 0) {
                alive = true;
                ctx.save();
                ctx.globalAlpha = Math.max(p.life, 0);
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6);
                ctx.restore();
            }
        });

        if (alive) {
            requestAnimationFrame(frame);
        } else {
            canvas.remove();
        }
    }

    requestAnimationFrame(frame);
}