export interface ProjectItem { id:string; slug:string; title:string; category:'pembinaan'|'pengubahsuaian'|'pengecatan'|'lantai'|'landskap'|'servis'|'reka-bentuk'|'dalaman'|'awning'; categoryLabel:string; location:string; yearPeriod?:string; isRenderConcept?:boolean; coverImage:string; gallery:string[]; shortSummary:string; fullDescription:string; scopeOfWork:string[]; clientOrLocationType:string; }
const photos = import.meta.glob('../assets/portfolio/*.webp', {eager:true,query:'?url',import:'default'}) as Record<string,string>;
function gallery(pages:number[]){return Object.entries(photos).filter(([path])=>pages.some(page=>path.includes('page-'+page+'-'))).sort(([a],[b])=>a.localeCompare(b)).map(([,url])=>url)}
function archiveGallery(group: string): string[] {
  return Object.keys(photos)
    .filter(path => path.startsWith(`../assets/portfolio/nov-2026-${group}-`))
    .sort()
    .map(path => photos[path]);
}

const homeRenovation = archiveGallery('ubah-suai-rumah');
const madrasahRenovation = archiveGallery('ubah-suai-madrasah');
const interiorDesign = archiveGallery('reka-bentuk-dalaman');
const awningInstallation = archiveGallery('pemasangan-awning');
const houseConcepts = archiveGallery('konsep-rumah');

