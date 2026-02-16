function reverseInteger(num) {
    const isNegative = num < 0;
    num = Math.abs(num)
    let rev = 0;
    while(num > 0) {
        const mod = num % 10;
        num = Math.floor(num / 10);
        rev = (rev * 10) + mod;
    }
    return isNegative ? -rev : rev;
}
console.log(reverseInteger(-123213));