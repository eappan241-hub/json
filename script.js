// Task 13.1: User Class

class User {
    constructor(username, mobileNum, age) {
        this.username = username;
        this.mobileNum = mobileNum;
        this.age = age;
    }

    // Display user details
    getUserDetails() {
        return `Username: ${this.username}
Mobile: ${this.mobileNum}
Age: ${this.age}`;
    }

    // Check if user is adult
    isAdult() {
        return this.age >= 18;
    }
}

// Create users
const user1 = new User("Alice", "9876543210", 22);
const user2 = new User("Bob", "9123456780", 30);
const user3 = new User("Charlie", "9001122334", 17);


const userList = [user1, user2, user3];

console.log("===== Task 13.1 =====");

for (let user of userList) {
    console.log(user.getUserDetails());
    console.log("Adult:", user.isAdult());
    console.log("----------------------");
}



// Task 13.2: JSON


const jsonData = `[
    {
        "username": "Alice",
        "mobileNum": "9876543210",
        "age": 25
    },
    {
        "username": "Bob",
        "mobileNum": "9123456780",
        "age": 30
    },
    {
        "username": "Charlie",
        "mobileNum": "9001122334",
        "age": 17
    }
]`;

const users = JSON.parse(jsonData);

console.log("===== Task 13.2 =====");

for (let user of users) {
    console.log(`${user.username} - ${user.mobileNum} - ${user.age}`);
}

const newJson = JSON.stringify(users);

console.log("JSON String:");
console.log(newJson);