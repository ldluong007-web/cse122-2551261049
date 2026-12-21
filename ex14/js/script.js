const wonders = [
  {
    name: "Vịnh Hạ Long",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.jpg",
    alt: "Vịnh Hạ Long với bãi cát và hàng dừa"
  },
  {
    name: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.jpg",
    alt: "Cửa hang Sơn Đoòng phủ cây xanh"
  },
  {
    name: "Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.jpg",
    alt: "Thác Bản Giốc giữa núi rừng"
  },
  {
    name: "Fansipan",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    image: "images/4-fansipan.jpg",
    alt: "Đỉnh Fansipan trong biển mây"
  },
  {
    name: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "images/5-mekong.jpg",
    alt: "Thuyền chở nông sản trên sông Cửu Long"
  },
  {
    name: "Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "images/6-phong-nha.jpg",
    alt: "Thạch nhũ bên trong động Phong Nha"
  }
];

const gridEl = document.getElementById("wonders-grid");

wonders.forEach((item, index) => {
  const card = document.createElement("article");
  card.className = "wonder-card";

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.alt;
  img.width = 400;
  img.height = 150;

  const body = document.createElement("div");
  body.className = "wonder-body";

  const title = document.createElement("h2");
  title.textContent = `${index + 1}. ${item.name}`;

  const desc = document.createElement("p");
  desc.textContent = item.description;

  body.append(title, desc);
  card.append(img, body);
  gridEl.appendChild(card);
});
