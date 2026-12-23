const BASE_URL = "https://myntra-clone-wkhe.onrender.com";

export interface FormattedProduct {
  _id?: string;
  id?: string;
  name: string;
  brand: string;
  price: number;
  mrp: number;
  offer?: number | null;
  image: string;
  sizes: string[];
  category?: string;
  description?: string;
  raw?: any;
}

export const formatProduct = (product: any): FormattedProduct | null => {
  if (!product) return null;

  let image = "";

  if (typeof product.image === "string" && product.image.trim() !== "") {
    image = product.image.trim();
  } else if (Array.isArray(product.images) && product.images.length > 0) {
    image = product.images[0];
  } else {
    image = "https://via.placeholder.com/300x400?text=No+Image";
  }

  // Preserve complete external URLs, including Pexels URLs.
  if (!/^https?:\/\//i.test(image)) {
    image = image
      .replace(/\\/g, "/")
      .replace(/^\/+/, "")
      .replace(/^uploads\/+/i, "");

    image = `${BASE_URL}/uploads/${image}`;
  }

  let brand = product.brand;

  if (!brand || brand === "") {
    if (product.description) {
      const words = product.description.split(" ");
      brand = words[words.length - 1];
    } else {
      brand = "Fashion";
    }
  }

  const price = Number(product.price) || 0;
  const mrp = Number(product.mrp || Math.round(price * 1.25));

  let offer: number | null = null;

  if (mrp > price) {
    offer = Math.round(((mrp - price) / mrp) * 100);
  }

  let sizes: string[] = [];

  if (Array.isArray(product.sizes) && product.sizes.length > 0) {
    sizes = product.sizes;
  } else if (Array.isArray(product.size) && product.size.length > 0) {
    sizes = product.size;
  } else if (typeof product.sizes === "string") {
    sizes = [product.sizes];
  } else if (typeof product.size === "string") {
    sizes = [product.size];
  } else if (product.category === "Footwear") {
    sizes = ["7", "8", "9", "10"];
  } else if (product.category === "Clothing") {
    sizes = ["S", "M", "L", "XL"];
  }  else if (
   product.category === "Accessories" ||
   product.name?.toLowerCase().includes("handbag")
 )   {
  sizes = ["One Size"];
 }

  return {
    _id: product._id || product.id,
    id: product.id || product._id,
    name: product.name || "No Name",
    brand,
    price,
    mrp,
    offer,
    image,
    sizes,
    category: product.category || "",
    description: product.description || "",
    raw: product,
  };
};
