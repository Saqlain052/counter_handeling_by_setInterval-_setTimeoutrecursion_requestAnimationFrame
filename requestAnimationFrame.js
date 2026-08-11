
let count = 10;
let last_count_change_time = 0;

function countdown(current_time){
    if(current_time-last_count_change_time>=1000){
        document.write(`Tick: ${count} <br>`);
        count--;
        last_count_change_time = current_time;
    }

    if(count>=0){
        requestAnimationFrame(countdown);
    }

}

requestAnimationFrame(countdown);






