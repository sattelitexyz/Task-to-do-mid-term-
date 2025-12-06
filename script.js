
let addTaskFlag = false;
const additem = document.querySelector('.innerbox')

 const modelcont = document.querySelector('.modal-cont')
 const addpriority =  document.querySelectorAll('.priority-color')
 let modelprioritycolor = 'lightpink'
 const deleteBtn = document.querySelector('.morebox');

 

additem.addEventListener('click', function(){
   if(addTaskFlag==false){
     modelcont.style.display= 'flex';
     addTaskFlag = true;
    }else{
        modelcont.style.display = 'none'
        addTaskFlag = false;
    }
})
const text = document.querySelector('.textArea-cont')

 modelcont.addEventListener('keydown' , function(e){
    if(e.key=='Enter'){
      const textarea = text.value; 
      generatticket(textarea , modelprioritycolor)
    }
 })

 
document.body.addEventListener("click", function unlockAudio() {
    const ding = document.getElementById("dingsound");
    ding.play().then(() => {
        ding.pause();
        ding.currentTime = 0;
    }).catch(() => {});
    document.body.removeEventListener("click", unlockAudio);
});

  const tiick = document.querySelector('.ticketcontent')
 function generatticket(newtask , modelprioritycolor){
    
       const ticketcontents = document.createElement('div')
       ticketcontents.setAttribute('class', 'tickets')
       ticketcontents.innerHTML = `
            <div class="ticketcolor" style="background-color:${modelprioritycolor}"></div>
            <div class="ticketId">1234567890</div>
            <div class="ticketarea"> ${newtask}</div>
            <div class="ticketlock"><i class="fa-solid fa-power-off"></i></div>
    `
       tiick.appendChild(ticketcontents)
       document.getElementById("dingsound").play();


       modelcont.style.display = 'none'
       addTaskFlag = false;
 }
  
 addpriority.forEach(function(colorElem){
   colorElem.addEventListener('click', function(){
     addpriority.forEach(function(prioritycolor){
      prioritycolor.classList.remove('active')
     })
     colorElem.classList.add('active')
     modelprioritycolor = colorElem.classList[0]
     console.log(modelprioritycolor)
   })
 })
 
tiick.addEventListener('click', function (e) {

    const ticket = e.target.closest('.tickets');
    if (!ticket) return;

   
    document.querySelectorAll('.tickets').forEach(function(t){
        t.classList.remove('selected-ticket');
    });

 
    ticket.classList.add('selected-ticket');

    console.log("Selected:", ticket);
});
 
deleteBtn.addEventListener('click', function () {
    const selected = document.querySelector('.selected-ticket');

    if (selected) {
        selected.remove();
    } else {
        alert("Please select a ticket first!");
    }
});

 