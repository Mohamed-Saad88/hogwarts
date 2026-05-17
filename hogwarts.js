
const login = document.getElementById("login");
const house1 = document.getElementById("house1");
const house2 = document.getElementById("house2");
const house3 = document.getElementById("house3");
const house4 = document.getElementById("house4");
function closeLogin(){
login.style.display="none"  ;

}
function addLogin(){
login.style.display="block" ;
}
function showHouse1(){
house1.style.display="flex"  ;
house2.style.display="none"  ;
house3.style.display="none"  ;
house4.style.display="none"  ;
}
function showHouse2(){
house2.style.display="flex"  ;
house1.style.display="none"  ;
house3.style.display="none"  ;
house4.style.display="none"  ;
}
function showHouse3(){
house3.style.display="flex"  ;
house2.style.display="none"  ;
house1.style.display="none"  ;
house4.style.display="none"  ;
}
function showHouse4(){
house4.style.display="flex"  ;
house2.style.display="none"  ;
house3.style.display="none"  ;
house1.style.display="none"  ;
}

