const student = {
    name: "Dev",
    age: 20,
    listMonhoc: [
        { subject: "Math", score: 9 },
        { subject: "English", score: 7.5 },
        { subject: "Physics", score: 6 },
        { subject: "Literature", score: 8.5 }
    ]
};

const avgScore = parseFloat((student.listMonhoc.reduce((t, s) => t + s.score, 0) / student.listMonhoc.length).toFixed(2));
const rank = avgScore >= 8.5 ? "Học sinh giỏi" : avgScore >= 7 ? "Học sinh khá" : avgScore >= 5 ? "Học sinh trung bình" : "Học sinh yếu";
const bestSubject = student.listMonhoc.reduce((max, s) => s.score > max.score ? s : max);
const weakestSubject = student.listMonhoc.reduce((min, s) => s.score < min.score ? s : min);

console.log(`${student.name} is ${student.age} years old.`);
console.log(`Average score: ${avgScore} → ${rank}`);
console.log(`Best subject: ${bestSubject.subject} (${bestSubject.score})`);
console.log(`Weakest subject: ${weakestSubject.subject} (${weakestSubject.score})`);
