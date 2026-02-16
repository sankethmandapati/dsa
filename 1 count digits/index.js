function digitCounter(num) {
    num = Math.abs(num);
    if(num === 0) {
        return 1;
    }
    let count = 0;
    while(num > 0) {
        num = Math.floor(num/10);
        count++;
    }
    return count;
}

const num = -100;
console.log(digitCounter(num));