//given data is
let student = {
    name: "Ali",
    age: 20,
    city: "Lahore",
    marks: {
        math: 85,
        english: 72,
        science: 90
    }
};

// Question 1: Get the total marks of a student
function getTotalMarks(student) {
    let total = Object.values(student.marks).reduce((add, current) => {
        return add + current;
    }, 0);

    return total;
}

console.log("Total Marks:", getTotalMarks(student));


// Question 2: Find the highest mark
function getHighestMark(student) {
    let highest = Object.values(student.marks).reduce((previous, current) => {
        return current > previous ? current : previous;
    }, 0);

    return highest;
}

console.log("Highest Mark:", getHighestMark(student));


// Question 3: Calculate the average marks
function getAverageMarks(student) {
    let marks = Object.values(student.marks);

    let total = marks.reduce((add, current) => {
        return add + current;
    }, 0);

    return total / marks.length;
}

console.log("Average Marks:", getAverageMarks(student));


// Question 4: Check whether the student passed or failed
function getResult(student) {
    let marks = Object.values(student.marks);

    let passed = marks.every((mark) => {
        return mark >= 40;
    });

    return passed ? "Pass" : "Fail";
}

console.log("Result:", getResult(student));


// Question 5: Add percentage to student object
function addPercentage(student) {
    let total = getTotalMarks(student);

    let percentage = (total / 300) * 100;

    return {
        ...student,
        percentage: percentage
    };
}

console.log("Student With Percentage:", addPercentage(student));