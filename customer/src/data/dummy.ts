export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  categoryId: string;
  image: string;
  pricePerUnit: number;
  bulkPrice: number;
  mrp: number;
  unit: string;
  packSize: string;
  moq: number;
  stock: number;
  isVeg: boolean;
  rating: number;
  vendorName: string;
  gstRate: number;
  description: string;
  images: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  productCount: number;
  tagline: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  items: { product: Product; quantity: number }[];
  total: number;
  deliveryType: "wholesale" | "express";
  deliverySlot: string;
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  company: string;
  quote: string;
  avatar: string;
}

export const categories: Category[] = [
  { id: "1", name: "Grocery & Staples", icon: "🌾", productCount: 245, tagline: "Bulk essentials at wholesale rates" },
  { id: "2", name: "Dairy & Eggs", icon: "🥛", productCount: 89, tagline: "Fresh dairy delivered daily" },
  { id: "3", name: "Beverages", icon: "🥤", productCount: 156, tagline: "Drinks for every store" },
  { id: "4", name: "Snacks & Packaged", icon: "🍿", productCount: 312, tagline: "Top brands, best prices" },
  { id: "5", name: "Personal Care", icon: "🧴", productCount: 178, tagline: "Trusted hygiene brands" },
  { id: "6", name: "Cleaning Supplies", icon: "🧹", productCount: 94, tagline: "Industrial & retail cleaning" },
  { id: "7", name: "Fruits & Vegetables", icon: "🥬", productCount: 67, tagline: "Farm-fresh produce" },
  { id: "8", name: "Frozen Foods", icon: "🧊", productCount: 43, tagline: "Ready-to-cook frozen range" },
  { id: "9", name: "Bakery & Confectionery", icon: "🍞", productCount: 76, tagline: "Bakery essentials" },
  { id: "10", name: "Oil & Ghee", icon: "🫒", productCount: 52, tagline: "Pure oils & ghee" },
  { id: "11", name: "Spices & Masala", icon: "🌶️", productCount: 134, tagline: "Authentic Indian spices" },
  { id: "12", name: "Electronics", icon: "📱", productCount: 28, tagline: "Shop essentials & gadgets" },
];

const productImages = [
  "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1625865797019-aad8b3895ffe?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1571575173700-afb9492e6a50?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=300&h=300&fit=crop",
];

