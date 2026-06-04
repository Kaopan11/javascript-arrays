const student = {
  name: "John Doe",
  grade: 12,
  subjects: ["Math", "Science", "History"],
};

// Adding New Key-Value Pairs to Object
student.age = 18;

console.log("Student Name: " + student.name);
console.log("Student Age: " + student.age);
console.log("Student Grade: " + student.grade);
console.log("Student Subjects: " + student.subjects);

/* สิ่งที่ผิดมีอยู่ 3 line คือ
1.  แก้ชื่อ Object .student
2.  เพิ่ม key-vlaue age เข้าไปใน Object
3.  แก้ชื่อ Object .grade
*/
