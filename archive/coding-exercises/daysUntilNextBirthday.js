// your code goes here
 function daysUntilNextBirthday(birthday){
     const [year, month, day] = birthday.split("-").map((elem) => Number(elem));
     const birthdayDate = new Date(year, (month - 1), day); 
     
     const now = new Date(); 
     
     while(birthdayDate.getTime() - now.getTime() < 0){
         birthdayDate.setFullYear( birthdayDate.getFullYear() + 1);
     } 
     
     const millisecondsUntilNextBirthday = birthdayDate.getTime() - now.getTime(); 
     
     
     return Math.floor(millisecondsUntilNextBirthday / 1000 / 60 /60 / 24); 
     
 }
 
 console.log(daysUntilNextBirthday("2012-6-14"));