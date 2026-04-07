export default function Product({
  name,
  price,
  inStock,
  categories = [],
  info = {},
}) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Giá: {price} VNĐ</p>
      <p>Còn hàng: {inStock ? "Có" : "Hết"}</p>
      <p>Danh mục: {categories.join(", ")}</p>
      <p>Xuất xứ: {info.origin}</p>
    </div>
  );
}
export function SP() {
  return (
    <div>
      <Product
        name="Laptop Dell XPS 13"
        price={20000000}
        inStock={true}
        categories={["Laptop", "Máy tính xách tay"]}
        info={{ origin: "USA" }}
      />
    </div>
  );
}

export function SPKhuyenMai() {
  return (
    <div>
      <h2>Sản phẩm khuyến mãi</h2>
      <p>Đây là sản phẩm đang được khuyến mãi!</p>
    </div>
  );
}
export function SPBanChay() {
  return (
    <div>
      <h2>Sản phẩm bán chạy</h2>
      <p>Đây là sản phẩm đang bán chạy!</p>
    </div>
  );
}
export function SPHot() {
  return (
    <div>
      <h2>Sản phẩm hot</h2>
      <p>Đây là sản phẩm đang hot!</p>
    </div>
  );
}
