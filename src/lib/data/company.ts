export const company = {
  name: "Maporn Autogroup",
  legalName: "บริษัท มาพรพาณิชย์ จำกัด",
  taxId: "0105531023081",
  domain: "www.mapornautogroup.com",
  hqAddress: "เลขที่ 2 ซอยมาพร ถนนศรีนครินทร์ แขวงหนองบอน เขตประเวศ กรุงเทพมหานคร 10250",
  // Maporn Group central number (Social media bible)
  phone: "099-226-4741",
  salesPhone: "099-226-4741",
  email: "info@mapornautogroup.com",
  line: "@mapornautogroup",
  // LINE OA Maporn Auto Group (add-friend link)
  lineUrl: "https://lin.ee/zt4TKs1",
  // Maporn Group - มาพรกรุ๊ป
  facebook: "https://www.facebook.com/profile.php?id=61569211525303",
  instagram: "https://instagram.com/mapornautogroup",
  youtube: "https://youtube.com/@MapornAutogroup",
  officeHours: "จันทร์ - เสาร์ 08:00 - 17:00 น.",
  branchCount: 8,
  serviceCenterCount: 9,
  foundedYear: "1988",
  motto: "ร่วมใจพัฒนา คิดอย่างสร้างสรรค์ บริการด้วยใจ",
  servicePhilosophy: "บริการคุณภาพ จากเรา… มาพรพาณิชย์",
};

export const serviceDepartments = [
  { title: "ศูนย์บริการรถยนต์", description: "ตรวจเช็กและซ่อมบำรุงตามระยะ โดยช่างเทคนิคที่ผ่านการอบรมมาตรฐานจากแต่ละแบรนด์" },
  { title: "ศูนย์อะไหล่แท้", description: "จำหน่ายอะไหล่แท้ครบทุกแบรนด์ในเครือ พร้อมจัดส่งรวดเร็ว" },
  { title: "ศูนย์ซ่อมสีและตัวถัง", description: "งานซ่อมสีและตัวถังมาตรฐานโรงงาน ภายใต้แบรนด์ Suzy Fix" },
  { title: "ศูนย์ติดตั้งแก๊สรถยนต์ (LPG)", description: "ศูนย์ติดตั้งแก๊สรถยนต์ที่ได้รับใบอนุญาตจากกรมการขนส่งทางบก" },
];

// "Our History" from the Maporn Brand Book (Oct 2026), in chronological order.
// logo = path relative to /public; set to undefined until the logo file is added.
export const companyTimeline: { period: string; items: string[]; logo?: string }[] = [
  { period: "1988–ปัจจุบัน", items: ["ก่อตั้งตัวแทนจำหน่าย SUZUKI ศรีนครินทร์"], logo: "/brand/history/maporn-history-1988.webp" },
  { period: "2012–2021", items: ["ขยายสาขา SUZUKI เทพารักษ์"], logo: "/brand/history/maporn-history-2012.webp" },
  { period: "2017–2023", items: ["ขยายสาขา SUZUKI มีนบุรี"], logo: "/brand/history/maporn-history-2017.webp" },
  { period: "2023–ปัจจุบัน", items: ["เปิด SUZYFIX", "เริ่มธุรกิจรถยนต์ไฟฟ้าเชิงพาณิชย์"] },
  { period: "2024–ปัจจุบัน", items: ["ขยายสาขา SUZUKI ระยอง"] },
  { period: "2024–ปัจจุบัน", items: ["เปิดตัวรถไฟฟ้าเชิงพาณิชย์ FARIZON"] },
  { period: "2025–ปัจจุบัน", items: ["ขยายธุรกิจ OMODA JAECOO ระยอง"], logo: "/brand/history/maporn-history-2025.webp" },
  { period: "2026–ปัจจุบัน", items: ["ขยายสาขา SUZUKI ศรีราชา", "ขยายธุรกิจ GWM ลำลูกกา", "ขยายธุรกิจ WULING, LEPAS ระยอง"] },
];

export const companyValues = [
  { title: "ความน่าเชื่อถือ", description: "ตัวแทนจำหน่ายอย่างเป็นทางการ พร้อมบริการหลังการขายมาตรฐานสากล ดำเนินธุรกิจมากว่า 40 ปี" },
  { title: "ครบทุกแบรนด์", description: "รวม 7 แบรนด์ชั้นนำไว้ในที่เดียว ตอบโจทย์ทุกไลฟ์สไตล์การเดินทาง" },
  { title: "บริการครบวงจร", description: "ตั้งแต่การเลือกซื้อ ทดลองขับ ไฟแนนซ์ ไปจนถึงศูนย์บริการหลังการขายภายใต้แบรนด์ Suzy Fix" },
  { title: "ทีมงานมืออาชีพ", description: "ทีมขายและช่างเทคนิคที่ผ่านการอบรมมาตรฐานจากทุกแบรนด์" },
];
