# 🧩 Frontend Test Assignment — Page Selector Component

This project is a **Vite + React** implementation of the “Page Selector” component based on the provided Figma design.  
It demonstrates **pixel-perfect UI replication**, **clean modular structure**, and **functional interactivity** using **plain CSS and React Hooks**.

---

## 🚀 Live Demo

🔗 **View Live:** [https://arpitmoliya.github.io/Ellty-First-test-assignment/](https://arpitmoliya.github.io/Ellty-First-test-assignment/)

---

## 📋 Overview

This component replicates a card interface with:

- A **Select All** checkbox
- A list of **individual page checkboxes**
- A **Done** button  
- Responsive layout and accessible behavior

When you click **Done**, it displays the selected pages (demo behavior).

---

## 🧠 Features

✅ Pixel-perfect recreation from Figma  
✅ Modular, component-based React structure  
✅ Accessible checkboxes (`<input type="checkbox">`)  
✅ Uses **Vite** for fast development and build  
✅ Plain CSS — no external UI libraries  
✅ Hosted free on **GitHub Pages**

---

## 🏗️ Tech Stack

| Layer | Technology |
|--------|-------------|
| Framework | React (Vite) |
| Language | JavaScript (ES6+) |
| Styling | Plain CSS per component |
| Bundler | Vite |
| Hosting | GitHub Pages |

---

## 📂 Folder Structure

```shell
src/
  index.jsx
  App.jsx
  styles.css
  components/
    Button/
      Button.js
      Button.css
    Checkbox/
      Checkbox.js
      Checkbox.css
    PageSelector/
      PageSelector.js
      PageSelector.css
vite.config.js
package.json
```

---

## 🧱 Components Overview

- 🔲 Checkbox
	•	Built using a native <input type="checkbox">
	•	Custom-styled square checkbox with blue fill and white checkmark
	•	Fully keyboard and screen-reader accessible

- 🟡 Button
	•	Simple reusable button styled with yellow background
	•	Subtle hover and active effects

- 📦 PageSelector
	•	Handles state management for Select All and individual pages
	•	Displays all page options and Done button
	•	Shows alert with selected pages (for demo)

- 🧾 Code Conventions
	•	Functional React components only
	•	Each component has its own CSS file
	•	Uses React Hooks (useState, useEffect)
	•	Accessible and responsive HTML structure
	•	Follows clean and readable code patterns
