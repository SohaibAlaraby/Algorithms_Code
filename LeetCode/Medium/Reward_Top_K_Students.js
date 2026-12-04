function topStudents(positive_feedback, negative_feedback, report, student_id, k) {
    const wordMarkMap= new Map();

    for(let posWord of positive_feedback){
        wordMarkMap.set(posWord, 3);
    }

    for(let negWord of negative_feedback){
        wordMarkMap.set(negWord, -1);
    }
    const studentRank = [];
    let maxScore = 0;
    for(let i = 0; i < report.length; i++) {
        let sentence = report[i];
        let wordArr = sentence.split(' ');
        let score = 0;
        for(let word of wordArr) {
            score += (wordMarkMap.get(word) || 0);

        }

        if(maxScore < score) maxScore = score;
        studentRank.push({id:student_id[i], score:score});
    }
    studentRank.sort((s1,s2) =>{
        if(s1.score !== s2.score){
            return s2.score - s1.score;
        } else {
            return s1.id - s2.id;
        }
    } );
    const kMaxs=[];
    for (let i = 0; i < k; i++) {
        kMaxs.push(studentRank[i].id);
        
    }
    return kMaxs;

}

let positive_feedback = ["smart","brilliant","studious"]; 
let negative_feedback = ["not"]; 
let report = ["this student is studious","the student is smart"];
let student_id = [1,2];
let k = 2;

console.log(topStudents(positive_feedback, negative_feedback, report, student_id, k))