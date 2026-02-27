export interface AIResponse {
  text: string;
  category: 'coding' | 'math' | 'general' | 'app-idea' | 'search' | 'greeting';
}

const codeTemplates: Record<string, string> = {
  python: `\`\`\`python
# Python Example
def hello_world():
    print("Hello, World!")
    return "LEOAI powered code"

# Run the function
hello_world()
\`\`\``,
  javascript: `\`\`\`javascript
// JavaScript Example
function greet(name) {
  return \`Hello, \${name}! Welcome to LEOAI.\`;
}

console.log(greet("User"));
\`\`\``,
  html: `\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My App</title>
</head>
<body>
  <h1>Hello from LEOAI!</h1>
  <p>Your AI-generated page.</p>
</body>
</html>
\`\`\``,
  css: `\`\`\`css
/* Modern CSS Styles */
body {
  background: #0a0a0a;
  color: #00ffff;
  font-family: 'Orbitron', monospace;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
\`\`\``,
  react: `\`\`\`tsx
import React, { useState } from 'react';

interface Props {
  title: string;
}

const MyComponent: React.FC<Props> = ({ title }) => {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1>{title}</h1>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>
    </div>
  );
};

export default MyComponent;
\`\`\``,
  sql: `\`\`\`sql
-- SQL Query Example
SELECT 
  users.name,
  users.email,
  COUNT(orders.id) as total_orders
FROM users
LEFT JOIN orders ON users.id = orders.user_id
WHERE users.created_at > '2024-01-01'
GROUP BY users.id
ORDER BY total_orders DESC
LIMIT 10;
\`\`\``,
};

function detectCategory(input: string): AIResponse['category'] {
  const lower = input.toLowerCase();
  if (/\b(code|program|function|class|variable|loop|array|object|api|debug|error|syntax|compile|run|execute|python|javascript|java|c\+\+|typescript|html|css|sql|react|node)\b/.test(lower)) return 'coding';
  if (/\b(math|calculate|equation|formula|solve|algebra|calculus|geometry|trigonometry|integral|derivative|matrix|vector|probability|statistics|\d+\s*[\+\-\*\/]\s*\d+)\b/.test(lower)) return 'math';
  if (/\b(app|application|build|create|make|develop|design|website|mobile|software|platform|tool|system)\b/.test(lower)) return 'app-idea';
  if (/\b(hello|hi|hey|greet|how are you|what are you|who are you)\b/.test(lower)) return 'greeting';
  if (/\b(search|find|look up|what is|who is|where is|when|why|how|explain|tell me|define)\b/.test(lower)) return 'search';
  return 'general';
}

