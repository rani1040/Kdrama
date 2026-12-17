
# React Learning Notes

These notes cover the React concepts I learned while building my Korean Drama Website.

## 1. Components

**What is it?**

Components are reusable parts of a React application. They help divide a large website into smaller, manageable sections.

**Example:**
```jsx
function Header() {
  return <h1>K-Drama World</h1>;
}

export default Header;
```

**Where I used it:**
- BannerHeader
- TrendingDrama
- DramaPage
- DramaVideo

**Other use cases:**
- Product cards in shopping websites.
- Student cards in education websites.
- Navigation bars and footers.

---

## 2. Props

**What is it?**

Props are used to pass data from a parent component to a child component.

**Example:**

Parent:
```jsx
<TrendingDrama dramas={dramas} />
```

Child:
```jsx
function TrendingDrama({ dramas }) {
  return <h1>{dramas.length}</h1>;
}
```

**Where I used it:**

I passed drama data from App.jsx to TrendingDrama and other components.

**Other use cases:**
- Passing product details to ProductCard.
- Passing student information to StudentCard.
- Passing user details to Profile.

---

## 3. useState()

**What is it?**

useState is a React Hook that stores and updates data inside a component.

When the state changes, React updates the UI.

**Example:**
```jsx
const [count, setCount] = useState(0);
```

**Where I used it:**

```jsx
const [dramas, setDramas] = useState([]);
```

I used it to store drama data received from the TMDB API.

**Other use cases:**
- Search input values.
- Shopping cart quantity.
- Login form data.
- Dark mode.
- To-do lists.

---

## 4. useEffect()

**What is it?**

useEffect is a React Hook used to perform side effects, such as fetching API data.

**Example:**
```jsx
useEffect(() => {
  console.log("Component loaded");
}, []);
```

**Where I used it:**

I used useEffect to fetch drama information from the TMDB API when the application loaded.

**Other use cases:**
- Fetching weather information.
- Loading product details.
- Updating the browser tab title.
- Listening to window events.

**Dependency array:**

| Syntax | Meaning |
|---|---|
| `useEffect(() => {})` | Runs after every render |
| `useEffect(() => {}, [])` | Runs after initial mount |
| `useEffect(() => {}, [id])` | Runs after mount and when id changes |

---

## 5. map()

**What is it?**

map() is a JavaScript array method that processes every item and returns a new array.

In React, it is commonly used to display lists.

**Example:**
```jsx
{dramas.map((drama) => (
  <h2 key={drama.id}>{drama.name}</h2>
))}
```

**Where I used it:**

I used map() to display multiple drama posters from the API.

**Other use cases:**
- Displaying products.
- Displaying students.
- Displaying comments.
- Displaying courses.

---

## 6. find()

**What is it?**

find() searches an array and returns the first item that matches a condition.

**Example:**
```jsx
const drama = dramas.find(
  (item) => item.id === Number(id)
);
```

**Where I used it:**

I used find() in DramaPage to find the selected drama using its ID.

**Other use cases:**
- Finding a student by ID.
- Finding a product by ID.
- Finding a user by email.
- Finding a particular order.

**Difference between map() and find():**

| map() | find() |
|---|---|
| Processes every item | Searches for a matching item |
| Returns a new array | Returns the first matching item |
| Used to display lists | Used to find specific data |

---

## 7. onClick

**What is it?**

onClick is a React event handler that executes a function when an element is clicked.

**Example:**
```jsx
<button onClick={() => alert("Hello")}>
  Click Me
</button>
```

**Where I used it:**

I used onClick on the Watch Now button to navigate to the video page.

**Other use cases:**
- Add to cart.
- Delete an item.
- Open a popup.
- Submit a form.
- Show or hide content.

---

## 8. onChange

**What is it?**

onChange is an event handler that runs when an input value changes.

**Example:**
```jsx
const [search, setSearch] = useState("");

<input
  value={search}
  onChange={(event) => setSearch(event.target.value)}
/>
```

**Where I can use it:**
- Search boxes.
- Login forms.
- Registration forms.
- Dropdown menus.
- Checkboxes.

---

## 9. React Router

**What is it?**

React Router is a library used to navigate between different pages of a React application without reloading the entire website.

**Installation:**
```bash
npm install react-router-dom
```

**Example:**
```jsx
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/drama/:id" element={<DramaPage />} />
    <Route path="/video/:id" element={<DramaVideo />} />
  </Routes>
</BrowserRouter>
```

**Where I used it:**

