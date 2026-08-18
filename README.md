# 💱 Currency Converter

A modern and responsive **Currency Converter** built with **React.js**. The application allows users to convert an amount from one currency to another using up-to-date exchange-rate data.

The project focuses on reusable React components, custom hooks, dynamic currency selection, and a clean responsive UI.

## 🚀 Live Demo

🔗 **Live Demo:** https://currency-converter-eight-gules-22.vercel.app/

## 📸 Preview

<!-- Add your project screenshot here -->

![Currency Converter Preview](./preview.png)

## ✨ Features

* 💱 Convert between multiple currencies
* 🌍 Supports different international currencies
* 🔄 Dynamic exchange-rate conversion
* 🎯 Select source and target currencies
* 🔢 Enter a custom amount
* ⚡ Real-time conversion
* 📱 Fully responsive design
* ♻️ Reusable React components
* 🪝 Custom React hook for fetching currency data
* 🎨 Clean and modern UI
* 🚀 Fast development and build using Vite

## 🛠️ Tech Stack

| Technology      | Purpose                        |
| --------------- | ------------------------------ |
| ⚛️ React.js     | Frontend UI                    |
| ⚡ Vite          | Development & build tool       |
| 🎨 Tailwind CSS | Styling                        |
| 🟨 JavaScript   | Application logic              |
| 🌐 Currency API | Exchange-rate data             |
| 🪝 React Hooks  | State and lifecycle management |

## 📂 Project Structure

```text
currency-converter/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── InputBox.jsx
│   │
│   ├── hooks/
│   │   └── useCurrencyInfo.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ How It Works

The application follows a simple conversion flow:

```text
User enters amount
        ↓
Select source currency
        ↓
Select target currency
        ↓
Fetch exchange rate
        ↓
Calculate converted amount
        ↓
Display result
```

The conversion logic can be represented as:

```text
Converted Amount = Amount × Exchange Rate
```

For example:

```text
100 USD × USD→INR Rate = INR Amount
```

## 🧩 Main Components

### `InputBox`

A reusable component responsible for:

* Amount input
* Currency selection
* Currency options
* Disabled states
* Dynamic labels
* Reusable styling

Example props:

```jsx
<InputBox
  label="From"
  amount={amount}
  onAmountChange={setAmount}
  onCurrencyChange={setFrom}
  currencyOptions={options}
  selectCurrency={from}
/>
```

### `useCurrencyInfo`

A custom React hook used to retrieve currency information and exchange-rate data.

This keeps API/data-fetching logic separate from the UI components.

## 🔧 Installation

### 1. Clone the repository

```bash
git clone https://github.com/prakashpandey95069/currencyConvertor.git
```

### 2. Navigate to the project

```bash
cd currencyConvertor
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## 📦 Available Scripts

```bash
npm run dev
```


Previews the production build locally.

## 🧠 React Concepts Used

This project helped implement several important React concepts:

* `useState`
* `useEffect`
* `useId`
* Custom Hooks
* Props
* Controlled Components
* Component Reusability
* Conditional Rendering
* API Integration
* Dynamic Select Options
* Event Handling

## 📱 Responsive Design

The application is designed to work across:

* 💻 Desktop
* 💻 Laptop
* 📱 Mobile
* 📲 Tablet

## 🔮 Future Improvements

Possible improvements for future versions:

* [ ] Add currency swap button
* [ ] Add conversion history
* [ ] Add cryptocurrency support
* [ ] Add historical exchange-rate charts
* [ ] Add dark/light mode
* [ ] Add loading indicators
* [ ] Add error handling for API failures
* [ ] Add offline fallback
* [ ] Add more detailed currency information
* [ ] Improve accessibility

## 👨‍💻 Author

### Prakash Pandey

B.Tech CSE Student | Full-Stack Developer

**Tech Interests:**
React.js • Node.js • Express.js • MongoDB • Java • DSA • AI/ML

## ⭐ Support

If you found this project useful, consider giving the repository a ⭐ on GitHub.

---

### 📄 License

This project is created for learning and educational purposes.
