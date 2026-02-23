const storyPages = [
    "Harry discovers that a magical object called the Philosopher’s Stone — which grants immortality — is hidden inside Hogwarts. He suspects someone is trying to steal it.",
    "Along with Ron and Hermione, he faces magical challenges to protect the Stone.",
    "In the end, Harry learns that Professor Quirrell is working for Voldemort.",
    "Harry prevents You-Know-Who from obtaining the Stone, and the school year ends with Gryffindor winning the House Cup."
]

let currentPage = 0, fontSize = 30

function nextPage() {
    if (currentPage < storyPages.length - 1) {
        currentPage++
        // call functions here
        showPage()
    }
}

function readStory() {
    let msg = document.getElementById("bookName").innerText + document.getElementById("authorNm").innerText
    let msg2 = storyPages[currentPage]
    const speech = new SpeechSynthesisUtterance(msg2)
    speechSynthesis.speak(speech)
}

function toggleDark() {
    document.body.classList.toggle("dark")
}

function incFont() {
    fontSize+=2
    document.getElementById("story").style.fontSize = fontSize + "px"
}

function dcFont() {
    fontSize-=2
    document.getElementById("story").style.fontSize = fontSize + "px"
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--
       // call functions here
       showPage() 
    }
}

function showPage() {
    console.log("current page", currentPage)
    document.getElementById("story").innerText = storyPages[currentPage]
}

// call functions here
showPage()