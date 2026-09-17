const fs = require('fs');
const FILE_PATH = './1-foundations/1.1-js-core/cities-parser/cities.csv';

function readCities(filePath) {
    const citiesRaw = fs.readFileSync(filePath, 'utf-8');
    const citiesObject = citiesRaw
        .split("\n")
        .filter(line => !line.startsWith("#") && line.trim() && line.length >= 4)
        .map((line) => {
            const array = line.split(',');
            return {x: array[0], y: array[1], name: array[2], population: Number(array[3])}
        })
        .sort((a, b) => b.population - a.population)
        .slice(0, 10)
        .reduce((result, currentValue, index) => {
            const obj = {[currentValue.name]: {population: currentValue.population, rating: index + 1}}
            return {...result, ...obj}
        }, {})

    return (text) => {
        let result;
        Object.keys(citiesObject).forEach((city) => {
            if (text.includes(city)) {
                result = text.replace(city, `${city} (${citiesObject[city].rating} місце в ТОП-10 найбільших міст України, населення ${citiesObject[city].population} чоловік)`)
            }
        })

        return result;
    }
}


const enrichText = readCities(FILE_PATH);

console.log(enrichText("Я хочу на екскурсію у Львів"));