I created separate routes for the home page, drama details page, and video page.

**Other use cases:**
- E-commerce websites.
- Student dashboards.
- Portfolio websites.
- Social media websites.

---

## 10. useNavigate()

**What is it?**

useNavigate is a React Router Hook that allows us to navigate to another page programmatically.

**Example:**
```jsx
const navigate = useNavigate();

<button onClick={() => navigate("/home")}>
  Go Home
</button>
```

**Where I used it:**

I used it to navigate to a drama details page when a user clicked a drama poster.

**Other use cases:**
- Navigate to the dashboard after login.
- Navigate to the cart after adding a product.
- Navigate to a course page.

---

## 11. useParams()

**What is it?**

useParams is a React Router Hook used to access dynamic values from the URL.

**Example:**

URL:
```text
/drama/123
```

React:
```jsx
const { id } = useParams();
```

Here, id will be "123".

**Where I used it:**

I used it to get the drama ID from the URL and display the correct drama details.

**Other use cases:**
- `/product/101` - Product ID.
- `/student/25` - Student ID.
- `/course/5` - Course ID.
- `/profile/rani` - Username.

---

## 12. useRef()

**What is it?**

useRef is a React Hook that stores a value between renders. It can also be used to access DOM elements directly.

Changing a ref does not cause a re-render.

**Example:**
```jsx
const sliderRef = useRef(null);

<div ref={sliderRef}>
  {/* Content */}
</div>
```

**Where I used it:**

I used useRef to access the drama slider and scroll it horizontally using scrollBy().

**Other use cases:**
- Automatically focusing an input.
- Controlling video playback.
- Scrolling to a particular section.
- Storing timer IDs.

---

## 13. fetch() and async/await

**What is fetch()?**

fetch() is a JavaScript function used to request data from an API or server.

**What is async/await?**

async/await makes asynchronous JavaScript code easier to write and understand.

**Example:**
```jsx
async function getDramas() {
  const response = await fetch("API_URL");
  const data = await response.json();

  console.log(data);
}
```

**Where I used it:**

I used fetch() and async/await to get drama information and video details from TMDB.

**Other use cases:**
- Weather applications.
- News websites.
- Shopping websites.
- Student management systems.
- Social media applications.

---

## 14. Conditional Rendering (if-else)

**What is it?**

Conditional rendering means displaying different UI depending on a condition.

**Example:**
```jsx
if (!drama) {
  return <h1>Drama not found</h1>;
}

return <h1>{drama.name}</h1>;
```

**Where I used it:**

I checked whether a drama exists before displaying its details.

**Other use cases:**
- Showing Login or Logout.
- Displaying loading messages.
- Showing error messages.
- Displaying an empty cart message.

---

## 15. try-catch

**What is it?**

try-catch is used to handle errors in JavaScript.

**Example:**
```jsx
async function getDramas() {
  try {
    const response = await fetch("API_URL");

    if (!response.ok) {
      throw new Error("Something went wrong");
    }

    const data = await response.json();
    console.log(data);

  } catch (error) {
    console.log(error.message);
  }
}
```

**Where I can use it:**
- API requests.
- Login and registration.
- File uploads.
- Payment processing.
- Saving information to a server.

---

# Quick Revision Table

| Topic | Purpose |
|---|---|
| Components | Create reusable UI sections |
| Props | Pass data between components |
| useState | Store and update data |
| useEffect | Perform side effects |
| map() | Display multiple items |
| find() | Find a specific item |
| onClick | Handle clicks |
| onChange | Handle input changes |
| React Router | Create multiple pages |
| useNavigate | Navigate programmatically |
| useParams | Read URL parameters |
| useRef | Access DOM elements or store values |
| fetch() | Request API data |
| async/await | Handle asynchronous operations |
| if-else | Display UI conditionally |
| try-catch | Handle errors |

---

# My React Project

**Project:** Korean Drama Website

**Technologies used:**
- React
- JavaScript
- React Router DOM
- TMDB API
- ReactPlayer
- HTML
- CSS

**Main features:**
- Fetch trending dramas from TMDB.
- Display drama posters.
- Create a horizontal drama slider.
- Open individual drama detail pages.
- Navigate using React Router.
- Fetch drama trailer information.
- Play YouTube trailers using ReactPlayer.

---

# Next Steps for Practice

1. Create a Movie Discovery Website independently.
2. Create a Product Listing Website.
3. Build a Student Management Dashboard.
4. Create a Weather Application using an API.
5. Build a To-Do List using useState.

