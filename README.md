# Client Management Dashboard

A full-featured client management app built with **React 18**, **React Router v6**, **Axios**, and **localStorage** — demonstrating real-world React skills for professional portfolios.

🐙 **GitHub:** [github.com/ichraf-jarroudi](https://github.com/ichraf-jarroudi)  
🌐 **Portfolio:** [portfolio-react-ymfb.vercel.app](https://portfolio-react-ymfb.vercel.app)  
🚀 **Live Demo:** [client-dashboard-tawny-mu.vercel.app](https://client-dashboard-tawny-mu.vercel.app)

---

## Screenshots

### Dashboard — Client list with search, sort & pagination
![Dashboard](screenshots/dashboard.png)

### Add / Edit Client — Form with validation
![Add Client](screenshots/add-edit.png)

### Favorites — Star clients, persisted in localStorage
![Favorites](screenshots/favorites.png)

### About page — Tech stack & React concepts
![About](screenshots/about.png)

---

## Features

| Feature | Description |
|---|---|
| ➕ **Add Client** | Create new clients saved in localStorage |
| ✏️ **Edit Client** | Update any client's information |
| 🗑️ **Delete Client** | Remove clients with one click |
| 🔍 **Search** | Real-time filter by name, email or company |
| ⭐ **Favorites** | Star clients — persisted across sessions |
| 🔀 **Sort** | Sort by name, company or city |
| 📑 **Pagination** | 5 clients per page |
| 📄 **Export CSV** | Download filtered list as CSV |
| 🌙 **Dark / Light mode** | Toggle theme |
| 🗺️ **Routing** | `/dashboard` `/clients` `/about` |

---

## Tech Stack

- **React 18** — functional components, hooks
- **React Router v6** — client-side navigation, `NavLink`, `Routes`
- **Axios** — HTTP GET from [JSONPlaceholder API](https://jsonplaceholder.typicode.com/users)
- **localStorage** — persist favorites and custom clients
- **CSS custom** — dark theme, grid layout, responsive

---

## React Concepts Demonstrated

```js
useState      // clients, search, favorites, pagination, modal
useEffect     // fetch API on mount, sync localStorage
Props         // Dashboard → ClientList → ClientCard
Events        // onClick, onChange, form submit + validation
React Router  // BrowserRouter, Routes, Route, NavLink
Conditional   // loading spinner, empty state, modal overlay
Array methods // .filter() .sort() .slice() .map()
localStorage  // JSON.stringify / JSON.parse for persistence
```

---

## Getting Started

```bash
git clone https://github.com/ichraf-jarroudi/client-dashboard.git
cd client-dashboard
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── App.js                  ← Router + layout
├── App.css                 ← All styles (dark theme)
├── components/
│   ├── Navbar.js           ← Navigation with NavLink
│   ├── SearchBar.js        ← Controlled input with clear button
│   ├── ClientCard.js       ← Card with ⭐ fav + edit/delete
│   ├── ClientList.js       ← Grid of cards + loading state
│   └── ClientForm.js       ← Add/Edit form with validation
└── pages/
    ├── Dashboard.js        ← Full CRUD + search + sort + CSV
    ├── Clients.js          ← Browse & filter view
    ├── ClientDetail.js     ← Modal with full client info
    └── About.js            ← Tech stack & features
```

---

## API

```
GET https://jsonplaceholder.typicode.com/users
```

Custom clients added by the user are saved to **localStorage** and merged with API data on next load.

---

## Author

**Ichraf Jarroudi** — Odoo & Web Developer  
📧 ichrafjarroudi9@gmail.com  
🔗 [linkedin.com/in/jarroudi-ichraf-057957246](https://www.linkedin.com/in/jarroudi-ichraf-057957246)

---

## 📸 How to add screenshots

1. Run `npm start` → open `http://localhost:3000`
2. Take a screenshot of each page with your screenshot tool
3. Save files in `screenshots/` folder at the root of the project:
   - `screenshots/dashboard.png`
   - `screenshots/add-edit.png`
   - `screenshots/favorites.png`
   - `screenshots/about.png`
4. `git add . && git commit -m "Add screenshots" && git push` — images appear automatically

---

## 📣 LinkedIn Post (copy-paste ready)

```
🚀 I just built a Client Management Dashboard using React!

Features:
✅ Add / Edit / Delete clients
✅ Real-time search & sort
✅ Favorites with localStorage persistence
✅ REST API with Axios (JSONPlaceholder)
✅ React Router — /dashboard /clients /about
✅ CSV export + pagination
✅ Dark / Light mode toggle

Built entirely from scratch — no UI library, custom CSS only.

🔗 GitHub: github.com/ichraf-jarroudi/client-dashboard
🌐 Portfolio: portfolio-react-ymfb.vercel.app

#React #JavaScript #WebDevelopment #OpenToWork #FrontendDeveloper
```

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
