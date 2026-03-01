import products from "../data";
import ProductCard from "../components/ProductCard";
import Banner from "../components/Banner";

function Home() {
  return (
    <>
      <Banner />
      <div className="products">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </>
  );
}

export default Home;