let galleryImg = [];
let miniImages = document.querySelectorAll('.mini img');
for(let i=0; i<miniImages.length; i++){
    galleryImg[i] = miniImages[i].getAttribute('src');
}
miniImages.forEach(function(el){
    el.addEventListener('mouseenter',function(){
        this.style.transform = 'scale(1.1)'
        this.style.transition = '400ms'
        this.style.boxShadow = '0px 0px 10px gray'
        this.style.cursor = 'pointer'
    })
    el.addEventListener('mouseleave',function(){
        this.style.transform = 'scale(1)'
        this.style.transition = '400ms'
        this.style.boxShadow = 'none'
    })
})

let editImg = document.querySelector('#editImg');
let i=0;
function nextImg(){
    i++;
    if(i==miniImages.length){
        i=0;
    }
    editImg.src = galleryImg[i];
}
function set(){
    setInterval('nextImg()',4000);
}

setTimeout('set()',7000);

let arrowRight = document.querySelector('#right');
arrowRight.addEventListener('click',nextImg);

let arrowLeft = document.querySelector('#left');
arrowLeft.addEventListener('click',function(){
    i--;
    if(i<0){
        i=miniImages.length-1;
    }
    editImg.src = galleryImg[i]; 
})

for(let j=0; j<miniImages.length; j++){
    miniImages[j].addEventListener('click',function(){
        editImg.src = galleryImg[j];
        i=j;
    })
}