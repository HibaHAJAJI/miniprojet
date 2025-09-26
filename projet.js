const prompt = require('prompt-sync')();


let a= +prompt( "entrer un nombre ");
let b= +prompt( "entrer autre nombre ");
let res = 0;
function addition(a,b){
    let somme = a + b
    return somme;
}

function Soustraction(a,b){
    let sous = a-b
      return sous;
}

function Multiplication(){
   let multi =a*b;
      return multi;
}

function Division(){
if(b==0){
    console.log("division erreur ");
}
   let div =a/b;
      return div;
}
 
function Puissance(){
    let puiss=1;
    for(let i=0;i<=b;i++){
        puiss = a*b
    }
      return puiss;
}

function Racine  (a){
   let racine =Math.pow(a,1/2);
    return racine;
    }  
     
function Factorielle(a){
    let  fact=1;
    for(let i=2;i<=a;i++){
        fact *=i;
    }
      return fact;
}

let tab=[];
let operation=+prompt("Les operation de calcule est: \n choisi numbre de l'operation calculer  \n 1 -addition \n 2-Soustraction \n 3-Multiplication \n 4-Division \n 5-Puissance \n 6- racine \n 7-Factorielle \n entrer nomber operation: ");
    switch(true){
        case operation == 1:
            console.log("la somme est  :",addition(a,b));
            tab.push(addition(a,b));
        
            break;
            case operation == 2:
            console.log("la Soustraction est  :" ,Soustraction(a,b));
            tab.push(Soustraction(a,b));
              break;
            case operation == 3:
            console.log("la Multiplication est  :" ,Multiplication(a,b));
              tab.push(Multiplication(a,b));
              break;
            case operation == 4:
            console.log("la Division est  :" ,Division(a,b));
            tab.push(Division(a,b));
              break;
            case operation == 5:
            console.log("la Puissance est  :",Puissance(a,b));
            tab.push(Puissance(a,b));
              break;
            case operation == 6:
            console.log("la Racine est  :",Racine(a));
             tab.push(Racine(a,b));
              break;
            case operation ==7:
            console.log("la Factorielle est  :",Factorielle(a));
             tab.push(Racine(a,b));
              break;
              case operation==8:
              for(let j=0;j<=tab.length;j++){
                console.log(tab[j]);
              }
            default:
                console.log("erruer operation");

    }
console.log(tab);









