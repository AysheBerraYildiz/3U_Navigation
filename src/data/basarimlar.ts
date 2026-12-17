export type Basarim = {
  id: number;
  ad: string;
  aciklama: string;
  kazanildi: boolean;
};

const basarimlar: Basarim[] = [
  { id: 1, ad: 'İlk Adım', aciklama: 'İlk bölümü bitir', kazanildi: true },
  { id: 2, ad: 'Madenci', aciklama: "Terk Edilmiş Maden'i bitir", kazanildi: true },
  { id: 3, ad: 'Buz Kıran', aciklama: "Buz Kalesi'ni bitir", kazanildi: false },
  { id: 4, ad: 'Ejder Avcısı', aciklama: 'Son savaşı kazan', kazanildi: false },
];

export default basarimlar;
