
const user = {
    name: "Syed",
    address: {
        city: "Hyderabad",
        coordinates: {
            lat: 123,
            lng: 456
        }
    }
}

// const newUser = {...user};


const copiedUser = JSON.parse(JSON.stringify(user));

copiedUser.name = "Rahul";
copiedUser.address.city = "Mumbai";

console.log(user, copiedUser);