# 🌟 Daily Motivation - Quote of the Day

A simple and elegant web app that displays a **motivational quote of the day**. Built using **HTML, CSS, and JavaScript**, it fetches random quotes from a free API and lets users **copy** or **share** quotes directly on X (formerly Twitter).

---

## 🚀 Features

* 📖 **Fetch Random Quotes** – Uses [FreeAPI Quotes API](https://api.freeapi.app) to display motivational quotes.
* ✨ **New Quote Button** – Generates a new random quote instantly.
* 📋 **Copy to Clipboard** – Allows copying the quote text with one click.
* 🐦 **Share on X** – Easily share quotes on X/Twitter.
* 🎨 **Responsive UI** – Works seamlessly on desktop and mobile devices.

---

## 🛠️ Tech Stack

* **HTML5** – Structure of the web app.
* **CSS3** – Styling and responsive design.
* **JavaScript (Vanilla JS)** – Fetching data, DOM manipulation, and interactivity.
* **FreeAPI Quotes API** – Source of quotes.

---

## 📂 Project Structure

```
daily-motivation/
│── index.html      # Main HTML file  
│── styles.css      # Styling file  
│── script.js       # JavaScript logic  
│── paste.png       # Copy icon  
│── tick.png        # Success (copied) icon  
```

---

## ⚙️ Setup & Usage

1. Clone this repository:

   ```bash
   git clone https://github.com/your-username/daily-motivation.git
   cd daily-motivation
   ```

2. Open `index.html` in your browser.

3. Click **New Quote** to fetch fresh motivational quotes.

4. Use the **Copy** button to copy quotes or **Share on X** to post directly.

---

## 📸 Demo Preview

![DEMO IMAGE](image.png)

---

## 🌍 API Reference

This project uses the [FreeAPI Quotes API](https://api.freeapi.app).

**Endpoint used:**

```http
GET https://api.freeapi.app/api/v1/public/quotes/quote/random
```

**Sample Response:**

```json
{
  "statusCode": 200,
  "data": {
    "content": "The best way to predict the future is to invent it.",
    "author": "Alan Kay"
  }
}
```

---

## 🔮 Future Improvements

* Add categories of quotes (inspirational, life, success).
* Dark/Light theme toggle.
* Save favorite quotes locally.
* Add social sharing for LinkedIn/WhatsApp.

---

## 🤝 Contributing

Contributions are welcome!

* Fork the repo
* Create a new branch (`feature-new`)
* Commit your changes
* Push and create a PR

---