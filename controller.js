exports.start = function(req, res) {
    res.render("page");
};

exports.createTable = function(req, res) {
    const x = parseInt(req.body.number); //get input number
    let primes = getPrimes(x); //call function to generate list of prime numbers
    let result = "" //initialise string to be displayed on page
    for(let y=0; y < x; y++){ //for every entry in the prime numbers list
        result = result + String(primes[y]) + ", " //TEMPORARY - add number to string
    }
    //TO DO - generate multiplication table of numbers on prime list
    res.render("page", {
        result //render result on webpage
    });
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