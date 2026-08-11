
let count =10;


function countdown(){
    console.log(count);
    count--;
    if(count>=0){
        setTimeout(countdown,1000);
    }

}
countdown();

