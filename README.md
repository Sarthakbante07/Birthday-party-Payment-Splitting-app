## Live Project - 
https://moneysplitingapp.netlify.app/

# 🎉 Birthday Payment Splitter

A smart and simple **JavaScript-based payment splitter** that helps a group of friends calculate **who owes whom and how much** after a birthday celebration.  
The best part? The **birthday person doesn’t pay** — because it’s their day! 🎂

---

## 🌟 Project Overview

This project calculates how to fairly split the total expenses among a group of friends for a birthday event.  
Each person may have contributed a different amount (cake, gifts, decorations, etc.), and this app determines the **exact amount each person needs to pay or receive** so that everyone spends equally — except the birthday person.

---

## 🧠 Core Concept

The **core logic** is based on the idea of balancing everyone’s share:

1. Take the total number of friends.
2. Enter each friend’s name and specify who’s the **birthday person**.
3. Enter how much each friend has spent.
4. The app automatically calculates:
   - The total amount spent.
   - The fair share for everyone (excluding the birthday person).
   - Who owes money and who should receive money.
5. Finally, it displays **clear payment instructions** like:  
   > Sneha pays ₹133.33 to Amit

---

## ⚙️ Core Logic Breakdown

| Step | Description |
|------|--------------|
| **1. Input** | Collect member names, birthday person, and each member’s expense. |
| **2. Total Calculation** | Add up all expenses. |
| **3. Equal Share** | Divide the total among all members except the birthday person. |
| **4. Balance Calculation** | For each non-birthday member: `balance = amountPerPerson - amountSpent` |
| **5. Payment Matching** | Match payers (positive balance) and receivers (negative balance) until all balances reach zero. |
| **6. Display Results** | Dynamically show who pays whom and how much. |

---

### 🧩 Example Calculation

#### Input:
| Member | Spent |
|---------|--------|
| Amit | ₹500 |
| Rohit | ₹300 |
| Priya (Birthday Girl) | ₹0 |
| Sneha | ₹200 |

#### Output:
Total Amount = ₹1000
Each non-birthday member should pay ₹333.33

Rohit pays ₹33.33 to Amit
Sneha pays ₹133.33 to Amit


---

## 💻 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **HTML5** | Structure of the webpage |
| **CSS3 + Tailwind CSS** | Styling and responsiveness |
| **JavaScript (ES6)** | Main logic and DOM manipulation |
| **No Backend / Database** | 100% frontend logic for simplicity |

---

## 🎨 UI Features

- Elegant, **modern UI** using TailwindCSS  
- **Dynamic form generation** — input fields appear automatically when you enter number of members  
- **Real-time calculations** handled completely in JavaScript  
- **Responsive layout** (works on mobile and desktop)  
- **Colorful gradient background** and smooth button animations  

---

## 🚀 How to Run Locally

1. Download or clone the repository:
   ```bash
   git clone https://github.com/yourusername/birthday-payment-splitter.git

2. Open the folder:
    ```bash
   cd birthday-payment-splitter

Open index.html in your browser (no server required).

Enter:

Number of people

Names of each member

Birthday person’s name

Expenses for each member (via prompt)

See instant results of who owes whom. 💰

     ```bash

      User Input
         ↓
      Collect Names & Expenses
         ↓
      Calculate Total + Equal Share
         ↓
      Compute Balances
         ↓
      Match Payers & Receivers
         ↓
      Display Results (Who Pays Whom)

🧠 What I Learned

Applying real-world logic using JavaScript loops, arrays, and objects

DOM manipulation (creating inputs dynamically)

Handling user inputs and validation

Using TailwindCSS for fast UI development

Structuring a project for clarity and scalability

💬 Future Improvements

Add a backend using Node.js + Express

Store history using localStorage or MongoDB

Add editable expense inputs instead of prompts

Allow download of payment summary as PDF

👨‍💻 Author

Developed by: Sarthak Bante
🎓 CSE Student | 💡 Passionate about Web Development | 🚀 Aspiring Software Engineer


