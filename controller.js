function start(req, res) {
    res.render("page"); //render initial page before numerical input
};

function renderTable(req,res) {
    const x = Number(req.body.number); //get input number
    if (!Number.isInteger(x) || x < 1) { //if numerical input is less than 1 or not a whole number
        return res.render("page", {
            error: "Please enter a whole number greater than 0." //display error message
        });
    }
    let table = createTable(x); //call function to generate table
    res.render("page", {
        table //render table on webpage
    });
}

function createTable(x) {
    let primes = getPrimes(x); //call function to generate list of prime numbers
    let table = [] //initialise multiplication table
    table.push(["", ...primes]) //add first row of prime numbers to table
    for(let y=0; y < x; y++){ //for every entry in the prime numbers list
        let row = [primes[y]] //initialise row with current prime number in first column
        for(let z=0; z < x; z++){ 
            row.push(primes[y] * primes[z]); //multipy each prime number on x axis with corresponding prime number on y axis
        }
        table.push(row); //add each row to the table
    }
    return table; //return completed table
};

function getPrimes(x){
    const primes = []; //initialize list of prime numbers
    let num = 2; //first prime number, starting point of numbers to be checked

    while(primes.length < x){ //while prime number list is incomplete
        let isPrime = true;

        for(let y=2; y < num; y++){ //for every number up to the number currently being checked
            if(num % y === 0){ //if number being checked divides by another number with no remainder then it is not prime
                isPrime = false;
                break; //break loop as number is not prime
            }
        }

        if(isPrime){ //if isPrime remains true, then add number to prime numbers list
            primes.push(num);
        }
        num++; //increment numbers up until full list of prime numbers is obtained
    }
    return primes; //return list of primes up to input number
}

module.exports = {
    start,
    renderTable,
    getPrimes,
    createTable
};