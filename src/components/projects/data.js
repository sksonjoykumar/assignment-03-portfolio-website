import admin from "../../assets/images/admin.png";
import project6 from "../../assets/images/crypto.png";
import project8 from "../../assets/images/newshub.png";
import nextjsApp from "../../assets/images/nextjs-app.png";
import shopco from "../../assets/images/shop-co.png";
import project2 from "../../assets/images/writing.png";

export const data = [
  {
    id: 1,
    title: "E-commerce App",
    img: nextjsApp,
    description: {
      a: "Secure login/register with Clerk, and User profile & account management.",
      b: "Browse featured products and collections, and Product detail pages with image galleries.",
      c: "Optimized product filtering, and Category & collection-based navigation.",
      d: "Add/remove items dynamically, and Cart state persisted across sessions.",
      e: "Seamless checkout experience, Integrated with Stripe for secure payments.",
      f: "Product images optimized with Next Cloudinary.",
    },
    technology:
      "Next.js, TypeScript,MongoDB + Mongoose, Clerk,Stripe,TailwindCSS, Radix UI, ShadCN components, Lucide Icons, Zustand, Next Cloudinary, React Multi Carousel, Embla Carousel",
    demo: "https://buying-ecommerce-app.vercel.app/",

    sourceCode:
      "https://github.com/sksonjoykumar/nextjs-fullstack-ecommerce-app/tree/main/client",
  },
  {
    id: 2,
    title: "Admin Dashboard E-commerce",
    img: admin,
    description: {
      a: "Secure login with Clerk, and Role-based access.",
      b: "Create, edit, delete products, and Image uploads with Cloudinary, Form validation with React Hook Form + Zod.",
      c: `CRUD operations for product collections, Link products to collections dynamically.`,
      d: "View customer profiles, and Manage customer data securely",
      e: "View and update orders, and Track status & history.",
      f: "Sales reports with Recharts. Tables built with TanStack Table, and Toast notifications for instant feedback.",
    },
    technology:
      "Next.js, TypeScript,MongoDB + Mongoose, Clerk,Stripe,TailwindCSS, ShadCN components, Lucide Icons, Next Cloudinary.",
    demo: "https://admin-buying-ecommerce-app.vercel.app/",

    sourceCode:
      "https://github.com/sksonjoykumar/nextjs-fullstack-ecommerce-app/tree/main/admin",
  },
  {
    id: 3,
    title: "CryptoTracker App",
    img: project6,
    description: {
      a: "Manages global state for cryptocurrency data, including coins, loading, errors, pagination, and search functionality.",
      b: "Uses the fetchData utility to fetch data from the CoinGecko API.",
      c: `Displays detailed information about a selected cryptocurrency.`,
      d: "Fetches and displays coin details and market charts for selected cryptocurrencies.",
      e: "Includes a description and a line chart showing market trends.",
    },
    technology: `React, React Router, React Chart.js, Tailwind CSS, Dark Mode support, Fetch API, React Spinners, React Toastify`,
    demo: "https://crypto-tracker-app-snowy.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/crypto-app",
  },
  {
    id: 4,
    title: "E-commerce App",
    img: shopco,
    type: "E-commerce",
    description: {
      a: "Users can browse all the pages and search product easily.",
      b: "Users can add items to their cart, adjust quantities, and manage their orders efficiently.",
      c: "Registered users can manage their profiles, track orders, and save favorite products for later.",
      d: "A login and sign-up form for user authentication, ensuring secure access to personal accounts.",
      e: "Dynamic product pages with detailed information on each item.",
      f: "Product Details Detailed information about each product, with the ability to add to the cart or favorites.",
    },
    technology: `React, React Router,Tailwind CSS, React Toastify, React Slider, React-multi-carousel`,
    demo: "https://shop-co-app-mauve.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/shop-co",
  },
  {
    id: 5,
    title: "NewsHub App",
    img: project8,
    description: {
      a: "Dynamic Navigation: Explore news categories like USA, World, Politics, Business, Tech, Entertainment, Travel, and Sports.",
      b: "Context API Integration: Manages global state for news data, loading indicators, and error handling.",
      c: `Pagination: Provides intuitive controls for browsing large datasets efficiently.`,
      d: "Theming: Includes light and dark modes for better user experience.",
      e: "Toast Notifications: Alerts users to errors or important updates.",
    },
    technology: `React, React Router, Tailwind CSS, Fetch API, Context API, React Spinners, React Toastify`,
    demo: "https://world-news-hub.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/newsHub.git",
  },
  {
    id: 6,
    title: "Blog App",
    img: project2,
    description: {
      a: "Secure sign-up and sign-in functionality using Firebase authentication.",
      b: "Users can create, update, and delete blogs. Each blog is associated with specific categories and tags.",
      c: "Firebase Firestore is used to store and retrieve blog data in real time, providing immediate updates as content is added or removed.",
      d: "Users can explore blogs based on categories and tags for an organized reading experience.",
      e: "Manages the application’s state, handling authentication, blog data, and more.",
    },
    technology: `React, React Router, Tailwind CSS, Firebase, Context API, React Loader Spinner, Firebase Firestore`,
    demo: "https://react-blog-51950.web.app/",
    sourceCode: "https://github.com/sksonjoykumar/blog-app",
  },
];
