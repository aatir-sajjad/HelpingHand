let dark = localStorage.getItem("darkmode")
const darkmode = document.getElementById('DarkModeToggle');
const display = document.getElementById("display");
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;


const enableDarkmode = () => {
    document.body.classList.add('darkmode')
    darkmode.checked = true
    localStorage.setItem('darkmode' , 'active')
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    darkmode.checked = false
    localStorage.setItem('darkmode' , null)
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
function start(){

    if(!isRunning){
        startTime = Date.now() - elapsedTime;
        timer = setInterval(update , 10)
    }
    console.log(startTime)
}
function stop(){

}
function reset(){

}