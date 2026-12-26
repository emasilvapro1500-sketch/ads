const myObserver = new IntersectionObserver((e) => {
    e.forEach((element) => {
        if(element.isIntersecting) {
            element.target.classList.add("animOn")
        } else {
            element.target.classList.remove("animOn")
        }
    })
})

const elements = document.querySelectorAll(".anim")
elements.forEach((el) => {
    myObserver.observe(el)
})

const myObserver2 = new IntersectionObserver((e) => {
    e.forEach((element) => {
        if(element.isIntersecting) {
            element.target.classList.add("animOn2")
        } else {
            element.target.classList.remove("animOn2")
        }
    })
})

const elements2 = document.querySelectorAll(".anim2")
elements2.forEach((el) => {
    myObserver2.observe(el)
})

const faces = document.querySelectorAll(".face")
const selected = document.querySelector(".selected")
let i = 1
let c = 1
faces.forEach((face) => {
    face.innerHTML = `
    <img class="imgSlide" src="IMG/CARROSSEL/${c}.jpg" alt="Imagem">
    `
    c++
    if(face.querySelector("img").width > face.querySelector("img").height) {
        face.querySelector("img").classList.add("imgSlide2")
    }
    face.addEventListener("click", () => {
        i++
        if(i % 2 == 0) {
            document.querySelectorAll(".face").forEach((f) => {
                f.classList.remove("faceOn")
            })
            face.classList.add("faceOn")
            selected.innerHTML = face.innerHTML
            selected.classList.add("selectedOn")
        } else {
            document.querySelectorAll(".face").forEach((f) => {
                f.classList.remove("faceOn")
            })
            face.classList.remove("faceOn")
            selected.classList.remove("selectedOn")
        }
    })
})

selected.addEventListener("click", () => {
    i++
    document.querySelectorAll(".face").forEach((f) => {
        f.classList.remove("faceOn")
    })
    selected.classList.remove("selectedOn")
})