let users = [
    {
        name: "Anh",
        age: 25,
        location: {
            city: "Hanoi",
            country: "Vietnam",
        },
        contact: {
            email: "anh@example.com",
            phone: "123",
        },
        job: {
            title: "Developer",
            company: "ABC Corp",
        },
    },
    {
        name: "Anh Quang",
        age: 30,
        location: {
            city: "Ho Chi Minh",
            country: "Vietnam",
        },
        contact: {
            email: "anh@example.com",
            phone: "456",
        },
        job: {
            title: "Designer",
            company: "XYZ Studio",
        },
    },
    {
        name: "Quang Anh",
        age: 28,
        location: {
            city: "Da Nang",
            country: "Vietnam",
        },
        contact: {
            email: "anh@example.com",
            phone: "789",
        },
        job: {
            title: "Manager",
            company: "GlobalTech",
        },
    }
];

function displayUsers(users) {
    users.forEach((user, index) => {
        console.log(`User ${index + 1}:`);
        for (let key in user) {
            if (typeof user[key] === "object") {
                console.log(`  ${key}:`);
                for (let subKey in user[key]) {
                    console.log(`    ${subKey}: ${user[key][subKey]}`);
                }
            } else {
                console.log(`  ${key}: ${user[key]}`);
            }
        }
    });
}

displayUsers(users);