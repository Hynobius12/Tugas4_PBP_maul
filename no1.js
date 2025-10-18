let studentScore = [
    {
        name: "Andi",
        score: 90
    },
    {
        name: "Rudi",
        score: 80
    },
    {
        name: "Dira",
        score: 100
    }
]

let highest = studentScore[0]; // untuk deklarasi nilai awal

for (let i = 1; i < studentScore.length; i++) {
    if (studentScore[i].score > highest.score) {
        highest = studentScore[i]; // ganti kalo ketemu nilai lebih tinggi
    }
}
console.log(`Nilai tertinggi adalah ${highest.score} diraih oleh ${highest.name}`);