import admin from "../../assets/images/admin.png";
import project4 from "../../assets/images/coffee-shop.png";
import project6 from "../../assets/images/crypto.png";
import project7 from "../../assets/images/enginner.png";
import project5 from "../../assets/images/netflix.png";
import project8 from "../../assets/images/newshub.png";
import nextjsApp from "../../assets/images/nextjs-app.png";
import shopco from "../../assets/images/shop-co.png";
import shopping from "../../assets/images/shopping.png";
import softcence from "../../assets/images/softvence-project.png";
import project3 from "../../assets/images/travel.png";
import troscan from "../../assets/images/troscan.png";
import virtual from "../../assets/images/virtual.png";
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
  {
    id: 7,
    title: "Ridge Street",
    img: softcence,
    description: {
      a: "Fully responsive layout.",
      b: "Navbar with smooth scrolling.",
      c: `Hero Banner with CTA.`,
      d: "Loan Products showcase.",
      e: "Lending feature highlights.",
      f: "Customer Reviews section.",
      g: 'Call-to-action "Interested in Working" section.',
      h: "Resource section for blogs/articles.",
      i: "Bottom Banner with CTA.",
      j: "Footer with basic links/info.",
    },
    technology: `React, React Router, Tailwind CSS, Context API, React Icons, React Multi Carousel, React Router DOM`,
    demo: "https://softvence-task-project-bgnd.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/softvence-task-project",
  },
  {
    id: 8,
    title: "Troscan Landing Page",
    img: troscan,
    description: {
      a: "Showcases featured products and offers a gateway to the shop and blog sections.",
      b: "Allows users to browse a collection of products, view details, and add items to the cart.",
      c: `Users can add, update quantities, and remove items from their shopping cart.`,
      d: "Users can save products to a favorite list for quick access.",
      e: "Detailed information about each product.",
      f: "Engaging content and articles to enhance the shopping experience.",
    },
    technology: `Next.js, React 19, Tailwind CSS, Framer Motion, Lucide React, PostCSS,`,
    demo: "https://troscan-clone-app.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/troscan-clone-app",
  },
  {
    id: 9,
    title: "Shopping E-commerce App",
    img: shopping,
    description: {
      a: "Showcases featured products and offers a gateway to the shop and blog sections.",
      b: "Allows users to browse a collection of products, view details, and add items to the cart.",
      c: `Users can add, update quantities, and remove items from their shopping cart.`,
      d: "Users can save products to a favorite list for quick access.",
      e: "Detailed information about each product.",
      f: "Engaging content and articles to enhance the shopping experience.",
    },
    technology: `React, React Router, Tailwind CSS, Context API, React Icons, React Multi Carousel, React Router DOM`,
    demo: "https://shopping-app-blue-one.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/shopping-app",
  },
  {
    id: 10,
    title: "Virtual Landing Page",
    img: virtual,
    description: {
      a: "Styled with TailwindCSS.",
      b: "Built with React Router DOM.",
      c: `Responsive Design – Works seamlessly on mobile, tablet, and desktop.`,
      d: "Reusable Components – Built with React Icons and modular structure.",
      e: "Using Axios for fetching external data.",
      f: "ESLint + Prettier setup for clean and consistent code.",
    },
    technology: `React, React Router, Tailwind CSS, Context API, React Icons, React Router DOM`,
    demo: "https://virtual-app-xi.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/virtual-app",
  },
  {
    id: 11,
    title: "Travel App",
    img: project3,
    description: {
      a: "A clean and responsive navigation bar that allows users to easily navigate through different sections of the app.",
      b: "A captivating hero section that grabs the attention of users with stunning visuals and an inspiring travel call-to-action.",
      c: "A curated list of travel places presented in an engaging and user-friendly format, making it easy for users to discover popular travel spots.",
      d: "A footer with essential information and links for quick access to social media, contact information, and more.",
    },
    technology: `React, React Router, Tailwind CSS, Context API, React Icons.`,
    demo: "https://travel-gilt-two.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/travel",
  },
  {
    id: 12,
    title: "Coffee Shop App",
    img: project4,
    description: {
      a: "Sign in with Google using Firebase Authentication.",
      b: "View a range of coffee products with descriptions, pricing, and details.",
      c: "Add products to a cart, manage quantities, and view a total price summary.",
      d: "Optimized for mobile and desktop use, ensuring accessibility across devices.",
      e: "Implemented with React Router, including Scroll Restoration and a Not Found page for undefined routes.",
    },
    technology: `React, React Router, Tailwind CSS, Context API, React Icons.`,
    demo: "https://coffeeshopbd.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/coffee-shopbd",
  },
  {
    id: 13,
    title: "Netflix Clone App",
    img: project5,
    description: {
      a: "Firebase Authentication for seamless sign-up and login.",
      b: "Firestore Database to store user information",
      c: `Categories like "Popular on Netflix," "Blockbuster Movies," "Only on Netflix," etc., displayed as horizontal carousels.`,
      d: "Dedicated page to play movie trailers embedded via YouTube. and Displays information about the video, such as release date, name, and type.",
      e: "Fully responsive across all devices, ensuring a consistent user experience.",
    },
    technology: `React, React Router, Tailwind CSS, Fetch API, Context API.`,
    demo: "https://netflix-clone-pi-murex.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/netflix-clone",
  },

  {
    id: 14,
    title: "Engineer Hiring App",
    img: project7,
    description: {
      a: "Find Engineers by Specialty: Browse engineers categorized by their field of expertise.",
      b: "Engineer Details: View profiles of engineers with detailed information and availability.",
      c: `Booking System: Users can navigate to a booking page for each engineer.`,
      d: "Responsive Design: Fully optimized for desktop and mobile devices.",
      e: "Dynamic Filtering: Filter engineers by specialty dynamically.",
    },
    technology: `React, React Router, Tailwind CSS, Fetch API, Context API.`,
    demo: "https://engineers-hiring-bd.vercel.app/",
    sourceCode: "https://github.com/sksonjoykumar/engineers-hiring",
  },
];
