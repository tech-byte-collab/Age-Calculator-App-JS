const dateDisplay = document.getElementById("date");
const calculateBtn = document.getElementById("calculate");
const resultDisplay = document.getElementById("result");

calculateBtn.addEventListener("click" , ()=>{
    if (dateDisplay.value === ""){
        return alert ("Please enter a date of birth")
    };
    const dob = new Date (dateDisplay.value);
    const today = new Date ();

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate() ;

    if (dob > today){
        return alert ("Year can't be greater than today's year")
    }
    if (months < 0){
        years-- ;
        months += 12 ;
    }
    if (days < 0){
        months-- ;
        const prevMonthDays = new Date (today.getFullYear() , today.getMonth() , 0).getDate();
        days += prevMonthDays ;
    }

    resultDisplay.textContent = `${years} Years : ${months} Months : ${days} Days`

})