import { NextResponse } from 'next/server';
import { MercadoPagoConfig, Preference } from 'mercadopago';
import { products } from '@/data/products';

// Del navegador llegan solo el producto y la cantidad: el precio sale del catálogo.
function readItems(items: unknown) {
  if (!Array.isArray(items) || items.length === 0) return null;
  const lines = [];
  for (const item of items) {
    const product = products.find(({ id }) => id === item?.id);
    const quantity = item?.quantity;
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) return null;
    lines.push({ id: product.id, title: product.name, unit_price: product.price, quantity, currency_id: 'ARS' });
  }
  return lines;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const items = readItems(body?.items);
  if (!items) return NextResponse.json({ error: 'El pedido no es válido' }, { status: 400 });

  const accessToken = process.env.MP_ACCESS_TOKEN;
  if (!accessToken) return NextResponse.json({ error: 'El pago no está disponible' }, { status: 503 });

  try {
    const site = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;
    const preference = await new Preference(new MercadoPagoConfig({ accessToken })).create({
      body: {
        items,
        back_urls: { success: `${site}/checkout/success`, failure: `${site}/checkout` },
        auto_return: 'approved',
      },
    });
    return NextResponse.json({ url: preference.init_point });
  } catch (error) {
    console.error('Error al crear el pago:', error);
    return NextResponse.json({ error: 'No se pudo iniciar el pago' }, { status: 502 });
  }
}
