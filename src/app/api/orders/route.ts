import { NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET() {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: 'Harap masuk terlebih dahulu' }, { status: 401 });
  }

  try {
    const userOrders = await db.listOrders(session.userId);
    return NextResponse.json({ success: true, data: userOrders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: 'Harap masuk terlebih dahulu untuk memesan' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { items, recipient_name, whatsapp, address, notes, courier } = body;

    if (!recipient_name || !whatsapp || !address) {
      return NextResponse.json(
        { error: 'Nama penerima, nomor WhatsApp, dan alamat lengkap wajib diisi' },
        { status: 400 }
      );
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Keranjang pemesanan tidak boleh kosong' },
        { status: 400 }
      );
    }

    // Hitung total di server untuk keamanan
    let total = 0;
    for (const item of items) {
      if (!item.quantity || item.quantity <= 0 || !item.price || item.price <= 0) {
        return NextResponse.json(
          { error: 'Jumlah item atau harga tidak valid' },
          { status: 400 }
        );
      }
      total += item.price * item.quantity;
    }

    // Buat pesanan baru
    const created = await db.createOrder({
      user_id: session.userId,
      user_name: recipient_name,
      user_whatsapp: whatsapp,
      items_json: items,
      total_amount: total,
      shipping_address: address,
      shipping_courier: courier || 'SiCepat Kilat Express (Bebas Ongkir)',
      qris_path: '/images/qris-shoees.svg',
      status: 'menunggu_konfirmasi',
      notes: notes || '',
    });

    return NextResponse.json({ success: true, data: created });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

