let homePlate = document.getElementById("home-plate")
let guestPlate = document.getElementById("guest-plate")
let guestCount = 0
let homeCount = 0


function add1guest() {
    guestCount += 1
    guestPlate.textContent = guestCount
    
}
function add2guest(){
     guestCount += 2
    guestPlate.textContent = guestCount
}
function add3guest(){
     guestCount += 3
    guestPlate.textContent = guestCount
}
function add1home(){
    homeCount += 1
    homePlate.textContent = homeCount
}
function add2home(){
    homeCount += 2
    homePlate.textContent = homeCount
}
function add3home(){
    homeCount += 3
    homePlate.textContent = homeCount
}
