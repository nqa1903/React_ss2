let phoneBooks = [];
function addContact(name , phone , email){
    const contact = {
        name : name,
        phone : phone,
        email : email,
    }
    phoneBooks.push(contact);
}
function displayContact(){
    if(phoneBooks.length === 0){
        console.log("Không có ai trong danh sách");
    }
    for(let i of phoneBooks){
        console.log(`${phoneBooks.indexOf(i) + 1}`);
        console.log(`${i.name}`);
        console.log(`${i.phone}`);
        console.log(`${i.email}`);
    }
}
addContact("Anh" , "123" , "123")
displayContact();