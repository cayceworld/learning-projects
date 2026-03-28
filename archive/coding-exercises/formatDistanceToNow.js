// In the src folder create the script.js file. This file should export function formatDistanceToNow. Your solution cannot be verified if you use a different file.
//
//     When creating a function, you must use Function Declaration, or it will not be able to be verified. How to use Function Declaration: javascript.info: Function Declaration.
//     Requirements for the functions
//
// Function "formatDistanceToNow"
//
// Write a function formatDistanceToNow, that returns the time difference between a given date and the current date in words.
//
//     Please note that the function should be exported from the script.js file.
//
//     This function takes one parameter: date - a Date object for formatting
//
//     If the given date is within 0 to 30 seconds of the current time, the function should return the string 'less than a minute'.
//     If the given date is within 30 seconds to 1 min 30 seconds of the current time, the function should return the string '1 minute'.
//     If the given date is within 1 minute 30 seconds to 44 minutes 30 seconds of the current time, the function should return the string [2..44] minutes.
//     If the given date is within 44 minutes 30 seconds to 89 minutes 30 seconds of the current time, the function should return the string about 1 hour.
//     Otherwise, it should return the full date in the format DD.MM.YYYY HH:mm:ss. That is: day.month.year hours:minutes:seconds, all in two-digit format, e.g., 01.06.2025 09:07:24. Please note you should add 0 to a one-digit number in months, dates, hours, minutes, and seconds.
//     If the date object is undefined or null, it should return the string Date is unknown.
//
//     An example of using the function:
//

function formatDateCustom(providedDate) {
    const date = new Date(providedDate);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return `${day}.${month}.${year} ${hours}:${minutes}:${seconds}`;
}

export function formatDistanceToNow(date) {
    if (!date) return "Date is unknown";

    const currentTime = new Date().getTime();
    const diffSeconds = (currentTime - new Date(date).getTime()) / 1000;

    if (diffSeconds <= 30) {
        return "less than a minute";
    } else if (diffSeconds <= 90) {
        return "1 minute";
    } else if (diffSeconds <= 44 * 60 + 30) {
        const minutes = Math.round(diffSeconds / 60);
        return `${minutes} minutes`;
    } else if (diffSeconds <= 89 * 60 + 30) {
        return "about 1 hour";
    } else {
        return formatDateCustom(date);
    }
}

console.log(formatDistanceToNow(new Date(new Date() - 10))); // 'less than a minute'
console.log(formatDistanceToNow(new Date(new Date() - 60 * 1000))); // '1 minute'
console.log(formatDistanceToNow(new Date(new Date() - 31 * 60 * 1000))); // '31 minutes'
console.log(formatDistanceToNow(new Date(new Date() - 77 * 60 * 1000))); // 'about 1 hour'

// Expected: "22.07.2012 08:07:06" Received: "22.08.2012 08:07:06"

console.log(formatDistanceToNow(new Date(2012, 7, 22, 8, 7, 6))); // '28.06.2025 09:07:32'
console.log(formatDistanceToNow(null)); // 'Date is unknown'
console.log(formatDistanceToNow()); // 'Date is unknown'
