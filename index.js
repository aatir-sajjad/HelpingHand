let dark = localStorage.getItem("darkmode")
const darkmode = document.getElementById('DarkModeToggle');
const display = document.getElementById("display");
let timer = null;
let isRunning = false;
let afterStop = false;
let [seconds, minutes, hours] = [0, 0, 0];
const modal = document.getElementById("popupModal");
const form = document.getElementById("popupForm");
const saveeBtn = document.getElementById("saveForm");
const closeBtn = document.getElementById("closeForm");
const tasks = document.getElementById("tasks");
const taskList = document.getElementById("taskList");
const taskBoard = document.getElementById("taskBoard");

if (taskList) {
    taskList.classList.add("d-none");
}

const enableDarkmode = () => {
    document.body.classList.add('darkmode');
    darkmode.checked = true;
    localStorage.setItem('darkmode' , 'active');
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode');
    darkmode.checked = false;
    localStorage.setItem('darkmode' , null);
}

if (dark === "active") enableDarkmode()

darkmode.addEventListener("click" , () =>{
    dark = localStorage.getItem('darkmode')
    if(dark !== "active"){
        enableDarkmode()
    }
    else{
        disableDarkmode()
    }
})
function stopwatch(){
    seconds++;
    if (seconds >= 60){
        seconds = 0;
        minutes++;
        if (minutes >= 60){
            minutes = 0;
            hours++;
        }
    }
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    display.innerHTML = h + ":" + m + ":" + s
}
function start(){
    if (isRunning == false){
        modal.showModal();
    }
    if (afterStop == true){
        runStopwatch()
    }
}
function runStopwatch(){
    isRunning = true;
    if(timer !== null){
        clearInterval(timer);
    }
    timer = setInterval(stopwatch , 1000);
}
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const task = form.task.value.trim();
    if (task !== ""){
        addNewRow(task)
    }
    form.reset();
    modal.close();
    runStopwatch();
});

closeBtn.addEventListener("click", () => {
    form.reset();
    modal.close();
    runStopwatch();
});
function stop(){
    clearInterval(timer);
    afterStop = true;
}
function reset(){
    clearInterval(timer);
    [seconds, minutes, hours] = [0, 0, 0];
    display.innerHTML = "00:00:00";
    isRunning = false;
    afterStop = false;
}
function addNewRow(task){
    const newRow = taskList.cloneNode(true);
    newRow.removeAttribute("id")
    newRow.classList.remove("d-none")
    newRow.querySelector("#tasks").textContent = task;
    taskBoard.appendChild(newRow);
}