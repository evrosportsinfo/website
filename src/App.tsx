import { Routes, Route } from "react-router";
import { Layout } from "@/components/Layout";
import Contact from "@/pages/Contact";
import Home from "@/pages/Home";
import Manufacturing from "@/pages/Manufacturing";
import NotFound from "@/pages/NotFound";
import Products from "@/pages/Products";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/customisation-and-products" element={<Products />} />
        <Route path="/manufacturing" element={<Manufacturing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
