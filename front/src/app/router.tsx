import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";
import Home from "../pages/Home/Home";
import Catalog from "../pages/Catalog/Catalog";
import Cart from "../pages/Cart/Cart";
// import Profile from "../pages/Profile/Profile";
import BookDetails from "../pages/BookDetails/BookDetails";
import Checkout from "../pages/Checkout/Checkout";
import CartBuyNow from "../pages/CartBuyNow/CartBuyNow";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "catalog", element: <Catalog /> },
      { path: "cart", element: <Cart /> },
      { path: "/buy-now/:bookId", element: <CartBuyNow /> },
      // { path: "profile", element: <Profile /> },
      { path: "books/:id", element: <BookDetails /> },
      { path: "/checkout", element: <Checkout /> },
    ],
  },
]);

export default router;
