# Personal Portfolio Website

## Overview

This project is a personal portfolio website created as part of the Web Application Programming coursework at ECPI University. The website showcases skills, projects, and contact information through the use of HTML, CSS, and JavaScript to create an interactive user experience.

## Author

**Leighton Jackson**

## Technologies Used

- HTML5
- CSS3
- JavaScript
- GitHub Pages

## Features

The portfolio includes the following features:

- Responsive navigation menu
- About Me section
- Projects section
- Contact form
- Dark Mode toggle
- Skills list generated with JavaScript
- Featured Content section
- Dynamic DOM manipulation
- Timed notifications using `setTimeout()`
- Form validation and interactive feedback
- Welcome modal window
- Dark Mode preference persistence using `localStorage`
- Tooltips for user guidance

## Learning Objectives

This project demonstrates:

- DOM manipulation
- Event handling
- JavaScript control flow
- Functions and arrays
- Local storage management
- User interface enhancements
- GitHub Pages deployment

## Dynamic Project Management

This portfolio uses JavaScript objects and arrays to
organize and display project information.

Each project object contains:

- Project title
- Project summary
- Project image
- GitHub repository link

JavaScript uses DOM manipulation to create the project
cards automatically when the webpage loads.

## Browser Storage

The website uses sessionStorage to temporarily save
project information during the browser session.

JSON.stringify() converts the project array into a
string before storing it.

JSON.parse() converts the saved information back into
JavaScript objects.

The website also uses localStorage to remember the
user's Dark Mode preference between visits.

## Dependencies

This project does not require any external JavaScript
libraries or frameworks.

The website uses:

- HTML5
- CSS3
- JavaScript
- Browser DOM API
- sessionStorage
- localStorage

An internet connection is needed to load the
Unsplash project images.

The portfolio is hosted through GitHub Pages.

## Project Structure

```
portfolio-project/
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Website

The project is hosted using GitHub Pages and can be accessed through the repository's published site.

## Future Improvements

- Add additional projects
- Improve mobile responsiveness
- Add project screenshots
- Implement form submission with a back-end service
- Add animations and accessibility enhancements
