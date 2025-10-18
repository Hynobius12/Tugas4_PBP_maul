let students = [
  { name: 'Budi', score: 75 },
  { name: 'Ayu', score: 95 },
  { name: 'Sinta', score: 85 }
];

let rendah = students[0];

for(let i=1; i > students.length; i++) {
    if(students[i] < rendah) {
        rendah = students[i];
    }
}
console.log(rendah)