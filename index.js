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
    localStorage.setItem("SavedTime", hours * 3600 + minutes * 60 + seconds)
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
    localStorage.setItem("SavedRunning", "true");
    localStorage.setItem("SavedStart", Date.now());
}
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const activetask = form.task.value.trim();
        if (activetask && activetaskName) {
            activetaskName.innerHTML = `${activetask}`;
        }
        localStorage.setItem("SavedTask", activetask);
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
    localStorage.setItem("SavedTime", hours * 3600 + minutes * 60 + seconds);
    localStorage.setItem("SavedRunning", "false");
}
function reset(){
    clearInterval(timer);
    [seconds, minutes, hours] = [0, 0, 0];
    display.innerHTML = "00:00:00";
    isRunning = false;
    afterStop = false;
    localStorage.removeItem("SavedTime");
    localStorage.removeItem("SavedRunning");
    localStorage.removeItem("SavedStart");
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
    localStorage.removeItem("SavedTask");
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
        localStorage.removeItem("SavedTask");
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
        localStorage.setItem("SavedTask", activetask);
        EditModal.close();
    });
}

if (CancelEdit) {
    CancelEdit.addEventListener("click", () => {
        if (EditModal) EditModal.close();
    });
}
let SavedTask = localStorage.getItem("SavedTask");
if (SavedTask && activetaskName){
    activetaskName.textContent = SavedTask;
}
let SavedTime = Number(localStorage.getItem("SavedTime")) || 0;
let SavedRunning = localStorage.getItem("SavedRunning") === "true";
let SavedStart = Number(localStorage.getItem("SavedStart")) || 0;

if (SavedRunning && SavedStart > 0) {
    SavedTime += Math.floor((Date.now() - SavedStart) / 1000);
}

if (SavedTime > 0 || SavedRunning) {
    hours = Math.floor(SavedTime / 3600);
    minutes = Math.floor((SavedTime % 3600) / 60);
    seconds = SavedTime % 60

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    if (display) display.innerHTML = h + ":" + m + ":" + s;
    
    if (SavedRunning){
        runStopwatch()
    }else{
        afterStop = true;
    }}

const NoteModal = document.getElementById("NoteModal");
const noteTitle = document.getElementById("noteTitle");
const noteBody = document.getElementById("noteBody");
const EmptyNoteMsg = document.getElementById("EmptyNote");
let notes = JSON.parse(localStorage.getItem("quickNotes")) || [];
let editingNoteId = null;

function updateEmptyState() {
  if (!EmptyNoteMsg) return;
  if (notes.length > 0) {
    EmptyNoteMsg.classList.add("d-none");
  } else {
    EmptyNoteMsg.classList.remove("d-none");
  }
}

function NoteModalOpen() {
  editingNoteId = null;
  if (noteTitle) noteTitle.value = "";
  if (noteBody) noteBody.value = "";
  if (NoteModal) NoteModal.showModal();
}

function editNote(id) {
  const target = notes.find((note) => note.id === id);
  if (!target || !NoteModal || !noteTitle || !noteBody) return;

  editingNoteId = id;
  noteTitle.value = target.title;
  noteBody.value = target.content;
  NoteModal.showModal();
}

function SaveNoteModal() {
  if (!NoteModal || !noteTitle || !noteBody) return;

  const titleText = noteTitle.value.trim();
  const bodyText = noteBody.value.trim();

  if (titleText.length > 0 && bodyText.length > 0) {
    if (editingNoteId) {
      notes = notes.map((note) =>
        note.id === editingNoteId
          ? { ...note, title: titleText, content: bodyText }
          : note
      );
      editingNoteId = null;
    } else {
      notes.unshift({
        id: generateId(),
        title: titleText,
        content: bodyText
      });
    }

    storingNote();
    renderNotes();
    updateEmptyState();
    noteTitle.value = "";
    noteBody.value = "";
    NoteModal.close();
  }
}

function deleteNote(id) {
  notes = notes.filter((note) => note.id !== id);
  if (editingNoteId === id) editingNoteId = null;
  storingNote();
  renderNotes();
  updateEmptyState();
}

function generateId() {
  return Date.now().toString();
}

