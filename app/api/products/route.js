import products from '../../../data/products.json';

export async function GET() {
  return new Response(JSON.stringify(products), { status: 200 });
}

export async function POST(req) {
  const newProduct = await req.json();
  products.push({ ...newProduct, id: products.length + 1 });
  return new Response(JSON.stringify({ message: 'Product added' }), { status: 201 });
}
