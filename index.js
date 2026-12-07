let dark = localStorage.getItem("darkmode")
const darkmode = document.getElementById('DarkModeToggle');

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