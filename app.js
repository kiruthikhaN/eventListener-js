let btn = document.getElementById('btn');

/* /* test=(event)=>{
    console.log(event)
} 
btn.addEventListener('click', test) */

/* let btns= document.querySelectorAll('button');
btns.forEach((btn)=>{
    btn.addEventListener('click', (e)=>{
        let btn = e.target;
        console.log(btn.innerText +'clicked')
        btn.innerText='clicked'
        btn.setAttributes('disabled','true')  
    })
}) */

// mouseover n mouseout

let alertbox = document.querySelector('.alert');
let demoBox = document.querySelector('.demoBox');
demoBox.addEventListener('mouseover', ()=>{
   alertbox.innerText='cursor in demo box';
})

demoBox.addEventListener('mouseout',()=>{
alertbox.innerText = 'cursor is outside demo box';
})

// onchange

let inputs = document.querySelectorAll('input');
inputs.forEach((input)=>{
    input.addEventListener('change', ()=>{
        console.log(input.value)
    })
})

//keyup n keydown

let input = document.querySelector('input');
input.addEventListener('keyup', ()=>{
    console.log(input.value)
})

//load 

let loader = document.querySelector('#loader');
loader.classList.remove('hidden')
loader.classList.add('page-loader')
window.addEventListener('load', ()=>{
    loader.classList.remove('page-loader')
    loader.classList.add('hidden')
})

//scroll

let btn = document.querySelector('.help')

window.addEventListener('scroll', ()=>{
    if(window.scrollY > 500){
        btn.classList.add('show')
        console.log('dsmkdmks')
    }
    else{
        btn.classList.remove('show')
    }
})


let btn = document.querySelector('.help')
window.addEventListener('scroll', ()=>{
    console.log(window.scrollY)
})