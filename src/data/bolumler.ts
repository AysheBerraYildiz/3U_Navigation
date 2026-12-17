export type Bolum = {
  id: number;
  ad: string;
  bolge: string;
  zorluk: number;
  dusman: number;
  kilitli: boolean;
  aciklama: string;
};

const bolumler: Bolum[] = [
  { id: 1, ad: 'Sisli Orman', bolge: 'Kuzey', zorluk: 1, dusman: 8, kilitli: false,
    aciklama: 'Sisin içinde kaybolan köylüleri bul.' },
  { id: 2, ad: 'Terk Edilmiş Maden', bolge: 'Dağlar', zorluk: 2, dusman: 14, kilitli: false,
    aciklama: 'Madenin derinliklerindeki kızıl kristali çıkar.' },
  { id: 3, ad: 'Kum Fırtınası', bolge: 'Çöl', zorluk: 2, dusman: 18, kilitli: false,
    aciklama: 'Fırtına dinmeden kervanı vahaya ulaştır.' },
  { id: 4, ad: 'Buz Kalesi', bolge: 'Kuzey', zorluk: 3, dusman: 25, kilitli: true,
    aciklama: 'Kalenin buzdan muhafızlarını yen.' },
  { id: 5, ad: 'Ejderin İni', bolge: 'Volkan', zorluk: 3, dusman: 1, kilitli: true,
    aciklama: 'Son savaş: kadim ejderle yüzleş.' },
];

export default bolumler;
