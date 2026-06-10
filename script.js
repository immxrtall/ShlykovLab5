const date = document.getElementById('date');
const zodiac = document.getElementById('txtstr');
const sbm = document.getElementById('sbm');


function calculateZodiac(date)
{
    const month = date.getMonth() + 1;
    const day = date.getDate();

    const dateNumber = month * 100 + day;
    
    if (dateNumber >= 322 && dateNumber <= 420) return 'Овен';
    if (dateNumber >= 421 && dateNumber <= 521) return 'Телец';
    if (dateNumber >= 522 && dateNumber <= 621) return 'Близнецы';
    if (dateNumber >= 622 && dateNumber <= 723) return 'Рак';
    if (dateNumber >= 724 && dateNumber <= 823) return 'Лев';
    if (dateNumber >= 823 && dateNumber <= 922) return 'Дева';
    if (dateNumber >= 923 && dateNumber <= 1023) return 'Весы';
    if (dateNumber >= 1024 && dateNumber <= 1122) return 'Скорпион';
    if (dateNumber >= 1122 && dateNumber <= 1221) return 'Стрелец';
    if (dateNumber >= 1222 || dateNumber <= 119) return 'Козерог';
    if (dateNumber >= 120 && dateNumber <= 218) return 'Водолей';
    return 'Рыбы'; 
}

sbm.addEventListener('click' , function(event)
{
    event.preventDefault();
   const birthDate = new Date(date.value);
    let ddate = calculateZodiac(birthDate);
    zodiac.value = ddate;
})