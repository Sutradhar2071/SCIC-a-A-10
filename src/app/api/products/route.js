import { NextResponse } from "next/server";

let products = [
  { id: 1, name: "Laptop", description: "High performance for work & study.", price: 1200 },
  { id: 2, name: "Phone", description: "Stay connected anywhere anytime.", price: 700 },
  { id: 3, name: "Headphones", description: "Crystal clear sound & noise cancellation.", price: 150 },
];

// GET → all products
export async function GET() {
  return NextResponse.json(products);
}

// POST → add new product
export async function POST(request) {
  const body = await request.json();
  const newProduct = { id: Date.now(), ...body };
  products.push(newProduct);
  return NextResponse.json(newProduct, { status: 201 });
}
