# 🍿 usePopcorn - Movies App

**usePopcorn** is a modern, interactive movie discovery application built during Technigo's JavaScript Bootcamp. The project showcases popular movies, top-rated films, upcoming releases, and now playing titles using The Movie Database (TMDB) API. It features responsive design, dynamic content loading, pagination, and smooth navigation between movie listings and detailed views.

---

## 🔗 Demo

Check it out here: [usePopcorn on Netlify](https://usepopcornwithmovie.netlify.app/)

---

## 📸 Screenshot

<!-- Add your screenshot here -->

## 🚀 Features

- 🎬 **Movie Discovery:** Browse popular, top-rated, upcoming, and now playing movies
- 🎯 **Sorting Options:** Switch between different movie categories (Popular, Top Rated, Upcoming, Now Playing)
- 📄 **Pagination:** Navigate through multiple pages of movie results with intuitive controls
- 🎨 **Movie Grid:** Responsive grid layout that adapts from 4 columns (desktop) to 2 columns (mobile)
- 🔍 **Movie Details Page:** View detailed information about each movie including poster, title, rating, runtime, release date, and description
- 🎭 **Beautiful Animations:** Smooth hover effects and transitions on movie cards
- 📱 **Fully Responsive Design:** Optimized for desktop, tablet, and mobile devices
- 🔄 **Dynamic Loading:** Loading spinner displayed during API requests
- 🏠 **Smart Navigation:** Back button appears only on movie details page
- 🎪 **Modern UI:** Dark theme with gradient backgrounds and styled components

---

## 🧰 Tech Stack / What I Built With

- **React.js** for building modular and reusable components
- **React Router** for navigation and routing between pages
- **Styled-Components** for styling, animations, and responsive design
- **JavaScript (ES6+)** for logic, API calls, state management, and dynamic rendering
- **The Movie Database (TMDB) API** for fetching movie data
- **Vite** for fast development and bundling
- **CSS Grid & Flexbox** for responsive layouts
- **Local Storage** (potential for future features)

---

## 🧠 How It Works

1. **Home Page**: Displays a responsive grid of movie cards fetched from TMDB API. Users can sort movies by category (Popular, Top Rated, Upcoming, Now Playing) using a dropdown selector.

2. **Movie Grid**: Movies are displayed in a grid layout that adapts to screen size:

   - 4 columns on desktop
   - 3 columns on tablet
   - 2 columns on mobile

3. **Pagination**: Navigate through multiple pages of results with numbered buttons and previous/next controls. The current page is highlighted, and ellipsis (...) shows when there are many pages.

4. **Movie Cards**: Each card displays the movie poster with hover animations including:

   - Lift and scale effect
   - Gradient overlays
   - Golden glow shadow

5. **Movie Details Page**: Clicking a movie card navigates to a detailed view showing:

   - Large movie poster
   - Movie title
   - Rating with star icon
   - Runtime and release date
   - Full movie description
   - Background image with overlay effects

6. **Header Component**: Displays the app title "🍿usePopcorn" centered, with a "← Back" button that only appears on the movie details page for easy navigation home.

7. **Loading State**: A centered loading spinner with animated dots appears during API requests.

8. **Responsive Design**: Uses styled-components media queries and breakpoints to adjust layouts, spacing, and typography for different screen sizes.

9. **API Integration**: Fetches movie data from TMDB API endpoints:
   - Popular movies: `/movie/popular`
   - Top rated: `/movie/top_rated`
   - Upcoming: `/movie/upcoming`
   - Now playing: `/movie/now_playing`
   - Movie details: `/movie/{id}`

---

## 📂 File Structure

```
src/
│
├── 📂 components/
│   ├── Footer.jsx          # Footer with copyright info
│   ├── Header.jsx          # Header with title and back button
│   ├── Loader.jsx          # Loading spinner component
│   └── MovieCard.jsx       # Movie details card component
│
├── 📂 pages/
│   ├── HomePage.jsx        # Main page with movie grid
│   ├── Layout.jsx          # Layout wrapper with Header/Footer
│   └── MovieDetailsPage.jsx # Individual movie details page
│
├── 📂 styles/
│   ├── GlobalStyles.js     # Global styles and font imports
│   └── Responsive.js       # Breakpoints and media query helpers
│
├── api.js                  # API configuration and URL builders
├── App.jsx                 # Main app component with routing
├── main.jsx                # App entry point
└── index.css               # Base styles

```

---

## 📝 What I Learned

- Building a **React application** with multiple pages and routing using React Router
- Implementing **responsive grid layouts** that adapt to different screen sizes
- Working with **external APIs** (TMDB) to fetch and display dynamic content
- Creating **reusable styled components** with animations and transitions
- Managing **component state** for sorting, pagination, and loading states
- Implementing **pagination logic** with page calculations and navigation
- Designing **intuitive UI/UX** with hover effects and visual feedback
- Using **media queries** and breakpoints for responsive design
- Handling **loading states** and error scenarios
- Structuring a React project with clear separation of concerns (components, pages, styles, utilities)

---

## 🔜 Next Steps

- Add movie search functionality
- Implement filter by genre feature
- Add favorite/watchlist functionality with localStorage
- Create user rating and review system
- Add trailer preview integration
- Implement movie recommendations based on viewing history
- Add advanced filtering (year, rating, language)
- Optimize images with lazy loading
- Add skeleton loading states instead of spinner
- Implement infinite scroll as an alternative to pagination

---

## 📄 License

This project is free to use for educational purposes.

---

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for providing the movie data API
- Technigo Bootcamp for guidance and support
