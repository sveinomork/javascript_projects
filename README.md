# JavaScript Learning Projects

This repository contains 5 hands-on projects to help you learn JavaScript and DOM manipulation.

## Prerequisites

- **Node.js** installed on your computer ([Download here](https://nodejs.org/))
- A web browser (Chrome, Firefox, Edge, etc.)
- A code editor (VS Code recommended)

## How to Run Each Project

Each project has its own folder with a built-in Node.js server. Here's how to run them:

### Option 1: Using the Command Line

1. Open your terminal/PowerShell
2. Navigate to the project folder:
   ```powershell
   cd project1-todo-list
   ```
3. Start the server:
   ```powershell
   node server.js
   ```
4. Open your browser to `http://localhost:3000`
5. To stop the server, press `Ctrl+C` in the terminal

### Option 2: Double-click the server file (Windows)

1. Navigate to any project folder in File Explorer
2. Right-click `server.js`
3. Choose "Open with" → "Node.js"
4. A command window will open showing the server is running
5. Open your browser to `http://localhost:3000`

## Projects Overview

### 1. **To-Do List** (`project1-todo-list/`)
Learn DOM manipulation, events, and array management
- Add/remove tasks
- Mark tasks as complete
- Clear completed tasks

### 2. **Color Palette Generator** (`project2-color-palette/`)
Practice functions, random generation, and the clipboard API
- Generate random color palettes
- Copy colors to clipboard
- Save favorite colors

### 3. **Quiz App** (`project3-quiz-app/`)
Work with complex data structures, state management, and timers

**What you'll build:**
- Interactive quiz with 35+ multiple-choice questions covering various topics
- Dynamic question progression (one question at a time)
- **5-second countdown timer per question** with visual circular progress indicator
- Real-time score tracking throughout the quiz
- Instant feedback on correct/incorrect answers with color highlighting
- Auto-advance when timer runs out
- Randomized question order (no duplicate questions in same quiz)
- Final results screen with score percentage
- Retry functionality to take the quiz again with new random question order

**Key learning concepts:**

**JavaScript Fundamentals:**
- **Arrays of objects** - Store 35+ questions with alternatives and correct answers
- **State management** - Track current question index, score, timer, and quiz progress
- **Functions & callbacks** - Organize code with reusable functions
- **Array methods** - `.forEach()`, `.sort()`, spread operator `[...]` for shuffling
- **Template literals** - Dynamic string creation with `${variables}`
- **Arrow functions** - Modern function syntax `() => {}`

**DOM Manipulation:**
- **Element selection** - `querySelector()`, `querySelectorAll()`
- **Dynamic content creation** - `createElement()`, `appendChild()`
- **Class manipulation** - `classList.add()`, `classList.remove()`
- **Event listeners** - Handle button clicks and user interactions
- **Conditional rendering** - Show/hide different UI states (questions, results)

**Advanced Concepts:**
- **Timers & Intervals** - `setInterval()`, `clearInterval()`, `setTimeout()`
- **SVG manipulation** - Animate circular progress bar using `stroke-dashoffset`
- **Local storage** - Persist data across browser sessions (bonus feature)
- **Recursion patterns** - Function calling itself through event listeners
- **Error handling** - Prevent multiple clicks, validate state

**Features implemented:**

**Timer System:**
- 5-second countdown per question
- Visual circular progress bar (SVG circle)
- Color-coded warnings (blue → orange → red)
- Countdown number display in circle center
- Auto-advance when time expires
- Timer stops when answer is selected

**Question Management:**
- Question counter display ("Question 3 of 35")
- Randomized question order using shuffle algorithm
- No duplicate questions in same quiz session
- New random order each time you retry

**User Feedback:**
- Green highlight for correct answers
- Red highlight for incorrect answers
- Shows correct answer even if user was wrong
- Disabled buttons after answer to prevent multiple clicks
- 1-second delay before advancing (time to see feedback)

**Scoring System:**
- Real-time score updates
- Final score display with count (e.g., "25 out of 35")
- Percentage calculation
- Performance tracking across all questions

**UI/UX Features:**
- Clean, modern interface with gradient background
- Responsive design for different screen sizes
- Smooth transitions between questions
- Visual progress indicators
- Clear call-to-action buttons
- Hidden/shown states for quiz and results screens

**How the quiz flow works:**
1. **Start** → Questions are shuffled randomly
2. **Question loads** → Timer starts (5 seconds), answers displayed
3. **User clicks answer** → Timer stops, feedback shown (correct/incorrect)
4. **1-second delay** → Shows which answer was correct
5. **Next question loads** → New timer starts
6. **If time runs out** → Shows correct answer, auto-advances after 1.5 seconds
7. **Last question answered** → Shows final results screen
8. **Click Retry** → New random question order, quiz restarts

**Challenge yourself:**
- Add difficulty levels (easy, medium, hard) with different time limits
- Implement lifelines (50/50, skip question)
- Add question categories and let users choose topics
- Store high scores in localStorage
- Add sound effects for correct/wrong answers
- Create a leaderboard system
- Add animations for transitions
- Implement a "practice mode" with unlimited time

### 4. **Live Search Filter** (`project4-search-filter/`)
Master array methods, string manipulation, performance optimization, and **API integration**

**What you'll build:**
- **Movie Database** with search and filter functionality using real movie data from TMDB API
- Search bar that filters movies in real-time as you type
- Category filter buttons (All, Action, Comedy, Drama, Sci-Fi)
- Visual display of movies with posters, title, year, rating, and description
- "No results found" message when search returns empty
- Counter showing how many movies match ("Showing X movies")
- Responsive grid layout for displaying movie cards
- Loading spinner while fetching data from API

**Key learning concepts:**

**API & Async Programming:**
- **`fetch()`** - Make HTTP requests to external APIs
- **Promises** - Handle asynchronous operations with `.then()` and `.catch()`
- **async/await** - Modern syntax for handling promises
- **JSON parsing** - Convert API responses to JavaScript objects
- **Error handling** - Handle network errors and API failures
- **Loading states** - Show spinners while data loads
- **API keys** - Securely use authentication tokens

**Array Methods:**
- **`.filter()`** - Filter movies based on search criteria and category
- **`.includes()`** - Check if movie title/description contains search term
- **`.toLowerCase()`** - Case-insensitive searching
- **`.map()`** - Transform API data for display
- **`.forEach()`** - Loop through and display movies

**String Manipulation:**
- **`.trim()`** - Remove whitespace from search input
- **`.replace()`** - Highlight matching text in movie titles
- **Template literals** - Build dynamic HTML for movie cards

**DOM Performance:**
- **Event debouncing** - Reduce function calls while typing
- **innerHTML** - Efficiently update movie list
- **Conditional rendering** - Show/hide loading, results, errors

**Event Handling:**
- **Input events** - Listen to search bar changes (`'input'` event)
- **Click events** - Handle category filter buttons
- **Event delegation** - Handle multiple filter buttons efficiently
- **Active state management** - Track which category is selected

**Using The Movie Database (TMDB) API:**

**Step 1: Get a free API key**
1. Go to [https://www.themoviedb.org/](https://www.themoviedb.org/)
2. Create a free account
3. Go to Settings → API → Request API Key
4. Choose "Developer" option
5. Fill in the form (use "Learning Project" as purpose)
6. Copy your API key

**Step 2: API Endpoints to use**
```javascript
const API_KEY = 'your_api_key_here';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Popular movies
const POPULAR_URL = `${BASE_URL}/movie/popular?api_key=${API_KEY}`;

// Search movies
const SEARCH_URL = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=`;

// Movies by genre
const GENRE_URL = `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=`;

// Genre IDs:
// Action: 28
// Comedy: 35
// Drama: 18
// Sci-Fi: 878
// Horror: 27
```

**Step 3: Fetch movies from API**
```javascript
// Fetch popular movies
async function fetchPopularMovies() {
    try {
        showLoading();
        const response = await fetch(POPULAR_URL);
        
        if (!response.ok) {
            throw new Error('Failed to fetch movies');
        }
        
        const data = await response.json();
        displayMovies(data.results);
        hideLoading();
    } catch (error) {
        console.error('Error:', error);
        showError('Failed to load movies. Please try again.');
    }
}

// Search movies
async function searchMovies(query) {
    if (query.trim() === '') {
        fetchPopularMovies();
        return;
    }
    
    try {
        showLoading();
        const response = await fetch(SEARCH_URL + query);
        const data = await response.json();
        displayMovies(data.results);
        hideLoading();
    } catch (error) {
        console.error('Error:', error);
        showError('Search failed. Please try again.');
    }
}
```

**Step 4: API Response Structure**
```javascript
// Each movie object from TMDB API looks like:
{
    id: 550,
    title: "Fight Club",
    overview: "A ticking-time-bomb insomniac and a slippery soap salesman...",
    poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    backdrop_path: "/fCayJrkfRaCRCTh8GqN30f8oyQF.jpg",
    release_date: "1999-10-15",
    vote_average: 8.4,
    genre_ids: [18],
    popularity: 61.416,
    adult: false,
    original_language: "en"
}
```

**Step 5: Display movie with poster**
```javascript
function displayMovies(movies) {
    const moviesContainer = document.querySelector('#moviesContainer');
    
    if (movies.length === 0) {
        moviesContainer.innerHTML = '<p class="no-results">No movies found</p>';
        return;
    }
    
    moviesContainer.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <img 
                src="${movie.poster_path ? IMAGE_BASE_URL + movie.poster_path : 'placeholder.jpg'}" 
                alt="${movie.title}"
                class="movie-poster"
            />
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p class="movie-year">${movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</p>
                <p class="movie-rating">⭐ ${movie.vote_average}/10</p>
                <p class="movie-overview">${movie.overview.substring(0, 150)}...</p>
            </div>
        </div>
    `).join('');
    
    updateResultCount(movies.length);
}
```

**Features to implement:**

**API Integration:**
- Fetch popular movies on page load
- Search movies by title using API
- Filter by genre using API endpoints
- Handle loading states (show spinner)
- Handle errors (network failures, API limits)
- Cache API results to reduce requests

**Search Functionality:**
- Real-time search with debouncing (wait 500ms after typing stops)
- Search triggers API call
- Display search results
- Show "No results" for empty responses
- Clear search to show popular movies

**Category Filtering:**
- Filter buttons for: All, Action, Comedy, Drama, Sci-Fi, Horror
- Each category fetches from genre-specific API endpoint
- Active state highlighting for selected category
- "All" shows popular movies

**Movie Display:**
- Show movie cards with:
  - Movie poster image
  - Title
  - Release year
  - Rating with star icon
  - Short description (first 150 characters)
- Grid layout (3-4 columns on desktop, 1-2 on mobile)
- Hover effects on cards
- "No poster available" placeholder for movies without images

**Loading & Error States:**
- Loading spinner while fetching
- Error message if API fails
- Retry button on errors
- Disable search while loading

**How the API flow works:**
1. **Page loads** → Fetch popular movies from API
2. **Display loading spinner** → While waiting for response
3. **API responds** → Parse JSON data
4. **Display movies** → Create HTML cards from data
5. **User types in search** → Debounce (wait 500ms)
6. **Search API called** → Fetch matching movies
7. **User clicks category** → Fetch movies by genre
8. **Handle errors** → Show friendly error message

**Example complete implementation:**
```javascript
const API_KEY = 'your_api_key_here';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Genre mapping
const GENRES = {
    'all': null,
    'action': 28,
    'comedy': 35,
    'drama': 18,
    'scifi': 878,
    'horror': 27
};

// Debounce function
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Fetch movies by genre
async function fetchMoviesByGenre(genreId) {
    const url = genreId 
        ? `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
        : `${BASE_URL}/movie/popular?api_key=${API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();
    return data.results;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchPopularMovies();
    
    // Search with debounce
    const searchInput = document.querySelector('#searchInput');
    searchInput.addEventListener('input', debounce((e) => {
        searchMovies(e.target.value);
    }, 500));
    
    // Category filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            e.target.classList.add('active');
            
            const genre = e.target.dataset.genre;
            fetchMoviesByGenre(GENRES[genre]);
        });
    });
});
```

**Challenge yourself:**
- Add pagination (load more movies)
- Implement infinite scroll
- Add "Trending" and "Top Rated" categories
- Show movie trailers in a modal
- Add watchlist functionality with localStorage
- Display full movie details on click
- Add sorting (by popularity, rating, release date)
- Implement advanced filters (year range, minimum rating)
- Show cast and crew information
- Add "Similar movies" recommendations

**Debugging tips:**
- Check browser console for API errors
- Verify your API key is correct
- Check if `response.ok` before parsing JSON
- Log `data.results` to see the movie array
- Make sure IMAGE_BASE_URL is concatenated with `poster_path`
- Test with and without internet connection
- Check API rate limits (40 requests per 10 seconds for free tier)
- Handle missing poster images with placeholder

**API Best Practices:**
- Never commit your API key to GitHub (use environment variables in production)
- Cache results to minimize API calls
- Use debouncing for search to reduce requests
- Handle errors gracefully
- Show loading states
- Respect API rate limits

### 5. **Modal & Form Validator** (`project5-modal-form/`)
Combine everything with async operations and validation
- Modal interactions
- Form validation
- Async form submission

## Learning Tips

1. **Start with Project 1** - It builds the foundation
2. **Code along** - Don't just read, actually type the code
3. **Break when stuck** - Take a break and come back with fresh eyes
4. **Experiment** - Change things and see what happens
5. **Debug systematically** - Use `console.log()` to understand what's happening
6. **Read error messages** - They tell you exactly what's wrong and where
7. **Comment your code** - Explain what each section does
8. **Ask questions** - There are no dumb questions in learning!

## Debugging Tips

**If something doesn't work:**
1. **Check the browser console** (F12 → Console tab)
2. **Look for typos** in variable names and IDs
3. **Verify element IDs** match between HTML and JavaScript
4. **Add console.logs** to see what values variables have
5. **Check if elements exist** - `console.log(element)` should not show `null`
6. **Make sure script loads** after HTML elements (put `<script>` at bottom of `<body>`)

**Common errors and fixes:**
- `Cannot read property 'textContent' of null` → Element ID doesn't match or doesn't exist
- `element.addEventListener is not a function` → You're selecting the wrong type of element
- Timer not working → Check if `setInterval` is being cleared properly
- Questions not randomizing → Make sure `shuffledQuestions` is used instead of `questions`

## Need Help?

- Check the console for error messages (F12 in browser)
- Read the hints in each `script.js` file
- Review the comments in the code
- Ask your coding assistant for guidance
- Google the error message
- Read MDN documentation for JavaScript methods

Happy coding! 🚀
