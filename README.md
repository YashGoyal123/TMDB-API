# 🎬 Movie Explorer

> Because scrolling through Netflix for 45 minutes just to watch The Office again isn't efficient enough.

A sleek, modern Single Page Application that brings the entire TMDB movie database to your fingertips. Built with React.js and powered by caffeine and good intentions.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://github.com/YashGoyal123/TMDB-API)
[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)](https://reactjs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**🔗 Repository:** [github.com/YashGoyal123/TMDB-API](https://github.com/YashGoyal123/TMDB-API)

---

## ✨ What Makes This Special?

- 🎯 **Smart Search** - Type, see suggestions, click. It's like Google, but for movies.
- 🎭 **Genre Explorer** - Browse movies by genre with Netflix-style horizontal scrolling (we borrowed their UX designer's homework).
- 📱 **Responsive AF** - Looks great on your phone, tablet, laptop, and your smart fridge.
- ⚡ **Lightning Fast** - Optimized API calls because nobody likes loading spinners.
- 🎨 **Clean UI** - Minimalist design that doesn't make your eyes bleed.

---

## 🚀 Quick Start

**1. Clone & Install**
```bash
git clone https://github.com/YashGoyal123/TMDB-API.git
cd TMDB-API
npm install
```

**2. Get Your API Key**
- Visit [TMDB](https://www.themoviedb.org/settings/api) and grab your free API key
- Create a `.env` file in the root directory:
```env
REACT_APP_TMDB_API_KEY=your_api_key_here
REACT_APP_TMDB_BASE_URL=https://api.themoviedb.org/3
REACT_APP_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/w500
```

**3. Launch**
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) and enjoy! 🎉

---

## 🎯 Features That Actually Work

### 🏠 Home Page
Clean landing page that doesn't overwhelm you with popups and newsletter subscriptions.

### 🎬 Genre-Based Browsing
- **10 Genre Categories** - Action, Comedy, Drama, Horror, Romance, Sci-Fi, Thriller, Animation, Adventure, Fantasy
- **Horizontal Scroll** - Swipe through movies like you're on Tinder (but for films)
- **See All Button** - Because sometimes you want the full buffet

### 🔍 Intelligent Search
- **Real-time Suggestions** - Get results as you type
- **Keyboard Navigation** - Arrow keys work. Yes, really.
- **Highlighted Matches** - Visual feedback that makes you feel smart

### 📄 Detailed Movie Pages
Cast, crew, ratings, synopsis, and everything except spoilers. We're not monsters.

### 🎨 User Experience
- **Loading States** - Pretty spinners instead of awkward blank screens
- **Error Handling** - Friendly messages when things go wrong (with retry buttons!)
- **Smooth Animations** - Subtle transitions that don't make you dizzy

---

## 🛠️ Tech Stack

| Technology | Version | Why? |
|------------|---------|------|
| **React** | 19.2.0 | Because we're not writing vanilla JS in 2025 |
| **React Router** | 7.9.6 | Single page, multiple destinations |
| **Axios** | 1.13.2 | Fetch but better |
| **TMDB API** | v3 | 500,000+ movies and counting |
| **CSS3** | - | Good ol' Grid & Flexbox magic |

---

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.js       # Top navigation
│   ├── SearchBar.js    # Search with suggestions
│   ├── GenreSection.js # Horizontal movie rows
│   ├── Card.js         # Movie card component
│   ├── Button.js       # Customizable button
│   ├── Loader.js       # Loading spinner
│   └── ErrorMessage.js # Error display
│
├── pages/              # Route-specific pages
│   ├── Home.js         # Landing page
│   ├── MovieList.js    # Genre-organized movies
│   ├── MovieDetail.js  # Individual movie info
│   ├── SearchResults.js # Search results page
│   └── GenreMovies.js  # Full genre view
│
├── styles/             # Component-specific CSS
├── App.js              # Main routing logic
└── index.js            # Entry point
```

## 💡 Key Highlights

### Code Quality
- ✅ **Clean Architecture** - Component-based structure that scales
- ✅ **React Hooks** - useState, useEffect, useRef, useNavigate - the whole gang
- ✅ **Environment Variables** - API keys hidden where they belong (not in git)
- ✅ **Error Boundaries** - Graceful error handling throughout
- ✅ **Responsive CSS** - Media queries that actually work

### Performance
- ⚡ **Lazy Loading** - Images load as you scroll
- ⚡ **Debounced Search** - 300ms delay to prevent API spam
- ⚡ **Optimized Re-renders** - React best practices followed
- ⚡ **Efficient API Calls** - Promise.all for parallel requests

---

## 🎓 What I Learned

Building this was a journey. Here are the takeaways:
- **API Integration** - Handling real-world external APIs with proper error handling
- **State Management** - Managing complex state across multiple components
- **Routing** - Implementing client-side navigation with React Router
- **UX Design** - Creating intuitive interfaces that users actually want to use
- **Security** - Keeping API keys safe (learned the hard way!)

---

## 🚀 Future Improvements

Because we're never truly done:
- [ ] User authentication for watchlists
- [ ] Movie recommendations algorithm
- [ ] Dark/Light theme toggle
- [ ] Filter by year, rating, language
- [ ] Trailer integration
- [ ] Social sharing features

---

## 🤝 Contributing

Found a bug? Have a feature idea? PRs are welcome!

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - use it, break it, make it better.

---

## 🙏 Acknowledgments

- **TMDB** - For the awesome free API
- **React Team** - For making frontend development bearable
- **Stack Overflow** - For answering questions I didn't even ask
- **Coffee** - The real MVP

---

## 📬 Contact

**Yash Goyal**

- GitHub: [@YashGoyal123](https://github.com/YashGoyal123)
- Repository: [TMDB-API](https://github.com/YashGoyal123/TMDB-API)

---

<div align="center">

**⭐ Star this repo if you found it useful!**

Made with ❤️ and a questionable amount of caffeine

</div>

## 🌐 API Integration

Uses TMDB API endpoints:
- `/movie/popular` - Fetch popular movies
- `/movie/{id}` - Fetch movie details

## 📱 Responsive Design

- **Desktop**: 4-5 column grid
- **Tablet**: 2-3 column grid
- **Mobile**: Single column layout

## Available Scripts

### `npm start`

Runs the app in the development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`

Builds the app for production to the `build` folder

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
