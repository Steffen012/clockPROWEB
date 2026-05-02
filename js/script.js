const   hourArrow    = document.querySelector('.h'),
        minuteArrow  = document.querySelector('.m'),
        secondArrrow = document.querySelector('.s'),
        hoursBox     = document.querySelector('.hours'),
        minutesBox   = document.querySelector('.minutes');
      
        
// new Date()  - встроенный объект в js который отдает информацию о дате и времени      
        
function startWatch() {
    let time = new Date()
    let hours = time.getHours()
    let minutes = time.getMinutes()
    let seconds = time.getSeconds()
    
    hourArrow.style.transform = `rotate(${hours * 30}deg)`
    minuteArrow.style.transform = `rotate(${minutes * 6}deg)`
    secondArrrow.style.transform = `rotate(${seconds * 6}deg)`
    
    hoursBox.innerHTML = hours < 10 ? '0' + hours : hours
    minutesBox.innerHTML = minutes < 10 ? '0' + minutes  : minutes
    
    
    setTimeout(() => {
        startWatch()
    }, 1000);
    
}
startWatch()




// Рекурсия - это продвинутая работа с функциями, рекурсия простыми словами это когда функция запускает саму себя

// let i = 1;

// function rek() {
//     if(i < 10) {
//         console.log(i);
//         i++
//         rek()
//     }
// }
// rek()


// setTimeout() - это встроенная асинхронная функция которая добавляет задержку для выполнения указаного кода

// setTimeout(() => {
//     console.log('hello');
// }, 1000);



const links = document.querySelectorAll('.tabsItem')
const tabs  = document.querySelectorAll('.tabsContentItem')


links.forEach((el,i) => {
    el.addEventListener('click', () => {
        removeActive()
        el.classList.add('active')
        tabs[i].classList.add('active')
    })
})

function removeActive() {
    links.forEach((el,i) => {
        el.classList.remove('active')
        tabs[i].classList.remove('active')
    })
}


const   secondsTimer = document.querySelector('.stopwatch__seconds'),
        minutesTimer = document.querySelector('.stopwatch__minutes'),
        hoursTimer   = document.querySelector('.stopwatch__hours'),
        btnTimer     = document.querySelector('.stopwatch__btn'),
        spanTimer    = document.querySelector('.tabsLink__span');
        
btnTimer.addEventListener('click', () => {
    if(btnTimer.innerHTML == 'start') {
        btnTimer.innerHTML = 'stop'
        spanTimer.classList.add('active')
        setTimeout(() => {
            startTimer(0) 
        }, 1000);
    }else if(btnTimer.innerHTML == 'stop') {
        btnTimer.innerHTML = 'clear'
        spanTimer.classList.remove('active')
        spanTimer.classList.add('active_clear')  
    }else {
        btnTimer.innerHTML = 'start'
        spanTimer.classList.remove('active_clear')
        hoursTimer.innerHTML = minutesTimer.innerHTML = secondsTimer.innerHTML = 0
    }
}) 


function startTimer(seconds) {
    if(btnTimer.innerHTML !== 'stop') {
        return
    }
    
    if(seconds == 59) {
        seconds = 0
        secondsTimer.innerHTML = seconds
        if(minutesTimer.innerHTML == 59) {
            minutesTimer.innerHTML = 0
            hoursTimer.innerHTML++
        }else {
            minutesTimer.innerHTML++
        }
    }else {
        seconds++
        secondsTimer.innerHTML = seconds
    }
    setTimeout(() => {
        startTimer(seconds)
    }, 1000);
}