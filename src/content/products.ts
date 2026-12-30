export type ProductCategory = "Tilkut" | "Regional Specialties" | "Laddoos & Pede";
export type Product = { id: string; name: string; category: ProductCategory; description: string; image: string; imageKind: "photo" | "illustration"; featured?: boolean; hindiName?: string };

export const products: Product[] = [
  { id: "gurh-ka-tilkut", name: "Gurh Ka Tilkut", category: "Tilkut", description: "A winter favourite of sesame and jaggery with a rich, earthy caramel crunch.", image: "/images/licensed/gurh-tilkut-sharp.jpg", imageKind: "photo", featured: true },
  { id: "nariyal-tilkut", name: "Nariyal Tilkut", category: "Tilkut", description: "Coconut-infused sesame tilkut with nutty sweetness and a delicate texture.", image: "/images/illustrations/nariyal-tilkut.svg", imageKind: "illustration", featured: true },
  { id: "cheeni-ka-tilkut", name: "Cheeni Ka Tilkut", category: "Tilkut", description: "Crisp, layered sesame and refined sugar tilkut in authentic Gaya Ji style.", image: "/images/illustrations/cheeni-tilkut.png", imageKind: "photo", featured: true },
  { id: "anarse", name: "Anarse", category: "Regional Specialties", hindiName: "Shuddh Uttam Khoya Se Bane Swadisht Anarse", description: "A crisp, golden rice-and-sesame delicacy stuffed with pure khoya.", image: "/images/licensed/anarse.png", imageKind: "photo", featured: true },
  { id: "laye-lai", name: "Laye (Lai)", category: "Regional Specialties", description: "A traditional Gaya Ji sweet of puffed grains, khoya and caramelised sugar or jaggery.", image: "/images/licensed/lai-murmura.jpg", imageKind: "photo" },
  { id: "pede", name: "Pede", category: "Laddoos & Pede", description: "Milk and khoya slow-cooked into a soft, melt-in-the-mouth classic.", image: "/images/licensed/peda-bihar.jpg", imageKind: "photo" },
  { id: "goond-laddoo", name: "Goond Laddoo", category: "Laddoos & Pede", description: "Edible gum, dry fruit and pure ghee, suited to winter and gifting.", image: "/images/licensed/goond-laddoo.jpg", imageKind: "photo", featured: true },
  { id: "besan-ke-laddoo", name: "Besan Ke Laddoo", category: "Laddoos & Pede", description: "Slow-roasted gram flour, ghee and a hint of cardamom.", image: "/images/licensed/besan-laddoo.jpg", imageKind: "photo" },
];