function storingNote() {
  localStorage.setItem("quickNotes", JSON.stringify(notes));
}

function CloseNoteModal() {
  editingNoteId = null;
  if (noteTitle) noteTitle.value = "";
  if (noteBody) noteBody.value = "";
  if (NoteModal) NoteModal.close();
}

function renderNotes() {
  const notesContainer = document.getElementById("notesContainer");
  if (!notesContainer) return;

  notesContainer.innerHTML = notes
    .map(
      (note) => `
      <div class="note-card">
        <div class="note-header">
          <h3 class="note-title">${note.title}</h3>
          <div class="note-actions">
            <button type="button" class="note-icon-btn" onclick="editNote('${note.id}')" aria-label="Edit note">
              <img src="Icons/edit.png" alt="Edit note">
            </button>
            <button type="button" class="note-icon-btn" onclick="deleteNote('${note.id}')" aria-label="Delete note">
              <img src="Icons/delete.png" alt="Delete note">
            </button>
          </div>
        </div>
        <p class="note-content">${note.content}</p>
      </div>
    `
    )
    .join("");
}

renderNotes();
updateEmptyState();



const linkModal = document.getElementById("linkModal");
const linkTitle = document.getElementById("linkTitle");
const linkBody = document.getElementById("linkBody");
const EmptylinkMsg = document.getElementById("Emptylink");
let links = JSON.parse(localStorage.getItem("Resources")) || [];
let editinglinkId = null;

function updateEmptylinkState() {
  if (!EmptylinkMsg) return;
  if (links.length > 0) {
    EmptylinkMsg.classList.add("d-none");
  } else {
    EmptylinkMsg.classList.remove("d-none");
  }
}

function linkModalOpen() {
  editinglinkId = null;
  if (linkTitle) linkTitle.value = "";
  if (linkBody) linkBody.value = "";
  if (linkModal) linkModal.showModal();
}

function editlink(id) {
  const target = links.find((link) => link.id === id);
  if (!target || !linkModal || !linkTitle || !linkBody) return;

  editinglinkId = id;
  linkTitle.value = target.title;
  linkBody.value = target.content;
  linkModal.showModal();
}

function SavelinkModal() {
  if (!linkModal || !linkTitle || !linkBody) return;

  const titlelinkText = linkTitle.value.trim();
  const bodylinkText = linkBody.value.trim();

  if (titlelinkText.length > 0 && bodylinkText.length > 0) {
    if (editinglinkId) {
      links = links.map((link) =>
        link.id === editinglinkId
          ? { ...link, title: titlelinkText, content: bodylinkText }
          : link
      );
      editinglinkId = null;
    } else {
      links.unshift({
        id: generateId(),
        title: titlelinkText,
        content: bodylinkText
      });
    }

    storinglink();
    renderlinks();
    updateEmptylinkState();
    linkTitle.value = "";
    linkBody.value = "";
    linkModal.close();
  }
}

function deletelink(id) {
  links = links.filter((link) => link.id !== id);
  if (editinglinkId === id) editinglinkId = null;
  storinglink();
  renderlinks();
  updateEmptylinkState();
}

function storinglink() {
  localStorage.setItem("Resources", JSON.stringify(links));
}

function formatLinkHref(rawUrl) {
  const trimmed = rawUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)) {
    return "#";
  }
  return `https://${trimmed}`;
}

function renderlinks() {
  const linksContainer = document.getElementById("linksContainer");
  if (!linksContainer) return;

  linksContainer.innerHTML = links
    .map(
      (link) => `
      <div class="link-card">
        <div class="link-header">
          <h3 class="link-title">
            <a href="${formatLinkHref(link.content)}" target="_blank" rel="noopener noreferrer" class="link-title-anchor">
              ${link.title}
            </a>
          </h3>
          <div class="link-actions">
            <button type="button" class="link-icon-btn" onclick="editlink('${link.id}')" aria-label="Edit link">
              <img src="Icons/edit.png" alt="Edit link">
            </button>
            <button type="button" class="link-icon-btn" onclick="deletelink('${link.id}')" aria-label="Delete link">
              <img src="Icons/delete.png" alt="Delete link">
            </button>
          </div>
    `
    )
    .join("");
}

renderlinks();
updateEmptylinkState();