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
const activetaskName = document.getElementById("task");
const saveActiveBtn = document.getElementById("save-activetask");
const editActiveBtn = document.getElementById("edit-activetask");
const deleteActiveBtn = document.getElementById("delete-activetask");
const completedTask = JSON.parse(localStorage.getItem('completedTask')) || [];

if (taskList) {
    taskList.classList.add("d-none");
}

const enableDarkmode = () => {
    document.body.classList.add('darkmode');
    if (darkmode) darkmode.checked = true;
    localStorage.setItem('darkmode' , 'active');
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode');
    if (darkmode) darkmode.checked = false;
    localStorage.setItem('darkmode' , null);
}

if (dark === "active") enableDarkmode()

if (darkmode) {
    darkmode.addEventListener("click" , () =>{
        dark = localStorage.getItem('darkmode')
        if(dark !== "active"){
            enableDarkmode()
        }
        else{
            disableDarkmode()
        }
    })
}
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
    if (display) display.innerHTML = h + ":" + m + ":" + s;
}
function start(){
    if (isRunning == false){
        if (modal) modal.showModal();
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
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const activetask = form.task.value.trim();
        if (activetask && activetaskName) {
            activetaskName.innerHTML = `${activetask}`;
        }
        form.reset();
        modal.close();
        runStopwatch();
    });
}

if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        form.reset();
        modal.close();
        runStopwatch();
    });
}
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

if(saveActiveBtn) saveActiveBtn.addEventListener("click" , () =>{
    const taskName = activetaskName.textContent.trim()
    const timeSpent = display.textContent.trim()

    if (!taskName || taskName == "No Active Task"){
        alert('Please set an active task first.');
        return;
    }

    completedTask.push({
    id: Date.now(),
    name: taskName,
    status: 'Done',
    duration: timeSpent,
    completedAt: new Date().toLocaleDateString()
    });

    localStorage.setItem('completedTask', JSON.stringify(completedTask));

    reset()
})

function addNewRow(item) {
    if (!taskList || !taskBoard) return;

    const newRow = taskList.cloneNode(true);
    newRow.classList.remove("d-none");
    newRow.querySelector("h4").textContent = `${item.name} — ${item.duration} (${item.status})`;

    taskBoard.appendChild(newRow);
}

if (taskBoard && taskList) {
    completedTask.forEach((item) => addNewRow(item));
}