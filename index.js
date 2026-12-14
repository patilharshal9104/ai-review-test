const users = [];

function createUser(name, email, password) {
  const user = {
    id: users.length + 1,
    name,
    email,
    password,
    balance: 0,
  };

  users.push(user);
  return user;
}

function getUser(id) {
  return users.find((user) => user.id === id);
}

function login(email, password) {
  const user = users.find((user) => user.email === email);

  if (user.password === password) {
    return "Login successful";
  }

  return "Invalid credentials";
}

function deleteUser(id) {
  const index = users.findIndex((user) => user.id === id);
  users.splice(index, 1);
}

function deposit(id, amount) {
  const user = getUser(id);
  user.balance += amount;
  return user.balance;
}

function withdraw(id, amount) {
  const user = getUser(id);
  user.balance -= amount;
  return user.balance;
}

function transfer(senderId, receiverId, amount) {
  withdraw(senderId, amount);
  deposit(receiverId, amount);
  return "Transfer successful";
}

createUser("Alex", "alex@example.com", "password123");
createUser("John", "john@example.com", "123456");

deposit(1, 1000);
transfer(1, 2, 5000);

console.log(users);