export const PROJECTS:ProjectItem[] = [
  {
    id: 'proj-reka-bentuk-dalaman',
    slug: 'reka-bentuk-dalaman',
    title: 'Reka Bentuk Dalaman',
    category: 'dalaman',
    categoryLabel: 'Reka Bentuk Dalaman',
    location: '',
    coverImage: interiorDesign[0],
    gallery: interiorDesign,
    shortSummary: 'Foto kabinet, ruang dapur dan kemasan ruang dalaman kediaman.',
    fullDescription: 'Galeri reka bentuk dalaman merangkumi kabinet, permukaan kerja dapur dan kemasan ruang kediaman. Foto memperlihatkan perincian bahan serta susun atur ruang.',
    scopeOfWork: ['Kabinet dan kemasan dapur', 'Kemasan ruang dalaman'],
    clientOrLocationType: 'Ruang kediaman',
  },
  {
    id: 'proj-pemasangan-awning',
    slug: 'pemasangan-awning',
    title: 'Pemasangan Awning',
    category: 'awning',
    categoryLabel: 'Awning',
    location: '',
    coverImage: awningInstallation[0],
    gallery: awningInstallation,
    shortSummary: 'Koleksi kerja pemasangan awning menggunakan ACP, metal deck dan PU metal.',
    fullDescription: 'Galeri pemasangan awning ini menunjukkan rangka dan penutup bumbung pada beberapa ruang luar. Koleksi ini merangkumi kerja dengan bahan ACP, metal deck dan PU metal.',
    scopeOfWork: ['Kerja rangka awning', 'Pemasangan penutup awning'],
    clientOrLocationType: 'Ruang luar bangunan',
  },
  {
    id: 'proj-pengubahsuaian-rumah',
    slug: 'pengubahsuaian-rumah',
    title: 'Pengubahsuaian Rumah',
    category: 'pengubahsuaian',
    categoryLabel: 'Pengubahsuaian',
    location: '',
    coverImage: homeRenovation[0],
    gallery: homeRenovation,
    shortSummary: 'Foto kerja ubah suai rumah, meliputi anjung, bahagian luar dan ruang dalaman.',
    fullDescription: 'Koleksi foto pengubahsuaian kediaman yang menunjukkan kerja pada anjung, bukaan dan ruang dalaman. Beberapa foto merakam keadaan tapak semasa kerja dijalankan.',
    scopeOfWork: ['Kerja ubah suai anjung dan bahagian luar', 'Kerja pada bukaan dan ruang dalaman'],
    clientOrLocationType: 'Kediaman',
  },
  {
    id: 'proj-pengubahsuaian-madrasah',
    slug: 'pengubahsuaian-madrasah-pusat-tahfiz',
    title: 'Pengubahsuaian Madrasah Pusat Tahfiz',
    category: 'pengubahsuaian',
    categoryLabel: 'Pengubahsuaian',
    location: '',
    coverImage: madrasahRenovation[0],
    gallery: madrasahRenovation,
    shortSummary: 'Kerja pengubahsuaian madrasah, termasuk bukaan gerbang dan kerja struktur.',
    fullDescription: 'Galeri ini merakam kerja pengubahsuaian di tapak madrasah pusat tahfiz. Foto menunjukkan kerja pada bukaan gerbang, dinding bata dan struktur bangunan semasa pembinaan.',
    scopeOfWork: ['Kerja dinding bata dan bukaan gerbang', 'Kerja struktur di bahagian hadapan bangunan'],
    clientOrLocationType: 'Madrasah pusat tahfiz',
  },
  {
    id: 'proj-visualisasi-reka-bentuk',
    slug: 'visualisasi-reka-bentuk-rumah-konsep',
    title: 'Visualisasi Reka Bentuk Rumah',
    category: 'reka-bentuk',
    categoryLabel: 'Reka Bentuk',
    location: '',
    isRenderConcept: true,
    coverImage: houseConcepts[0],
    gallery: [...houseConcepts, ...gallery([12])],
    shortSummary: 'Visualisasi konsep 3D untuk meneroka pilihan fasad dan rupa luaran rumah.',
    fullDescription: 'Himpunan visualisasi konsep 3D kediaman satu dan dua tingkat untuk perbincangan reka bentuk. Visual menunjukkan pilihan bentuk bumbung, fasad dan susun atur luaran.',
    scopeOfWork: ['Visualisasi konsep 3D kediaman', 'Kajian bentuk fasad dan bumbung'],
    clientOrLocationType: 'Konsep kediaman',
  },
{id:"proj-wisma-audit",slug:"wisma-audit-tunjung-cat-bumbung",title:"Semburan Cat Bumbung Wisma Audit Tunjung",category:"pengecatan",categoryLabel:"Pengecatan",location:"Wisma Audit Tunjung",isRenderConcept:false,gallery:gallery([20]),coverImage:gallery([20])[0],shortSummary:"Kerja semburan cat bumbung.",fullDescription:"Kerja semburan cat bumbung.",scopeOfWork:["Kerja semburan cat bumbung."],clientOrLocationType:"Wisma Audit Tunjung"},
{id:"proj-perodua-lubok-jong",slug:"perodua-lubok-jong-pasir-mas",title:"Kerja Cat & Epoxy Produa Lubok Jong",category:"pengecatan",categoryLabel:"Pengecatan",location:"Lubok Jong, Pasir Mas",isRenderConcept:false,gallery:gallery([21,22]),coverImage:gallery([21,22])[0],shortSummary:"Pengecatan, epoxy lantai, penandaan ruang pembaikan dan pengecatan kerb jalan.",fullDescription:"Pengecatan, epoxy lantai, penandaan ruang pembaikan dan pengecatan kerb jalan.",scopeOfWork:["Pengecatan, epoxy lantai, penandaan ruang pembaikan dan pengecatan kerb jalan."],clientOrLocationType:"Lubok Jong, Pasir Mas"},
{id:"proj-sekolah-integrasi-tanah-merah",slug:"gelanggang-sekolah-integrasi-tanah-merah",title:"Pengecatan Gelanggang Sekolah Integrasi Tanah Merah",category:"pengecatan",categoryLabel:"Pengecatan",location:"Tanah Merah",isRenderConcept:false,gallery:gallery([27]),coverImage:gallery([27])[0],shortSummary:"Kerja mengecat gelanggang Sekolah Integrasi Tanah Merah.",fullDescription:"Kerja mengecat gelanggang Sekolah Integrasi Tanah Merah.",scopeOfWork:["Kerja mengecat gelanggang Sekolah Integrasi Tanah Merah."],clientOrLocationType:"Tanah Merah"},
{id:"proj-dewan-badminton",slug:"pengecatan-dinding-geometrik-dewan-badminton",title:"Kemasan Gelanggang Dalaman",category:"pengecatan",categoryLabel:"Pengecatan",location:"",isRenderConcept:false,gallery:gallery([29]),coverImage:gallery([29])[0],shortSummary:"Foto gelanggang dalaman.",fullDescription:"Foto gelanggang dalaman.",scopeOfWork:["Foto gelanggang dalaman."],clientOrLocationType:"Portfolio syarikat"},
{id:"proj-villa-kolam-renang",slug:"villa-kediaman-kolam-renang",title:"Kediaman & Kemasan Dalaman",category:"pembinaan",categoryLabel:"Pembinaan",location:"",isRenderConcept:false,gallery:gallery([13]),coverImage:gallery([13])[0],shortSummary:"Foto kediaman dan ruang dalaman.",fullDescription:"Foto kediaman dan ruang dalaman.",scopeOfWork:["Foto kediaman dan ruang dalaman."],clientOrLocationType:"Portfolio syarikat"},
{id:"proj-rumah-kediaman-biru",slug:"rumah-kediaman-setingkat-biru",title:"Rumah Kediaman Biru & Kemasan Dalaman",category:"pembinaan",categoryLabel:"Pembinaan",location:"",isRenderConcept:false,gallery:gallery([14]),coverImage:gallery([14])[0],shortSummary:"Kerja kediaman dan kemasan dalaman.",fullDescription:"Kerja kediaman dan kemasan dalaman.",scopeOfWork:["Kerja kediaman dan kemasan dalaman."],clientOrLocationType:"Portfolio syarikat"},
{id:"proj-jubin-kediaman-lantai",slug:"pemasangan-jubin-lantai-ruang-tamu",title:"Pemasangan & Kemasan Jubin Lantai",category:"lantai",categoryLabel:"Lantai",location:"",isRenderConcept:false,gallery:gallery([16]),coverImage:gallery([16])[0],shortSummary:"Foto kerja pemasangan dan kemasan jubin lantai.",fullDescription:"Foto kerja pemasangan dan kemasan jubin lantai.",scopeOfWork:["Foto kerja pemasangan dan kemasan jubin lantai."],clientOrLocationType:"Portfolio syarikat"},
{id:"proj-bilik-mandi-moden",slug:"ubah-suai-bilik-mandi-jubin-gelap",title:"Kemasan Bilik Mandi & Jubin",category:"pengubahsuaian",categoryLabel:"Pengubahsuaian",location:"",isRenderConcept:false,gallery:gallery([17,18]),coverImage:gallery([17,18])[0],shortSummary:"Foto kerja kemasan bilik mandi, dinding dan jubin.",fullDescription:"Foto kerja kemasan bilik mandi, dinding dan jubin.",scopeOfWork:["Foto kerja kemasan bilik mandi, dinding dan jubin."],clientOrLocationType:"Portfolio syarikat"},
{id:"proj-struktur-bengkel",slug:"pembinaan-struktur-bengkel-3-pintu",title:"Kerja Pagar & Bangunan",category:"pembinaan",categoryLabel:"Pembinaan",location:"",isRenderConcept:false,gallery:gallery([19]),coverImage:gallery([19])[0],shortSummary:"Foto pagar, pintu pagar dan bahagian luar bangunan.",fullDescription:"Foto pagar, pintu pagar dan bahagian luar bangunan.",scopeOfWork:["Foto pagar, pintu pagar dan bahagian luar bangunan."],clientOrLocationType:"Portfolio syarikat"},
{id:"proj-tapak-bina-asas",slug:"kerja-asas-tapak-dan-rasuk-konkrit",title:"Kerja Pembinaan & Tapak",category:"pembinaan",categoryLabel:"Pembinaan",location:"",isRenderConcept:false,gallery:gallery([15]),coverImage:gallery([15])[0],shortSummary:"Foto pelaksanaan kerja pembinaan di tapak.",fullDescription:"Foto pelaksanaan kerja pembinaan di tapak.",scopeOfWork:["Foto pelaksanaan kerja pembinaan di tapak."],clientOrLocationType:"Portfolio syarikat"},
{id:"proj-landskap-rumput-karpet",slug:"kerja-landskap-dan-penanaman-rumput-karpet",title:"Kerja Landskap & Halaman",category:"landskap",categoryLabel:"Landskap & Kerja Tanah",location:"",isRenderConcept:false,gallery:gallery([23]),coverImage:gallery([23])[0],shortSummary:"Foto kerja landskap, halaman dan kemasan luaran.",fullDescription:"Foto kerja landskap, halaman dan kemasan luaran.",scopeOfWork:["Foto kerja landskap, halaman dan kemasan luaran."],clientOrLocationType:"Portfolio syarikat"},
{id:"proj-tambak-tanah-tapak",slug:"kerja-tambak-tanah-dan-perataan-tapak",title:"Kerja Tambak Tanah & Tapak",category:"landskap",categoryLabel:"Landskap & Kerja Tanah",location:"",isRenderConcept:false,gallery:gallery([24]),coverImage:gallery([24])[0],shortSummary:"Foto kerja tanah dan jentera di tapak.",fullDescription:"Foto kerja tanah dan jentera di tapak.",scopeOfWork:["Foto kerja tanah dan jentera di tapak."],clientOrLocationType:"Portfolio syarikat"},
{id:"proj-servis-penyaman-udara",slug:"servis-penyelenggaraan-sistem-penyaman-udara",title:"Pemasangan & Servis Penyaman Udara",category:"servis",categoryLabel:"Servis",location:"",isRenderConcept:false,gallery:gallery([25,26]),coverImage:gallery([25,26])[0],shortSummary:"Foto pemasangan dan penyelenggaraan peralatan.",fullDescription:"Foto pemasangan dan penyelenggaraan peralatan.",scopeOfWork:["Foto pemasangan dan penyelenggaraan peralatan."],clientOrLocationType:"Portfolio syarikat"},
];
