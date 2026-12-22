// 1. interface `Course`: title (string), hours (number), mentor (optional string)
// 2. type `Callback`: a function that takes a string and returns nothing
// 3. function `printCourse(course: Course): void` that logs the title

interface Course {
    title: string;
    hours: number;
    mentor?: string;
}

type Callback = (arg: string) => void;

function printCourse(course: Course): void {
    console.log(course.title);
}

// 4. variable `partialCourse` where every Course field is optional (use a built-in helper)
const partialCourse: Partial<Course> = {
    title: 'Java course'
}
// 5. an array `courses` of Course objects, with two realistic items
const courses: Course[] = [{title: "java course", hours: 23}, {title: "python course", hours: 50}];

// 6. function `getTitles(list: Course[])` that returns only the titles; write the return type too
function getTitles(list: Course[]): string[] {
    return list.map((item) => item.title)
}