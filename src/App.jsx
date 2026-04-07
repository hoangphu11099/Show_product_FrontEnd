import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Product, {
  SP,
  SPKhuyenMai,
  SPBanChay,
  SPHot,
} from "./Components/ProductCard";
import ShowProduct from "./Components/ShowProduct";

function App() {
  return (
    <>
      <Header></Header>
      {/* <Product>
        <Product
          name="Laptop Dell"
          price={15000000}
          inStock={true}
          categories={["Laptop", "Văn phòng"]}
          info={{ origin: "USA" }}
        />
      </Product> */}
      <SP></SP>
      <SPKhuyenMai></SPKhuyenMai>
      <SPBanChay></SPBanChay>
      <SPHot></SPHot>
      <ShowProduct></ShowProduct>
      <Footer></Footer>
    </>
  );
}
export default App;
