function getRandomValue(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function doSomeHeavyTask() {
    
    const ms = getRandomValue([100, 150, 200, 300, 600, 500, 1000, 1400, 2500]);
    const sholudThrowError = getRandomValue([1, 2, 3, 4, 5, 6, 7, 8]) === 8;
    if (sholudThrowError) {
        const randomError = getRandomValue([
            "DB payment failure",
            "DB Server is down",
            "Access denied",
            "Not Found Error",
        ]);
        throw new Error(randomError);
    }
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve(ms), ms)
    }); 

}

module.exports = { doSomeHeavyTask };


