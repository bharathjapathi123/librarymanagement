# Library Management

## Overview

Library Management is a simple and interactive web application that enables users to search for books by title. The application retrieves book information from an external API and displays the results dynamically, including book cover images and author names.

## Features

* Search books by title
* Fetch data from a REST API
* Display book cover images
* Show author information
* Loading spinner during API requests
* Responsive layout using Bootstrap
* User-friendly interface

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript (ES6)
* Bootstrap 4

### API

* CCBP Book Store API

## Project Structure

```
library-management/
│
├── index.html
├── librarymanagement.css
├── librarymanagement.js
└── README.md
```

## How It Works

1. User enters a book title in the search bar.
2. Presses the Enter key.
3. The application sends a GET request to the Book Store API.
4. A loading spinner is displayed while data is being fetched.
5. Search results are rendered dynamically.
6. Each result displays:

   * Book Cover Image
   * Author Name

## API Endpoint

```
https://apis.ccbp.in/book-store?title=<book_name>
```

Example:

```
https://apis.ccbp.in/book-store?title=harry%20potter
```

## Key Functionalities

### Search Books

Users can search books by entering a title and pressing Enter.

### Dynamic Content Rendering

Book results are created dynamically using JavaScript DOM manipulation.

### Loading Indicator

A spinner is displayed while waiting for API data to improve user experience.

## Future Enhancements

* Display book titles along with authors
* Add pagination for large result sets
* Show book descriptions
* Add sorting and filtering options
* Implement favorites/bookmarks feature
* Improve mobile responsiveness

## Learning Outcomes

Through this project, I learned:

* Working with APIs using Fetch API
* Handling asynchronous JavaScript operations
* DOM manipulation
* Event handling
* Bootstrap responsive layouts
* Dynamic rendering of data