function solveMath(input: string): string | null {
  const match = input.match(/(\d+(?:\.\d+)?)\s*([\+\-\*\/\^])\s*(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const a = parseFloat(match[1]);
  const op = match[2];
  const b = parseFloat(match[3]);
  let result: number;
  switch (op) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/': result = b !== 0 ? a / b : NaN; break;
    case '^': result = Math.pow(a, b); break;
    default: return null;
  }
  if (isNaN(result)) return `⚠️ Division by zero is undefined.`;
  return `🔢 **Calculation Result:**\n\n${a} ${op} ${b} = **${result}**`;
}

export function generateAIResponse(userInput: string): string {
  const input = userInput.trim();
  const lower = input.toLowerCase();
  const category = detectCategory(input);

  // Greetings
  if (category === 'greeting') {
    return `👋 **Hello! I'm LEOAI** — your advanced AI assistant.\n\nI can help you with:\n- 💻 **Code generation** (Python, JS, React, HTML, CSS, SQL...)\n- 🔢 **Mathematics** (calculations, formulas, equations)\n- 💡 **App ideas** (design, architecture, features)\n- 🔍 **General knowledge** (explanations, definitions, facts)\n- 🛠️ **Problem solving** (debugging, optimization)\n\nWhat would you like to explore today?`;
  }

  // Math calculations
  if (category === 'math') {
    const mathResult = solveMath(input);
    if (mathResult) return mathResult;

    if (/\bpi\b/.test(lower)) return `🔢 **π (Pi)** = 3.14159265358979...\n\nPi is an irrational number representing the ratio of a circle's circumference to its diameter. It appears in many mathematical formulas including:\n- Area of circle: A = πr²\n- Circumference: C = 2πr\n- Euler's identity: e^(iπ) + 1 = 0`;
    if (/\bfibonacci\b/.test(lower)) return `🔢 **Fibonacci Sequence:**\n\n0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144...\n\nEach number is the sum of the two preceding ones. Formula: F(n) = F(n-1) + F(n-2)\n\nApplications: Nature patterns, financial analysis, algorithm design.`;
    if (/\bprime\b/.test(lower)) return `🔢 **Prime Numbers** are numbers greater than 1 that have no divisors other than 1 and themselves.\n\nFirst 20 primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71\n\nThe largest known prime (as of 2024) has over 41 million digits!`;
    return `🔢 **Mathematics Query Detected**\n\nI can help with:\n- Basic arithmetic: type expressions like "5 * 12" or "100 / 4"\n- Algebra, calculus, geometry concepts\n- Statistical analysis\n- Mathematical proofs and theorems\n\nTry asking: "What is 144 / 12?" or "Explain the Pythagorean theorem"`;
  }

  // Coding responses
  if (category === 'coding') {
    for (const [lang, template] of Object.entries(codeTemplates)) {
      if (lower.includes(lang)) {
        return `💻 **${lang.charAt(0).toUpperCase() + lang.slice(1)} Code Example:**\n\n${template}\n\n✅ This is a starter template. Ask me to modify it for your specific use case!`;
      }
    }

    if (/\b(sort|sorting|algorithm)\b/.test(lower)) {
      return `💻 **Sorting Algorithms:**\n\n\`\`\`javascript\n// Quick Sort Implementation\nfunction quickSort(arr) {\n  if (arr.length <= 1) return arr;\n  const pivot = arr[Math.floor(arr.length / 2)];\n  const left = arr.filter(x => x < pivot);\n  const middle = arr.filter(x => x === pivot);\n  const right = arr.filter(x => x > pivot);\n  return [...quickSort(left), ...middle, ...quickSort(right)];\n}\n\nconsole.log(quickSort([3, 6, 8, 10, 1, 2, 1]));\n// Output: [1, 1, 2, 3, 6, 8, 10]\n\`\`\`\n\n**Time Complexity:** O(n log n) average, O(n²) worst case`;
    }

    if (/\b(debug|error|fix|bug)\b/.test(lower)) {
      return `🐛 **Debugging Tips:**\n\n1. **Check the console** — Most errors have descriptive messages\n2. **Use breakpoints** — Pause execution at specific lines\n3. **Log variables** — \`console.log(variable)\` to inspect values\n4. **Isolate the problem** — Comment out code sections\n5. **Read the stack trace** — It shows exactly where the error occurred\n\n**Common Errors:**\n- \`undefined is not a function\` → Check if the method exists\n- \`Cannot read property of null\` → Add null checks\n- \`SyntaxError\` → Check for missing brackets/semicolons`;
    }

    return `💻 **Coding Assistant Ready**\n\nI can generate code in:\n- **Python** — scripts, data science, automation\n- **JavaScript/TypeScript** — web apps, Node.js\n- **React** — components, hooks, state management\n- **HTML/CSS** — layouts, styling, animations\n- **SQL** — queries, joins, aggregations\n- **Java, C++, Go** — system programming\n\nTry: "Write a Python function" or "Show me a React component"`;
  }

  // App idea responses
  if (category === 'app-idea') {
    if (/\b(chat|messaging|communication)\b/.test(lower)) {
      return `💡 **Chat App Architecture:**\n\n**Tech Stack:**\n- Frontend: React + TypeScript\n- Backend: Node.js + Socket.io\n- Database: MongoDB or PostgreSQL\n- Auth: JWT tokens\n\n**Core Features:**\n1. Real-time messaging\n2. User authentication\n3. Message history\n4. File sharing\n5. Read receipts\n6. Push notifications\n\n**Estimated Timeline:** 4-6 weeks for MVP`;
    }
    if (/\b(ecommerce|shop|store|marketplace)\b/.test(lower)) {
      return `💡 **E-Commerce App Blueprint:**\n\n**Essential Features:**\n1. Product catalog with search/filter\n2. Shopping cart & wishlist\n3. Secure checkout (Stripe/PayPal)\n4. Order tracking\n5. User reviews & ratings\n6. Admin dashboard\n\n**Tech Stack:**\n- Next.js + TypeScript\n- PostgreSQL + Prisma\n- Stripe for payments\n- AWS S3 for images\n\n**MVP Timeline:** 8-12 weeks`;
    }
    return `💡 **App Creation Guide:**\n\n**Step 1: Define the Problem**\n- What pain point does it solve?\n- Who is your target user?\n\n**Step 2: Choose Your Stack**\n- Web: React/Next.js + Node.js\n- Mobile: React Native or Flutter\n- Backend: REST API or GraphQL\n\n**Step 3: MVP Features**\n- Core functionality only\n- Clean, intuitive UI\n- Basic authentication\n\n**Step 4: Launch & Iterate**\n- Deploy to Vercel/AWS\n- Gather user feedback\n- Add features incrementally\n\nTell me more about your app idea for a detailed plan!`;
  }

  // Search / general knowledge
  if (category === 'search' || category === 'general') {
    if (/\b(artificial intelligence|ai|machine learning|ml|deep learning)\b/.test(lower)) {
      return `🤖 **Artificial Intelligence Overview:**\n\n**What is AI?**\nAI is the simulation of human intelligence in machines programmed to think and learn.\n\n**Key Branches:**\n- **Machine Learning** — Systems that learn from data\n- **Deep Learning** — Neural networks with multiple layers\n- **NLP** — Understanding human language\n- **Computer Vision** — Interpreting visual data\n- **Robotics** — Physical AI systems\n\n**Current Applications:**\nChatGPT, image recognition, autonomous vehicles, medical diagnosis, recommendation systems\n\n**Future Outlook:** AGI (Artificial General Intelligence) remains the ultimate goal.`;
    }
    if (/\b(blockchain|crypto|bitcoin|ethereum|web3)\b/.test(lower)) {
      return `⛓️ **Blockchain Technology:**\n\n**What is Blockchain?**\nA distributed, immutable ledger that records transactions across a network of computers.\n\n**Key Concepts:**\n- **Decentralization** — No single point of control\n- **Consensus** — Nodes agree on valid transactions\n- **Smart Contracts** — Self-executing code on the blockchain\n- **Cryptography** — Secures all transactions\n\n**Major Platforms:**\n- Bitcoin — Digital currency\n- Ethereum — Smart contract platform\n- Internet Computer (ICP) — Web3 infrastructure\n\n**Use Cases:** Finance, supply chain, voting, NFTs, DeFi`;
    }
    if (/\b(internet computer|icp|dfinity|motoko|canister)\b/.test(lower)) {
      return `🌐 **Internet Computer (ICP):**\n\nThe Internet Computer is a blockchain network developed by DFINITY that enables smart contracts to run at web speed.\n\n**Key Features:**\n- **Canisters** — Smart contracts that can serve web content\n- **Motoko** — Native programming language\n- **Chain Key Cryptography** — Enables fast finality\n- **Reverse Gas Model** — Developers pay for computation\n\n**Advantages:**\n- Fully on-chain web apps\n- No cloud dependency\n- Tamper-proof execution\n- Scalable architecture\n\nThis very app (LEOAI) runs on the Internet Computer!`;
    }

    // Generic knowledge response
    const topic = input.replace(/^(what is|who is|explain|tell me about|define|search for)\s*/i, '').trim();
    return `🔍 **LEOAI Search Result for: "${topic}"**\n\nBased on my knowledge base:\n\n${topic.charAt(0).toUpperCase() + topic.slice(1)} is a topic that spans multiple domains of knowledge. Here's what I can tell you:\n\n**Overview:**\nThis is a complex subject with many facets. I can provide detailed information on specific aspects.\n\n**To get more specific answers, try:**\n- "Explain [topic] in detail"\n- "How does [topic] work?"\n- "Give me examples of [topic]"\n- "What are the applications of [topic]?"\n\n💡 *Note: LEOAI uses a local knowledge base. For real-time web data, please verify with current sources.*`;
  }

  return `🤖 **LEOAI Response:**\n\nI received your query: *"${input}"*\n\nI'm here to help with:\n- 💻 Code generation & debugging\n- 🔢 Mathematical calculations\n- 💡 App design & architecture\n- 🔍 General knowledge & explanations\n- 🛠️ Technical problem solving\n\nCould you rephrase your question or be more specific? I'll give you the best possible answer!`;
}
