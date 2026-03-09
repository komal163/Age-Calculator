function calculateAge(){
    let dobInput=document.getElementById("birthdate").value;i
    if(dobInput===""){
        document.getElementById("result").innerHTML="Please enter your birthdate.";
        return;
}
let dob=new Date(dobInput);
let today=new Date();
let years=today.getFullYear()-dob.getFullYear();
let months=today.getMonth()-dob.getMonth();
let days=today.getDate()-dob.getDate();
if(days<0)
{
months--;
let lastmonth=new Date(today.getFullYear(),today.getMonth(),0);
days+=lastmonth.getDate();

}
if(months<0)
{
years--;
months+=12;
}
if(years<0)
{
document.getElementById("result").innerHTML="Birthdate cannot be in the future.";
return;
}
document.getElementById("result").innerHTML=`Your age is ${years} years, ${months} months, and ${days} days.`;
}
