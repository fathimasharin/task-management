// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyBk7v_IY_qxLHTXUDyjpdzCW7NhYbKi5ck",
//   authDomain: "product-store-e415f.firebaseapp.com",
//   projectId: "product-store-e415f",
//   storageBucket: "product-store-e415f.firebasestorage.app",
//   messagingSenderId: "1083497583707",
//   appId: "1:1083497583707:web:4895a13c40c32f98cfdb7e",
//   measurementId: "G-Z87SNEM616"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);


// firebase.js
// import { initializeApp } from "firebase/app";

// const firebaseConfig = {
//   apiKey: "AIzaSyBk7v_IY_qxLHTXUDyjpdzCW7NhYbKi5ck",
//   authDomain: "product-store-e415f.firebaseapp.com",
//   projectId: "product-store-e415f",
//   storageBucket: "product-store-e415f.appspot.com",  // ✅ fixed here
//   messagingSenderId: "1083497583707",
//   appId: "1:1083497583707:web:4895a13c40c32f98cfdb7e",
//   measurementId: "G-Z87SNEM616"
// };

// const app = initializeApp(firebaseConfig);

// export default app;
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

 const firebaseConfig = {
  apiKey: "AIzaSyBk7v_IY_qxLHTXUDyjpdzCW7NhYbKi5ck",
  authDomain: "product-store-e415f.firebaseapp.com",
  projectId: "product-store-e415f",
  storageBucket: "product-store-e415f.appspot.com",  
  messagingSenderId: "1083497583707",
  appId: "1:1083497583707:web:4895a13c40c32f98cfdb7e",
  measurementId: "G-Z87SNEM616"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
