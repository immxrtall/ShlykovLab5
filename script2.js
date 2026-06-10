
class Client {
    constructor(surname, contract, termofcontract) {
        this.surname = surname;
        this.contract = contract;
        this.termofcontract = termofcontract;
    }
}


let clients = [];
const MAX_CLIENTS = 10;


const fnameInput = document.getElementById('fname');
const dateInput = document.getElementById('date');
const termInput = document.getElementById('term');
const finishdateInput = document.getElementById('finishdate');
const monthInput = document.getElementById('month');
const dweekInput = document.getElementById('dweek');
const yearInput = document.getElementById('year');
const fnamesInput = document.getElementById('fnames');
const counterSpan = document.getElementById('counter');

const registerBtn = document.getElementById('rg');
const calcBtn = document.getElementById('clc');
const findBtn = document.getElementById('btnempl');


function updateCounter() {
    counterSpan.textContent = `Зарегистрировано: ${clients.length}/${MAX_CLIENTS}`;
}


function calculateEndDate(client) {
    let startDate = new Date(client.contract);
    let yearsToAdd = parseInt(client.termofcontract);
    
    let endDate = new Date(startDate);
    endDate.setFullYear(endDate.getFullYear() + yearsToAdd);
    
 
    if (endDate.getMonth() !== startDate.getMonth()) {
        endDate.setDate(0);
    }
    
    const months = [
        'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
        'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
    ];
    
    const weekDays = [
        'воскресенье', 'понедельник', 'вторник', 'среда',
        'четверг', 'пятница', 'суббота'
    ];
    
    return {
        finishdate: endDate.toISOString().split('T')[0],
        finishmonth: months[endDate.getMonth()],
        finishdateofweek: weekDays[endDate.getDay()]
    };
}


registerBtn.onclick = function() {
    let surname = fnameInput.value;
    let contractDate = dateInput.value;
    let termYears = termInput.value;
    

    if (!surname) {
        alert('Введите фамилию!');
        return;
    }
    if (!contractDate) {
        alert('Введите дату заключения контракта!');
        return;
    }
    if (!termYears) {
        alert('Введите срок контракта!');
        return;
    }
    
    termYears = parseInt(termYears);
    if (isNaN(termYears) || termYears <= 0) {
        alert('Срок контракта должен быть положительным числом (в годах)!');
        return;
    }
    
    if (clients.length >= MAX_CLIENTS) {
        alert(`Нельзя зарегистрировать более ${MAX_CLIENTS} сотрудников!`);
        return;
    }
    
    
    if (clients.some(c => c.surname === surname)) {
        alert('Сотрудник с такой фамилией уже зарегистрирован!');
        return;
    }
    
   
    let newClient = new Client(surname, contractDate, termYears);
    clients.push(newClient);
    
   
    fnameInput.value = '';
    dateInput.value = '';
    termInput.value = '';
    

    finishdateInput.value = '';
    monthInput.value = '';
    dweekInput.value = '';
    
  
    updateCounter();
    
    alert(`Сотрудник "${surname}" зарегистрирован! Осталось мест: ${MAX_CLIENTS - clients.length}`);
};


calcBtn.onclick = function() {
    let contractDate = dateInput.value;
    let termYears = termInput.value;
    
    if (!contractDate) {
        alert('Введите дату контракта!');
        return;
    }
    if (!termYears) {
        alert('Введите срок контракта!');
        return;
    }
    
    termYears = parseInt(termYears);
    if (isNaN(termYears) || termYears <= 0) {
        alert('Срок контракта должен быть положительным числом (в годах)!');
        return;
    }
    
    let tempClient = new Client('', contractDate, termYears);
    let result = calculateEndDate(tempClient);
    
    finishdateInput.value = result.finishdate;
    monthInput.value = result.finishmonth;
    dweekInput.value = result.finishdateofweek;
};


findBtn.onclick = function() {
    let searchYear = yearInput.value;
    
    if (!searchYear) {
        alert('Введите год!');
        return;
    }
    
    if (clients.length === 0) {
        fnamesInput.value = 'Нет зарегистрированных сотрудников';
        return;
    }
    
    let foundEmployees = [];
    
    for (let i = 0; i < clients.length; i++) {
        let result = calculateEndDate(clients[i]);
        let endYear = result.finishdate.split('-')[0];
        if (endYear === searchYear) {
            foundEmployees.push(clients[i].surname);
        }
    }
    
    if (foundEmployees.length > 0) {
        fnamesInput.value = foundEmployees.join(', ');
    } else {
        fnamesInput.value = 'Нет сотрудников с истекающим контрактом в этом году';
    }
};


updateCounter();