export const products: Product[] = [
  { id: "1", title: "Tata Salt - Iodized, 1 kg", brand: "Tata", category: "Grocery & Staples", categoryId: "1", image: productImages[0], pricePerUnit: 18, bulkPrice: 16, mrp: 22, unit: "kg", packSize: "1 kg × 24 pack", moq: 24, stock: 500, isVeg: true, rating: 4.5, vendorName: "Agro Supplies Co.", gstRate: 5, description: "Premium iodized salt for everyday cooking. Crystal clear, free-flowing, and fortified with essential iodine.", images: [productImages[0], productImages[1], productImages[2], productImages[3]] },
  { id: "2", title: "Amul Butter - Pasteurized, 500g", brand: "Amul", category: "Dairy & Eggs", categoryId: "2", image: productImages[1], pricePerUnit: 245, bulkPrice: 230, mrp: 270, unit: "pack", packSize: "500g × 12 pack", moq: 12, stock: 200, isVeg: true, rating: 4.8, vendorName: "Fresh Dairy Hub", gstRate: 12, description: "India's favourite butter, made from fresh cream. Perfect for cooking, baking, and spreading.", images: [productImages[1], productImages[2], productImages[3], productImages[4]] },
  { id: "3", title: "Coca-Cola - Original, 2L", brand: "Coca-Cola", category: "Beverages", categoryId: "3", image: productImages[2], pricePerUnit: 78, bulkPrice: 72, mrp: 85, unit: "bottle", packSize: "2L × 8 pack", moq: 8, stock: 300, isVeg: true, rating: 4.3, vendorName: "Beverage World", gstRate: 28, description: "The classic refreshing taste. Serve chilled for the best experience.", images: [productImages[2], productImages[3], productImages[4], productImages[5]] },
  { id: "4", title: "Lay's Classic Salted, 52g", brand: "Lay's", category: "Snacks & Packaged", categoryId: "4", image: productImages[3], pricePerUnit: 18, bulkPrice: 15, mrp: 20, unit: "pack", packSize: "52g × 48 pack", moq: 48, stock: 1000, isVeg: true, rating: 4.2, vendorName: "Snack Express", gstRate: 12, description: "Crispy, crunchy potato chips with the perfect amount of salt.", images: [productImages[3], productImages[4], productImages[5], productImages[0]] },
  { id: "5", title: "Dettol Liquid Handwash, 900ml", brand: "Dettol", category: "Personal Care", categoryId: "5", image: productImages[4], pricePerUnit: 155, bulkPrice: 140, mrp: 175, unit: "pack", packSize: "900ml × 6 pack", moq: 6, stock: 150, isVeg: true, rating: 4.6, vendorName: "Health & Hygiene Ltd", gstRate: 18, description: "Trusted germ protection for the whole family. Kills 99.9% of germs.", images: [productImages[4], productImages[5], productImages[0], productImages[1]] },
  { id: "6", title: "Vim Dishwash Bar, 600g", brand: "Vim", category: "Cleaning Supplies", categoryId: "6", image: productImages[5], pricePerUnit: 42, bulkPrice: 38, mrp: 48, unit: "bar", packSize: "600g × 20 pack", moq: 20, stock: 400, isVeg: true, rating: 4.1, vendorName: "CleanTech Supplies", gstRate: 18, description: "Tough on grease, gentle on hands. India's No.1 dishwash bar.", images: [productImages[5], productImages[0], productImages[1], productImages[2]] },
  { id: "7", title: "Aashirvaad Atta - Whole Wheat, 5kg", brand: "Aashirvaad", category: "Grocery & Staples", categoryId: "1", image: productImages[0], pricePerUnit: 225, bulkPrice: 210, mrp: 260, unit: "bag", packSize: "5kg × 10 bag", moq: 10, stock: 300, isVeg: true, rating: 4.7, vendorName: "Agro Supplies Co.", gstRate: 0, description: "100% whole wheat atta, made from the finest grains for soft rotis every time.", images: [productImages[0], productImages[2], productImages[4], productImages[1]] },
  { id: "8", title: "Mother Dairy Milk - Full Cream, 1L", brand: "Mother Dairy", category: "Dairy & Eggs", categoryId: "2", image: productImages[1], pricePerUnit: 62, bulkPrice: 58, mrp: 68, unit: "pack", packSize: "1L × 12 pack", moq: 12, stock: 250, isVeg: true, rating: 4.4, vendorName: "Fresh Dairy Hub", gstRate: 0, description: "Fresh full cream milk, pasteurized and homogenized for purity and taste.", images: [productImages[1], productImages[3], productImages[5], productImages[2]] },
  { id: "9", title: "Red Label Tea - Natural Care, 500g", brand: "Red Label", category: "Beverages", categoryId: "3", image: productImages[2], pricePerUnit: 195, bulkPrice: 180, mrp: 220, unit: "pack", packSize: "500g × 12 pack", moq: 12, stock: 180, isVeg: true, rating: 4.5, vendorName: "Beverage World", gstRate: 5, description: "A blend of 5 Ayurvedic herbs for immunity. Great taste with health benefits.", images: [productImages[2], productImages[4], productImages[0], productImages[3]] },
  { id: "10", title: "Haldiram's Namkeen - Aloo Bhujia, 400g", brand: "Haldiram's", category: "Snacks & Packaged", categoryId: "4", image: productImages[3], pricePerUnit: 85, bulkPrice: 78, mrp: 95, unit: "pack", packSize: "400g × 24 pack", moq: 24, stock: 500, isVeg: true, rating: 4.3, vendorName: "Snack Express", gstRate: 12, description: "Crispy aloo bhujia made with authentic recipes. Perfect tea-time snack.", images: [productImages[3], productImages[5], productImages[1], productImages[4]] },
  { id: "11", title: "Fortune Sunflower Oil, 5L", brand: "Fortune", category: "Oil & Ghee", categoryId: "10", image: productImages[0], pricePerUnit: 580, bulkPrice: 545, mrp: 650, unit: "can", packSize: "5L × 4 can", moq: 4, stock: 120, isVeg: true, rating: 4.6, vendorName: "Agro Supplies Co.", gstRate: 5, description: "Heart-healthy sunflower oil, rich in Vitamin E. Ideal for everyday cooking.", images: [productImages[0], productImages[1], productImages[4], productImages[5]] },
  { id: "12", title: "MDH Chana Masala, 100g", brand: "MDH", category: "Spices & Masala", categoryId: "11", image: productImages[5], pricePerUnit: 48, bulkPrice: 42, mrp: 55, unit: "pack", packSize: "100g × 36 pack", moq: 36, stock: 600, isVeg: true, rating: 4.7, vendorName: "Spice India Traders", gstRate: 5, description: "Authentic chana masala blend. Rich aroma and perfect taste for North Indian dishes.", images: [productImages[5], productImages[4], productImages[1], productImages[0]] },
];

