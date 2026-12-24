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
