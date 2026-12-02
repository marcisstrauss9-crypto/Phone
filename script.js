const clockTop = document.getElementById("clock");
const clockWidget = document.getElementById("ClockWidget");
const battery = document.getElementById("battery");
const chargePhone = document.getElementById("chargePhone");

function formatTwoDigits(num){
    if(num < 10){
        return "0" + num;
    }
    return String(num);
}

function updateClock(){
    const now = new Date();
    const hours = formatTwoDigits(now.getHours());
    const minutes = formatTwoDigits(now.getMinutes());
    const timeText = hours + ":" + minutes;
    clockTop.textContent = timeText;
    clockWidget.textContent = timeText;
}
updateClock();
setInterval(updateClock, 1000);

//batrerija
let batteryLevel = 100;

function updateBattery(){
    battery.textContent = batteryLevel + "%";
    checkBatteryLevel();
}
function checkBatteryLevel() {
    battery.classList.remove("battery-high", "battery-medium", "battery-low");

    if (batteryLevel >= 50) {
        battery.classList.add("battery-high");
    } else if (batteryLevel >= 20) {
        battery.classList.add("battery-medium");
    } else {
        battery.classList.add("battery-low");
    }
}
function drainBattery(){
    if(batteryLevel > 0){
        batteryLevel-=1;
        updateBattery();
    }
}
updateBattery()
setInterval(drainBattery, 500)//30 000ms = 30s
//uzlasdes aplikacija
chargePhone.addEventListener("click", chargeBattery);
function chargeBattery() {
    batteryLevel += 10;
    if (batteryLevel > 100) {
        batteryLevel = 100;
    }
    updateBattery();
}

 