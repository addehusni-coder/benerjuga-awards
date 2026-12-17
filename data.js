// Daftar kategori & nominasi Benerjuga Awards 2026.
// Dipakai halaman vote, halaman report, dan API. Ubah di sini saja.
//
// grid: "5" = slide 5 nominasi (kotak 284x284), "9" = slide 9 nominasi (kotak 284x220).
// slide: file PNG hasil export Canva di folder /slides (opsional).
//        Kalau ada, foto tiap nominasi dipotong otomatis dari slide itu.

export const VOTING_TITLE = "benerjuga awards 2026";

export const CATEGORIES = [
  {
    id: "americano", grid: "5", slide: "01.png", label: "Kopi",
    title: "americano paling mantep buat lembur 2026",
    nominees: ["Kopi Kenangan", "Famima", "Point Coffee", "Tomoro Coffee", "Fore Coffee"],
  },
  {
    id: "lagu-otw", grid: "5", slide: "02.png", label: "Lagu otw kerja",
    title: "lagu 2026 paling sering diputer pas otw kerja",
    nominees: ["Sesi Potret", "rollerblade", "MMG (My Mine Gueh)", "Ini Abadi", "Teh Hijau"],
  },
  {
    id: "lagu-deadline", grid: "5", slide: "03.png", label: "Lagu deadline",
    title: "lagu 2026 paling bikin semangat ngerjain deadline",
    nominees: ["Kicau Mania", "Hatchu!!", "2001x", "GayA idup", "Negoro Angin"],
  },
  {
    id: "podcast", grid: "9", slide: "04.png", label: "Podcast",
    title: "yang paling seru buat nemenin makan",
    nominees: ["Raditya Dika", "Podcast Seminggu", "TCUC", "Keluarga Artis", "Podcast Bahlul", "Grindboys", "Hotline Bling Salmon", "KHW", "DVET"],
  },
  {
    id: "game", grid: "5", slide: "05.png", label: "Game",
    title: "game yang dimainin pas istirahat kerja / weekend",
    nominees: ["Mobile Legends", "Free Fire", "Roblox", "Block Blast", "Warung Life Simulator"],
  },
  {
    id: "stasiun", grid: "9", slide: "06.png", label: "Stasiun",
    title: "stasiun KRL/MRT paling menguji kesabaran",
    nominees: ["Manggarai", "Tanah Abang", "Duri", "Sudirman", "Bekasi", "Citayam", "Bojonggede", "Bogor", "Tebet"],
  },
  {
    id: "jalan", grid: "5", slide: "07.png", label: "Jalan",
    title: "ruas jalan paling sering bikin pengen teriak",
    nominees: ["TB Simatupang", "Gatot Subroto", "Kalimalang", "Daan Mogot", "Margonda, Depok"],
  },
  {
    id: "healing", grid: "5", slide: "08.png", label: "Healing",
    title: "kegiatan healing paling sejuta umat 2026",
    nominees: ["Hiking", "Ke curug", "Glamping", "Ke pantai", "Piknik"],
  },
  {
    id: "olahraga", grid: "5", slide: "09.png", label: "Olahraga",
    title: "olahraga favorit buat recharge 2026",
    nominees: ["Lari", "Hyrox", "Sepeda", "Yoga", "Pilates"],
  },
  {
    id: "tumbler", grid: "9", slide: "10.png", label: "Tumbler",
    title: "tumbler paling setia nemenin kerja",
    nominees: ["Stanley", "Chakolab", "Owala", "Corkcicle", "Rosca", "Kara", "Hydro Flask", "Lock & Lock", "Tyeso"],
  },
];

// id nominasi = urutan di grid (0, 1, 2, ...). Jangan ubah urutan setelah voting dibuka.
export function findCategory(id) {
  return CATEGORIES.find((c) => c.id === id);
}
