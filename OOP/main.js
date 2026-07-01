class Person {
    #email;
    #id;

    constructor(name, email, id) {
        this.name = name;
        this.setEmail(email);
        this.setId(id);
    }

    get email() {
        return this.#email;
    }

    setEmail(newEmail) {
        if (typeof newEmail === 'string' && newEmail.includes('@')) {
            this.#email = newEmail;
        } else {
            throw new Error("Invalid email format.");
        }
    }

    get id() {
        return this.#id;
    }

    setId(newId) {
        if (newId && String(newId).trim() !== "") {
            this.#id = newId;
        } else {
            throw new Error("Invalid ID.");
        }
    }

    describeRole() {
        return `Name: ${this.name}, ID: ${this.id}`;
    }
}

class Principal extends Person {
    constructor(name, email, id, schoolMembersList = []) {
        super(name, email, id);
        this.schoolMembers = schoolMembersList;
    }

    addMember(member) {
        if (member instanceof Person) {
            this.schoolMembers.push(member);
        }
    }

    removeMember(id) {
        this.schoolMembers = this.schoolMembers.filter(member => member.id !== id);
    }

    listMembers() {
        this.schoolMembers.forEach(member => {
            console.log(member.describeRole());
        });
    }

    describeRole() {
        return `[Principal] ${super.describeRole()} - Managing the school operations.`;
    }
}

class Teacher extends Person {
    constructor(name, email, id, subject) {
        super(name, email, id);
        this.subject = subject;
        this.grades = {};
    }

    gradeStudent(studentName, grade) {
        this.grades[studentName] = grade;
    }

    listGradedStudents() {
        for (const [student, grade] of Object.entries(this.grades)) {
            console.log(`Student: ${student}, Grade: ${grade}`);
        }
    }

    describeRole() {
        return `[Teacher] ${super.describeRole()} - Teaching ${this.subject}.`;
    }
}

class Student extends Person {
    constructor(name, email, id) {
        super(name, email, id);
        this.subjects = [];
    }

    enrollSubject(subject) {
        if (!this.subjects.includes(subject)) {
            this.subjects.push(subject);
        }
    }

    viewSubjects() {
        console.log(`${this.name}'s Enrolled Subjects: ${this.subjects.join(', ')}`);
    }

    describeRole() {
        return `[Student] ${super.describeRole()} - Learning and attending classes.`;
    }
}

const allMembersArray = [];
const principal = new Principal("Dr. Ahmed", "ahmed@school.com", "P001", allMembersArray);

const teacher1 = new Teacher("Mr. Omar", "omar@school.com", "T001", "Mathematics");
const student1 = new Student("Ali", "ali@school.com", "S001");

principal.addMember(teacher1);
principal.addMember(student1);

teacher1.gradeStudent("Ali", "A+");
student1.enrollSubject("Mathematics");
student1.enrollSubject("Physics");

allMembersArray.unshift(principal);

allMembersArray.forEach(member => {
    console.log(member.describeRole());
});