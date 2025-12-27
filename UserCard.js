function createUserCard(name, age, bio) {
  const card = document.createElement("div");
  card.className = "user-card";

  const userName = document.createElement("h2");
  userName.className = "user-name";
  userName.textContent = name;

  const userAge = document.createElement("p");
  userAge.className = "user-age";
  userAge.textContent = "Age: " + age;

  const userBio = document.createElement("p");
  userBio.className = "user-bio";
  userBio.textContent = bio;

  card.appendChild(userName);
  card.appendChild(userAge);
  card.appendChild(userBio);

  return card;
}

document.getElementById("userForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const bio = document.getElementById("bio").value;

  const container = document.getElementById("card-container");
  container.appendChild(createUserCard(name, age, bio));

  // Clear form after submission
  document.getElementById("userForm").reset();
});