export const testimonials: Testimonial[] = [
  { id: "1", name: "Rajesh Kumar", designation: "Owner", company: "Kumar General Store", quote: "Bazar Mela reduced our procurement costs by 18%. The bulk pricing and next-day delivery are game changers for our business.", avatar: "RK" },
  { id: "2", name: "Priya Sharma", designation: "Manager", company: "Fresh Mart Chain", quote: "We manage 12 stores and Bazar Mela's scheduled delivery with slot selection saves us hours every week. Highly recommended!", avatar: "PS" },
  { id: "3", name: "Mohammed Ali", designation: "Founder", company: "Ali's Supermarket", quote: "The price alerts feature notifies us when rates drop — we've saved over ₹50,000 in just 3 months.", avatar: "MA" },
  { id: "4", name: "Sneha Patel", designation: "Owner", company: "Patel Kirana Store", quote: "Transparent pricing, GST invoices, and reliable delivery. Bazar Mela is exactly what small shopkeepers needed.", avatar: "SP" },
];

export const orders: Order[] = [
  {
    id: "1", orderNumber: "BZM-2025-00147", date: "2025-07-15", status: "delivered",
    items: [{ product: products[0], quantity: 48 }, { product: products[3], quantity: 96 }],
    total: 2208, deliveryType: "wholesale", deliverySlot: "9:00 AM - 12:00 PM",
  },
  {
    id: "2", orderNumber: "BZM-2025-00148", date: "2025-07-16", status: "shipped",
    items: [{ product: products[1], quantity: 24 }, { product: products[7], quantity: 12 }],
    total: 6216, deliveryType: "express", deliverySlot: "2:00 PM - 5:00 PM",
  },
  {
    id: "3", orderNumber: "BZM-2025-00149", date: "2025-07-17", status: "confirmed",
    items: [{ product: products[4], quantity: 12 }],
    total: 1680, deliveryType: "wholesale", deliverySlot: "6:00 AM - 9:00 AM",
  },
  {
    id: "4", orderNumber: "BZM-2025-00150", date: "2025-07-17", status: "pending",
    items: [{ product: products[10], quantity: 8 }, { product: products[11], quantity: 72 }],
    total: 7384, deliveryType: "wholesale", deliverySlot: "9:00 AM - 12:00 PM",
  },
];

export const stats = [
  { label: "Cities Active", value: "50+", icon: "🏙️" },
  { label: "Registered Shopkeepers", value: "25,000+", icon: "🏪" },
  { label: "Orders Delivered", value: "2 Lakh+", icon: "📦" },
  { label: "Vendor Partners", value: "500+", icon: "🤝" },
];

export interface Vendor {
  id: string;
  companyName: string;
  ownerName: string;
  phone: string;
  email: string;
  gstin: string;
  category: string;
  approvalStatus: "pending" | "approved" | "rejected" | "blocked";
  rating: number;
  totalOrders: number;
  totalRevenue: number;
  joinDate: string;
  city: string;
}

