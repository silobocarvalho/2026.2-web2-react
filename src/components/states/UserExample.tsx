import React, { useState } from 'react';

interface myUser{
    name: string,
    age: number,
    email: string
}

export default function UserExample() {
  // Define a state variable 'user' as an object
  let joseUser: myUser = {
    name: "Jose",
    age: 30,
    email: "sid@ufc.br"
  }

  const [user, setUser] = useState(joseUser);

  // Function to update the user object
  const updateUser = () => {
    user.age = user.age + 1;
    user.name = 'outro nome';
    user.email = 'novoemail@ufc.br';

    setUser({...user})
    console.log(user.age)
  };

  return (
    <div>
      <h2>User Information</h2>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <button onClick={updateUser}>Increment Age</button>
    </div>
  );
}


