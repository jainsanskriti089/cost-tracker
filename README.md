# 💰 Cost Tracker

> **A personal finance dashboard built to help students and young professionals develop smarter spending habits through intuitive expense tracking and insightful visualizations.**

Cost Tracker is a full-stack web application that helps users monitor their expenses, categorize spending, and visualize financial trends over time. Originally built to solve my own budgeting challenges as I transitioned into independent living during college, the application provides a centralized platform for tracking purchases and understanding where money is being spent.

Rather than relying on spreadsheets or manual budgeting, Cost Tracker makes it easy to log expenses, monitor spending habits, and identify opportunities to save.

---

## ✨ Features

- 💵 Log expenses with amount, category, and description
- 📊 Interactive dashboard for spending insights
- 📈 Visualize spending across categories
- 🔐 Secure user authentication
- ☁️ Cloud-backed storage using Supabase
- 📱 Responsive interface accessible across devices
- 🗂️ Organize expenses for long-term budgeting

---

## 🏗️ Architecture

```text
                User
                  │
                  ▼
          Next.js Frontend
                  │
                  ▼
        Authentication (Supabase Auth)
                  │
                  ▼
          Supabase PostgreSQL
                  │
                  ▼
      Expense Analytics Dashboard
```

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| Frontend | Next.js, React |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Authentication | Supabase Auth |
| Styling | CSS / Tailwind CSS |
| Deployment | Vercel |

---

## 📸 Dashboard

The dashboard provides users with an at-a-glance overview of their finances, allowing them to:

- View recent transactions
- Monitor spending by category
- Identify high-expense areas
- Track financial habits over time

Visualizations make it easier to understand spending behavior than traditional spreadsheets.

---

## ⚙️ Getting Started

### Prerequisites

- Node.js 18+
- npm
- Supabase project

### Installation

```bash
git clone https://github.com/jainsanskriti089/cost-tracker.git

cd cost-tracker

npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

Run locally:

```bash
npm run dev
```

The application will be available at:

```
http://localhost:3000
```

---

## 💡 Why I Built This

As I entered college and began managing my own finances, I quickly realized that my day-to-day spending was much higher than I expected. Existing budgeting tools either felt overly complex or required too much manual effort, so I built Cost Tracker as a lightweight alternative tailored to my own needs.

The project not only helped me become more aware of my spending habits but also served as an opportunity to deepen my experience with full-stack web development using Next.js and Supabase.

---

## 🚀 Future Improvements

### 🤖 AI Financial Coach

Develop an AI-powered financial assistant capable of:

- Analyzing recurring spending patterns
- Suggesting personalized budgeting strategies
- Recommending monthly savings goals
- Sending reminders when approaching spending limits
- Providing weekly or monthly financial summaries

Instead of simply displaying data, the assistant will help users understand **why** they're spending the way they are and offer actionable recommendations for improving their financial habits.

---

### 🍎 Apple Wallet Integration

Integrate with Apple Wallet (or other financial APIs) to automatically import purchases as they occur, reducing the need for manual expense entry and providing a more seamless budgeting experience.

Potential capabilities include:

- Automatic transaction synchronization
- Real-time expense tracking
- Merchant categorization
- Spending notifications
- Automatic budget updates

---

### 📈 Additional Planned Features

- Recurring expense detection
- Monthly budget goals
- Investment tracking
- Subscription monitoring
- Receipt uploads

---

## 📂 Project Structure

```text
cost-tracker/
├── app/
├── components/
├── lib/
├── public/
├── styles/
├── supabase/
├── utils/
└── README.md
```

---

## 📚 What I Learned

Through this project, I gained experience with:

- Building full-stack applications using Next.js
- Implementing secure authentication with Supabase
- Designing relational database schemas
- Managing user-specific data securely
- Building responsive dashboards
- Developing data-driven user experiences
- Planning AI-powered product enhancements

---

## 📈 Impact

Although originally built as a personal project, Cost Tracker demonstrates how software can solve everyday problems through thoughtful design and modern web technologies.

By combining secure authentication, cloud-based storage, and data visualization, the application transforms raw financial data into meaningful insights that help users make more informed spending decisions.

---

## 🔮 Vision

The long-term vision for Cost Tracker is to evolve from a simple expense tracker into an intelligent personal finance platform.

Rather than only recording transactions, the application will proactively help users build healthier financial habits through AI-driven insights, automated transaction imports, and personalized financial coaching.
