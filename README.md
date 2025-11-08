# 😂 Joke Generator

A simple yet fun **Joke Generator** web app built using **HTML**, **CSS**, and **JavaScript**.  
It fetches random jokes from a free **Joke API** and displays them instantly with just one click!

---

## 🚀 Features

- 🎯 **Random Joke Fetching** – Get a new joke every time you click the button.  
- 🧠 **API Integration** – Uses a public joke API to fetch fresh and funny jokes dynamically.  
- 🔒 **Button Disable Mechanism** – Prevents spam or accidental multiple clicks while a joke is being fetched.  
- ✅ **Response Validation (.ok Check)** – Ensures the API call was successful before showing the joke.  
- ⚙️ **Error Handling (try–catch)** – Gracefully handles any network or API errors without breaking the UI.  
- 💫 **Minimal & Responsive UI** – Clean and responsive layout suitable for all screen sizes.

---

## 🧩 Tech Stack

- **HTML5** – Structure  
- **CSS3** – Styling  
- **JavaScript (ES6)** – Logic, API handling, and interactivity  
- **Fetch API** – To get jokes from a remote server  

---

## 🛠️ How It Works

1. User clicks the **"Get Joke"** button.  
2. The button temporarily gets **disabled** to prevent multiple clicks.  
3. A `fetch()` call requests a random joke from the API.  
4. The response is checked with `.ok` before proceeding.  
5. Joke text is extracted and displayed on the screen.  
6. If an error occurs, it’s handled via `try–catch`, and a friendly error message is shown.  
7. The button is **enabled again** for the next use.

---

## 🧠 Code Snippet (Main Logic)

```js
const jokeBtn = document.getElementById("jokeBtn");
const jokeText = document.getElementById("joke");

async function getJoke() {
  try {
    jokeBtn.disabled = true; // Prevent spam clicks
    jokeText.innerText = "Loading joke... 😂";

    const response = await fetch("https://official-joke-api.appspot.com/random_joke");

    if (!response.ok) throw new Error("Failed to fetch joke");

    const data = await response.json();
    jokeText.innerText = `${data.setup} 🤣 ${data.punchline}`;
  } catch (error) {
    jokeText.innerText = "Oops! Couldn't fetch a joke right now 😅";
    console.error(error);
  } finally {
    jokeBtn.disabled = false;
  }
}

jokeBtn.addEventListener("click", getJoke);
