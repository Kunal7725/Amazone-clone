# Deployment Guide

## GitHub Pages Deployment

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Amazon clone project"
   git branch -M main
   git remote add origin https://github.com/yourusername/amazon-clone.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository settings
   - Scroll to "Pages" section
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click Save

3. **Access your site:**
   - Your site will be available at: `https://yourusername.github.io/amazon-clone`

## Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/amazon-clone.git
   cd amazon-clone
   ```

2. **Open in browser:**
   - Simply open `index.html` in your web browser
   - Or use a local server like Live Server extension in VS Code

## File Structure

```
amazon-clone/
├── index.html          # Main HTML file
├── style.css           # Main stylesheet
├── images/             # All project images
│   ├── amazon_logo.png
│   ├── Hero-img.jpg
│   └── *.jpg          # Product images
├── README.md
├── DEPLOYMENT.md
└── .gitignore
```