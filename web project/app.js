import login from "./login.js"
import register from "./register.js"
const anchors=document.querySelectorAll('a')
const root=document.querySelector('#root')
const body=document.body

function createStar(nos){
    for(let i=0;i<nos;i++){
        const div=document.createElement("div")
        div.setAttribute("class","star")
        div.style.left=`${Math.ceil(Math.random()*window.innerWidth)}px`
        div.style.top=`${Math.ceil(Math.random()*window.innerHeight)}px`
        div.style.animationDelay=`${Math.ceil(Math.random()*1000)}ms`
        body.append(div)
    }
}
function createTypingEffect(){
    const div=document.createElement("div")
        div.setAttribute("class","fallingEffect")
        div.innerText="😂👌"
        div.style.left=`${Math.ceil(Math.random()*window.innerWidth)}px`
        div.style.top=`${Math.ceil(Math.random()*window.innerHeight)}px`
       
        body.append(div)
        setTimeout(()=>{
        div.remove()
        },2000)
    }
createStar(350)

let obj={
    "/login":login,
    "/register":register
}

anchors.forEach((a)=>{
    a.addEventListener('click',(e)=>{
        e.preventDefault()
        // console.log(e.target.pathname);
        history.pushState(null,"",`${e.target.pathname}`)
        // console.log(location.pathname);7
        let path=location.pathname
        // console.log(path);
        root.innerHTML=obj[path]()
         
        // history.pushState(null,"",path)   // it will render the specific url we are trying to open
    })
})

const inputs=document.querySelectorAll("input")
inputs.forEach(input=>{
    input.addEventListener("input",()=>{
        createTypingEffect()
    })
})

window.addEventListener('popstate',()=>{
    let path=location.pathname
    // console.log(path);

if (path=="/index.html"){
    root.innerHTML=""
}else{
    root.innerHTML=obj[path]()
}
    

})