export interface AdminUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: "customer" | "vendor" | "rider" | "support_admin" | "approval_admin" | "super_admin";
  status: "active" | "suspended" | "pending_verification" | "blocked";
  joinDate: string;
  city: string;
}

export interface ApprovalRequest {
  id: string;
  type: "vendor_profile" | "product_listing" | "kyc_document";
  entityName: string;
  submittedBy: string;
  submittedDate: string;
  status: "pending" | "approved" | "rejected";
  priority: "low" | "medium" | "high";
  details: string;
}

export const vendors: Vendor[] = [
  { id: "v1", companyName: "Agro Supplies Co.", ownerName: "Suresh Reddy", phone: "9876543210", email: "suresh@agro.in", gstin: "36AABCA1234F1Z5", category: "Grocery & Staples", approvalStatus: "approved", rating: 4.6, totalOrders: 1247, totalRevenue: 2450000, joinDate: "2024-11-15", city: "Hyderabad" },
  { id: "v2", companyName: "Fresh Dairy Hub", ownerName: "Anita Verma", phone: "9876543211", email: "anita@freshdairy.in", gstin: "36AABCF2345G2Z6", category: "Dairy & Eggs", approvalStatus: "approved", rating: 4.8, totalOrders: 892, totalRevenue: 1850000, joinDate: "2024-12-01", city: "Hyderabad" },
  { id: "v3", companyName: "Beverage World", ownerName: "Ramesh Gupta", phone: "9876543212", email: "ramesh@bevworld.in", gstin: "36AABCB3456H3Z7", category: "Beverages", approvalStatus: "approved", rating: 4.3, totalOrders: 654, totalRevenue: 980000, joinDate: "2025-01-10", city: "Bangalore" },
  { id: "v4", companyName: "Snack Express", ownerName: "Kavita Joshi", phone: "9876543213", email: "kavita@snackexp.in", gstin: "36AABCS4567I4Z8", category: "Snacks & Packaged", approvalStatus: "pending", rating: 0, totalOrders: 0, totalRevenue: 0, joinDate: "2025-07-10", city: "Mumbai" },
  { id: "v5", companyName: "Spice India Traders", ownerName: "Farhan Khan", phone: "9876543214", email: "farhan@spiceindia.in", gstin: "36AABCSI5678J5Z9", category: "Spices & Masala", approvalStatus: "approved", rating: 4.7, totalOrders: 423, totalRevenue: 720000, joinDate: "2025-02-20", city: "Delhi" },
  { id: "v6", companyName: "CleanTech Supplies", ownerName: "Deepa Nair", phone: "9876543215", email: "deepa@cleantech.in", gstin: "36AABCC6789K6Z0", category: "Cleaning Supplies", approvalStatus: "rejected", rating: 0, totalOrders: 0, totalRevenue: 0, joinDate: "2025-06-15", city: "Chennai" },
];

export const adminUsers: AdminUser[] = [
  { id: "u1", name: "Rajesh Kumar", phone: "9800000001", email: "rajesh@gmail.com", role: "customer", status: "active", joinDate: "2025-01-15", city: "Hyderabad" },
  { id: "u2", name: "Priya Sharma", phone: "9800000002", email: "priya@freshmart.in", role: "customer", status: "active", joinDate: "2025-02-10", city: "Bangalore" },
  { id: "u3", name: "Suresh Reddy", phone: "9876543210", email: "suresh@agro.in", role: "vendor", status: "active", joinDate: "2024-11-15", city: "Hyderabad" },
  { id: "u4", name: "Anita Verma", phone: "9876543211", email: "anita@freshdairy.in", role: "vendor", status: "active", joinDate: "2024-12-01", city: "Hyderabad" },
  { id: "u5", name: "Amit Singh", phone: "9800000005", email: "amit@bazarmela.in", role: "rider", status: "active", joinDate: "2025-03-01", city: "Hyderabad" },
  { id: "u6", name: "Vikram Rao", phone: "9800000006", email: "vikram@bazarmela.in", role: "rider", status: "suspended", joinDate: "2025-04-10", city: "Hyderabad" },
  { id: "u7", name: "Meera Das", phone: "9800000007", email: "meera@bazarmela.in", role: "support_admin", status: "active", joinDate: "2025-01-01", city: "Hyderabad" },
  { id: "u8", name: "Kavita Joshi", phone: "9876543213", email: "kavita@snackexp.in", role: "vendor", status: "pending_verification", joinDate: "2025-07-10", city: "Mumbai" },
  { id: "u9", name: "Mohammed Ali", phone: "9800000009", email: "ali@supermarket.in", role: "customer", status: "active", joinDate: "2025-05-20", city: "Chennai" },
  { id: "u10", name: "Deepa Nair", phone: "9876543215", email: "deepa@cleantech.in", role: "vendor", status: "blocked", joinDate: "2025-06-15", city: "Chennai" },
];

