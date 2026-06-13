let soniyaElement = document.getElementById('soniya');
let soniya = 0;
let soniyaW = setInterval(() => {
    soniya = soniya + 1;
    
    if (soniya == 60) {
        soniya = 0;
    }

    soniyaElement.textContent = soniya;
}, 1000);
let daqiqaElement = document.getElementById('daqiqa');
let daqiqa = 0;
let daqiqaW = setInterval(() => {
    daqiqa = daqiqa + 1;
    
    if (daqiqa == 60) {
        daqiqa = 0;
    }    
    daqiqaElement.textContent = daqiqa;
}, 60000);
let soatElement = document.getElementById('soat');
let soat = 0;
let soatW = setInterval(() => {
    soat = soat + 1;

    if (soat == 24) {
        soat = 0;
    }
    soatElement.textContent = soat;
}, 3600000);