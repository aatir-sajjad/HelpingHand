let dark = localStorage.getItem("darkmode")
const darkmode = document.getElementById('DarkModeToggle');
const display = document.getElementById("display");
let timer = null;
let isRunning = false;
let afterStop = false;
let [seconds, minutes, hours] = [0, 0, 0];
const modal = document.getElementById("popupModal");
const ConfirmModal = document.getElementById("confirmModal");
const ConfirmSaveModal = document.getElementById("confirmSaveModal");
const EditModal = document.getElementById("EditModal");
const form = document.getElementById("popupForm");
const Editform = document.getElementById("EditForm");
const saveeBtn = document.getElementById("saveForm");
const YesDel = document.getElementById("YesDel");
const YesSave = document.getElementById("YesSave");
const closeBtn = document.getElementById("closeForm");
const CancelDel = document.getElementById("CancelDel");
const CancelSave = document.getElementById("CancelSave");
const CancelEdit = document.getElementById("CancelEdit");
const tasks = document.getElementById("tasks");
const taskList = document.getElementById("taskList");
const taskBoard = document.getElementById("taskBoard");
const activetaskName = document.getElementById("task");
const EditedtaskName = document.getElementById("Editedtask");
const saveActiveBtn = document.getElementById("save-activetask");
const editActiveBtn = document.getElementById("edit-activetask");
const deleteActiveBtn = document.getElementById("delete-activetask");
const completedTask = JSON.parse(localStorage.getItem('completedTask')) || [];
const DeleteTask = document.getElementById("DeleteTask")
const DeleteConfirmModal = document.getElementById("DeleteConfirmModal");
const TaskListDel = document.getElementById("ListlDel");
let rowToDelete = null;
let taskToDelete = null;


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
    if(ConfirmSaveModal) ConfirmSaveModal.showModal();
    })

if(ConfirmSaveModal) ConfirmSaveModal.addEventListener("submit", (e) => {
    e.preventDefault();
    const taskName = activetaskName.textContent.trim()
    const timeSpent = display.textContent.trim()

    if (!taskName || taskName == "No Active Task"){
        alert('Please set an active task first.');
        return;
    }

    const latestTasks = JSON.parse(localStorage.getItem('completedTask')) || [];
    latestTasks.push({
    id: Date.now(),
    name: taskName,
    status: 'Done',
    duration: timeSpent,
    completedAt: new Date().toLocaleDateString()
    });
    localStorage.setItem('completedTask', JSON.stringify(latestTasks));
    activetaskName.textContent = "No Active Task";
    ConfirmSaveModal.close()
    reset()
})

if (CancelSave) {
    CancelSave.addEventListener("click", () => {
        if (ConfirmSaveModal) ConfirmSaveModal.close();
    });
}

function addNewRow(item) {
    if (!taskList || !taskBoard) return;
    document.getElementById("tasktrackerStart").classList.add("d-none")
    const newRow = taskList.cloneNode(true);
    newRow.classList.remove("d-none");
    newRow.querySelector("h4").textContent = `${item.name} — ${item.duration} (${item.status})`;

    const delBtn = newRow.querySelector(".save-task");
    if (delBtn) delBtn.addEventListener("click", () => {
        rowToDelete = newRow;
        taskToDelete = item;
        if (DeleteConfirmModal) DeleteConfirmModal.showModal();
        });
    taskBoard.appendChild(newRow);
}
if (DeleteConfirmModal) {
    DeleteConfirmModal.addEventListener("submit", (e) => {
        e.preventDefault();
        if (rowToDelete) rowToDelete.remove();
        if (taskToDelete) {
            for (let i = 0; i < completedTask.length; i++) {
                if (completedTask[i].id === taskToDelete.id) {
                    completedTask.splice(i, 1);
                    break;
                }
            }
            localStorage.setItem("completedTask", JSON.stringify(completedTask));
        }
        rowToDelete = null;
        taskToDelete = null;
        DeleteConfirmModal.close();
    });
}
if (TaskListDel) TaskListDel.addEventListener("click", () => {
    DeleteConfirmModal.close();
})

if (taskBoard && taskList) {
    [...completedTask].reverse().forEach((item) => addNewRow(item));
}

if (deleteActiveBtn) {
    deleteActiveBtn.addEventListener("click", () => {
        if (ConfirmModal) ConfirmModal.showModal();
    });
}

if (YesDel) {
    YesDel.addEventListener("click", () => {
        if (activetaskName) {
            activetaskName.textContent = "No Active Task";
        }
        reset();
        if (ConfirmModal) ConfirmModal.close();
    });
}

if (CancelDel) {
    CancelDel.addEventListener("click", () => {
        if (ConfirmModal) ConfirmModal.close();
    });
}



if (editActiveBtn) {
    editActiveBtn.addEventListener("click", () => {
        if (EditModal) EditModal.showModal();
    });
}

if (Editform) {
    Editform.addEventListener("submit", (e) => {
        e.preventDefault();
        const activetask = Editform.Editedtask.value.trim();
        if (activetask && activetaskName) {
            activetaskName.innerHTML = `${activetask}`;
        }
        EditModal.close();
    });
}

if (CancelEdit) {
    CancelEdit.addEventListener("click", () => {
        if (EditModal) EditModal.close();
    });
}