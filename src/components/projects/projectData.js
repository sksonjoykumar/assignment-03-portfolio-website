import project4 from '../../assets/images/coffee-shop.png';
import project6 from '../../assets/images/crypto.png';
import project7 from '../../assets/images/enginner.png';
import project5 from '../../assets/images/netflix.png';
import project8 from '../../assets/images/newshub.png';
import shopco from '../../assets/images/shop-co.png';
import softcence from '../../assets/images/softvence-project.png';
import project3 from '../../assets/images/travel.png';
import project2 from '../../assets/images/writing.png';

// projectsData
export const projectsData = {
  ecommerceProject: [
    {
      title: 'E-commerce App',
      img: shopco,
      description: {
        a: 'Users can browse all the pages and search product easily.',
        b: 'Users can add items to their cart, adjust quantities, and manage their orders efficiently.',
        c: 'Registered users can manage their profiles, track orders, and save favorite products for later.',
        d: 'A login and sign-up form for user authentication, ensuring secure access to personal accounts.',
        e: 'Dynamic product pages with detailed information on each item.',
        f: 'Product Details Detailed information about each product, with the ability to add to the cart or favorites.',
      },
      demo: 'https://shop-co-app-mauve.vercel.app/',
      sourceCode: 'https://github.com/sksonjoykumar/shop-co',
    },
  ],
  // ecommerceProject: [
  //   {
  //     title: "Shopping",
  //     img: project1,
  //     description: {
  //       a: "Users can browse all the pages and search product easily.",
  //       b: "Users can add items to their cart, adjust quantities, and manage their orders efficiently.",
  //       c: "Registered users can manage their profiles, track orders, and save favorite products for later.",
  //       d: "A login and sign-up form for user authentication, ensuring secure access to personal accounts.",
  //       e: "Dynamic product pages with detailed information on each item.",
  //     },
  //     demo: "https://shopping-app-blue-one.vercel.app/",
  //     sourceCode: "https://github.com/sksonjoykumar/shopping-app",
  //   },
  // ],
  blogProject: [
    {
      title: 'Blog App',
      img: project2,
      description: {
        a: 'Secure sign-up and sign-in functionality using Firebase authentication.',
        b: 'Users can create, update, and delete blogs. Each blog is associated with specific categories and tags.',
        c: 'Firebase Firestore is used to store and retrieve blog data in real time, providing immediate updates as content is added or removed.',
        d: 'Users can explore blogs based on categories and tags for an organized reading experience.',
        e: 'Manages the application’s state, handling authentication, blog data, and more.',
      },
      demo: 'https://react-blog-51950.web.app/',
      sourceCode: 'https://github.com/sksonjoykumar/blog-app',
    },
  ],
  engineerBooking: [
    {
      title: 'Engineer Hiring App',
      img: project7,
      description: {
        a: 'Find Engineers by Specialty: Browse engineers categorized by their field of expertise.',
        b: 'Engineer Details: View profiles of engineers with detailed information and availability.',
        c: `Booking System: Users can navigate to a booking page for each engineer.`,
        d: 'Responsive Design: Fully optimized for desktop and mobile devices.',
        e: 'Dynamic Filtering: Filter engineers by specialty dynamically.',
      },
      demo: 'https://engineers-hiring-bd.vercel.app/',
      sourceCode: 'https://github.com/sksonjoykumar/engineers-hiring',
    },
  ],
  travelProject: [
    {
      title: 'Travel App',
      img: project3,
      description: {
        a: 'A clean and responsive navigation bar that allows users to easily navigate through different sections of the app.',
        b: 'A captivating hero section that grabs the attention of users with stunning visuals and an inspiring travel call-to-action.',
        c: 'A curated list of travel places presented in an engaging and user-friendly format, making it easy for users to discover popular travel spots.',
        d: 'A footer with essential information and links for quick access to social media, contact information, and more.',
      },
      demo: 'https://travel-gilt-two.vercel.app/',
      sourceCode: 'https://github.com/sksonjoykumar/travel',
    },
  ],
  coffeeShop: [
    {
      title: 'Coffee Shop App',
      img: project4,
      description: {
        a: 'Sign in with Google using Firebase Authentication.',
        b: 'View a range of coffee products with descriptions, pricing, and details.',
        c: 'Add products to a cart, manage quantities, and view a total price summary.',
        d: 'Optimized for mobile and desktop use, ensuring accessibility across devices.',
        e: 'Implemented with React Router, including Scroll Restoration and a Not Found page for undefined routes.',
      },
      demo: 'https://coffeeshopbd.vercel.app/',
      sourceCode: 'https://github.com/sksonjoykumar/coffee-shopbd',
    },
  ],
  netflixClone: [
    {
      title: 'Netflix Clone App',
      img: project5,
      description: {
        a: 'Firebase Authentication for seamless sign-up and login.',
        b: 'Firestore Database to store user information',
        c: `Categories like "Popular on Netflix," "Blockbuster Movies," "Only on Netflix," etc., displayed as horizontal carousels.`,
        d: 'Dedicated page to play movie trailers embedded via YouTube. and Displays information about the video, such as release date, name, and type.',
        e: 'Fully responsive across all devices, ensuring a consistent user experience.',
      },
      demo: 'https://netflix-clone-pi-murex.vercel.app/',
      sourceCode: 'https://github.com/sksonjoykumar/netflix-clone',
    },
  ],
  cryptoTracker: [
    {
      title: 'CryptoTracker App',
      img: project6,
      description: {
        a: 'Manages global state for cryptocurrency data, including coins, loading, errors, pagination, and search functionality.',
        b: 'Uses the fetchData utility to fetch data from the CoinGecko API.',
        c: `Displays detailed information about a selected cryptocurrency.`,
        d: 'Fetches and displays coin details and market charts for selected cryptocurrencies.',
        e: 'Includes a description and a line chart showing market trends.',
      },
      demo: 'https://crypto-tracker-app-snowy.vercel.app/',
      sourceCode: 'https://github.com/sksonjoykumar/crypto-app',
    },
  ],
  newsHub: [
    {
      title: 'NewsHub App',
      img: project8,
      description: {
        a: 'Dynamic Navigation: Explore news categories like USA, World, Politics, Business, Tech, Entertainment, Travel, and Sports.',
        b: 'Context API Integration: Manages global state for news data, loading indicators, and error handling.',
        c: `Pagination: Provides intuitive controls for browsing large datasets efficiently.`,
        d: 'Theming: Includes light and dark modes for better user experience.',
        e: 'Toast Notifications: Alerts users to errors or important updates.',
      },
      demo: 'https://world-news-hub.vercel.app/',
      sourceCode: 'https://github.com/sksonjoykumar/newsHub.git',
    },
  ],
  softvence: [
    {
      title: 'Ridge Street',
      img: softcence,
      description: {
        a: 'Fully responsive layout.',
        b: 'Navbar with smooth scrolling.',
        c: `Hero Banner with CTA.`,
        d: 'Loan Products showcase.',
        e: 'Lending feature highlights.',
        f: 'Customer Reviews section.',
        g: 'Call-to-action "Interested in Working" section.',
        h: 'Resource section for blogs/articles.',
        i: 'Bottom Banner with CTA.',
        j: 'Footer with basic links/info.',
      },
      demo: 'https://softvence-task-project-bgnd.vercel.app/',
      sourceCode: 'https://github.com/sksonjoykumar/softvence-task-project',
    },
  ],
};
