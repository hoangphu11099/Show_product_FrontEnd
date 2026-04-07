export default function ShowProduct() {
  const product = [
    {
      id: 1,
      name: "Laptop Dell XPS 13",
      price: 20000000,
      inStock: true,
      categories: ["Laptop", "Máy tính xách tay"],
      info: { origin: "USA" },
      hinh: "Laptop.png",
    },
    {
      id: 2,
      name: "Điện thoại iPhone 12",
      price: 15000000,
      inStock: false,
      categories: ["Điện thoại", "Smartphone"],
      info: { origin: "USA" },
      hinh: "Iphone12prm.png",
    },
    {
      id: 3,
      name: "Máy tính bảng Samsung Galaxy Tab S7",
      price: 12000000,
      inStock: true,
      categories: ["Máy tính bảng", "Tablet"],
      info: { origin: "Hàn Quốc" },
      hinh: "SamsungTab7.png",
    },
  ];

  return (
    <div className="row">
      {product.map((item) => (
        <div className="col-md-3" key={item.id}>
          <div className="card tour-card shadow-sm">
            <img
              src={`/img/${item.hinh}`}
              alt={item.name}
              className="card-img-top"
            />
            <div className="card-body">
              <h5 className="card-title">{item.name}</h5>
              <p className="card-text">
                Giá: {item.price.toLocaleString()} VNĐ
              </p>
              <p className="card-text">
                Còn hàng: {item.inStock ? "Có" : "Hết"}
              </p>
              <p className="card-text">
                Danh mục: {item.categories.join(", ")}
              </p>
              <p className="card-text">Xuất xứ: {item.info.origin}</p>
              <a className="btn btn-primary" href="#">
                Xem chi tiết
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
