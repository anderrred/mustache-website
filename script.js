let indexImg = document.querySelectorAll('.img');
let mainHeader = document.querySelector('h1');
let headers = document.querySelectorAll('h5');


indexImg.forEach(function(el){
    el.addEventListener('mouseenter',function(){
    this.style.boxShadow = '0px 0px 15px 3px gray'
    this.style.transition = '500ms'
    this.style.transform = 'scale(1.1)'
    this.style.cursor = 'pointer'
    })
    el.addEventListener('mouseleave',function(){
        this.style.boxShadow = 'none'
        this.style.transition = '400ms'
        this.style.transform = 'scale(1)' 
    })
})

mainHeader.addEventListener('mouseenter',function(){
    this.style.backgroundColor = 'rgb(44, 43, 43)'
    this.style.color = 'white'
    this.style.transition = '400ms'
    this.style.cursor = 'pointer'
})
mainHeader.addEventListener('mouseleave',function(){
    this.style.backgroundColor = 'white'
    this.style.color = 'black'
    this.style.transition = '400ms'
})

headers.forEach(function(el){
    el.addEventListener('mouseenter',function(){
        this.style.backgroundColor = 'white'
        this.style.color = 'black'
        this.style.transition = '300ms'
        this.style.cursor = 'pointer'
    })
    el.addEventListener('mouseleave',function(){
        this.style.backgroundColor = 'rgb(44, 43, 43)'
        this.style.color = 'white'
        this.style.transition = '400ms'
    })
})