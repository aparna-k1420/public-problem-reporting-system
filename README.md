# CivicTrack — Public Problem Reporting and Tracking System

A responsive front-end website built with **HTML, CSS and vanilla JavaScript**. It lets a community member submit a public issue and view/search/filter the report list.

## Run it in Visual Studio Code

1. Download and extract `public_problem_reporting_system.zip`.
2. Open VS Code.
3. Select **File → Open Folder** and choose the extracted `public_problem_reporting_system` folder.
4. Open `index.html`.
5. Run it using the **Live Server** extension (recommended):
   - Open Extensions in VS Code.
   - Search for **Live Server** and install it.
   - Right-click `index.html` and choose **Open with Live Server**.
6. You can also open `index.html` directly in a browser, but Live Server is recommended while developing.

## Project structure

```text
public_problem_reporting_system/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Features

- Responsive landing page and navigation.
- Report form with required-field and email validation.
- Categories for roads, water, lighting, sanitation, drainage, safety and other issues.
- Automatic unique tracking IDs (for example, `CT-1025`).
- Report list with search, category filter and status filter.
- Summary counters for submitted, in-progress and resolved reports.
- Three sample reports to demonstrate the tracking feed.
- New reports are saved in browser `localStorage`, so they remain after refreshing the same browser.

## Important project limitation

This is a **front-end demonstration**, not a production multi-user system. Reports are stored only in the current browser on the current device. The form does not send data to a government office or server, and status changes are not synchronized between users. For a real deployment, connect it to a backend (for example, Node.js/Express with a database) and add authentication, an authorized staff dashboard, server-side validation, privacy controls and secure file uploads if needed.

## Customization

- Change page content in `index.html`.
- Change colors, spacing and responsive layout in `styles.css`.
- Change report behavior, sample data and filters in `script.js`.

## Suggested project title

**Public Problem Reporting and Tracking System (CivicTrack)**
