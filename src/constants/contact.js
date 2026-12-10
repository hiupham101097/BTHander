export const CONTACT_DOMAINS = {
  web: "Hệ thống Web & Cloud",
  mobile: "Ứng dụng Mobile",
  cad: "Bản vẽ CAD & Chế tạo máy",
  game: "Game 3D & Mô phỏng",
  consulting: "Tư vấn Kiến trúc Kỹ thuật",
};

export function contactLink(domain) {
  return domain ? `/?linh-vuc=${domain}#contact` : "/#contact";
}