export const approvalRequests: ApprovalRequest[] = [
  { id: "ar1", type: "vendor_profile", entityName: "Snack Express", submittedBy: "Kavita Joshi", submittedDate: "2025-07-10", status: "pending", priority: "high", details: "New vendor registration — FMCG category, Mumbai region" },
  { id: "ar2", type: "product_listing", entityName: "Organic Quinoa 1kg", submittedBy: "Agro Supplies Co.", submittedDate: "2025-07-12", status: "pending", priority: "medium", details: "New product listing in Grocery & Staples category" },
  { id: "ar3", type: "kyc_document", entityName: "GST Certificate", submittedBy: "Spice India Traders", submittedDate: "2025-07-11", status: "pending", priority: "low", details: "Updated GST certificate upload for re-verification" },
  { id: "ar4", type: "vendor_profile", entityName: "CleanTech Supplies", submittedBy: "Deepa Nair", submittedDate: "2025-06-15", status: "rejected", priority: "medium", details: "Vendor profile rejected — incomplete KYC documentation" },
  { id: "ar5", type: "product_listing", entityName: "Premium Basmati Rice 10kg", submittedBy: "Agro Supplies Co.", submittedDate: "2025-07-08", status: "approved", priority: "low", details: "Product listing approved after quality check" },
];

export const vendorAnalytics = {
  revenueByMonth: [
    { month: "Jan", revenue: 180000 },
    { month: "Feb", revenue: 220000 },
    { month: "Mar", revenue: 310000 },
    { month: "Apr", revenue: 280000 },
    { month: "May", revenue: 350000 },
    { month: "Jun", revenue: 420000 },
    { month: "Jul", revenue: 390000 },
  ],
  ordersByStatus: [
    { status: "Delivered", count: 847 },
    { status: "Shipped", count: 123 },
    { status: "Confirmed", count: 89 },
    { status: "Pending", count: 45 },
    { status: "Cancelled", count: 32 },
  ],
  topProducts: [
    { name: "Tata Salt 1kg", orders: 324, revenue: 518400 },
    { name: "Aashirvaad Atta 5kg", orders: 210, revenue: 441000 },
    { name: "Fortune Oil 5L", orders: 156, revenue: 850200 },
    { name: "MDH Chana Masala", orders: 289, revenue: 121380 },
  ],
};

export const adminAnalytics = {
  platformStats: {
    totalUsers: 25430,
    totalVendors: 512,
    totalRiders: 89,
    totalOrders: 234500,
    totalGMV: 45600000,
    activeOrders: 1245,
  },
  ordersByDay: [
    { day: "Mon", orders: 342 },
    { day: "Tue", orders: 298 },
    { day: "Wed", orders: 415 },
    { day: "Thu", orders: 378 },
    { day: "Fri", orders: 456 },
    { day: "Sat", orders: 523 },
    { day: "Sun", orders: 287 },
  ],
  revenueByCategory: [
    { category: "Grocery", revenue: 12400000 },
    { category: "Dairy", revenue: 8900000 },
    { category: "Beverages", revenue: 6700000 },
    { category: "Snacks", revenue: 5200000 },
    { category: "Personal Care", revenue: 4100000 },
    { category: "Others", revenue: 8300000 },
  ],
};
