import { NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { saveFile } from '@/lib/storage';

async function checkAdmin() {
  const session = await getAuthSession();
  if (!session || session.roleId !== 'admin') {
    return null;
  }
  return session;
}

export async function GET() {
  const admin = await checkAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Akses ditolak: Hanya admin' }, { status: 403 });
  }

  const newsList = await db.listNews();
  return NextResponse.json({ success: true, data: newsList });
}

export async function POST(request: Request) {
  const admin = await checkAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Akses ditolak: Hanya admin' }, { status: 403 });
  }

  try {
    const contentType = request.headers.get('content-type') || '';
    let title = '';
    let excerpt = '';
    let content = '';
    let status: 'draft' | 'published' = 'published';
    let thumbnail_path = '/images/hero-sneaker.png';

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      title = (formData.get('title') as string) || '';
      excerpt = (formData.get('excerpt') as string) || '';
      content = (formData.get('content') as string) || '';
      status = ((formData.get('status') as string) || 'published') as any;

      const file = formData.get('thumbnail') as File | null;
      if (file && file.size > 0) {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const saved = await saveFile(buffer, file.name);
        if (!saved.success) {
          return NextResponse.json({ error: saved.error }, { status: 400 });
        }
        thumbnail_path = saved.filePath!;
      }
    } else {
      const body = await request.json();
      title = body.title;
      excerpt = body.excerpt;
      content = body.content;
      status = body.status || 'published';
      if (body.thumbnail_path) thumbnail_path = body.thumbnail_path;
    }

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Judul dan isi konten artikel berita wajib diisi' },
        { status: 400 }
      );
    }

    if (!excerpt) {
      excerpt = content.substring(0, 150) + '...';
    }

    const created = await db.createNews({
      title,
      slug: title
        .toLowerCase()
        .replace(/[^\w ]+/g, '')
        .replace(/ +/g, '-'),
      excerpt,
      content,
      thumbnail_path,
      status,
      author_id: admin.userId,
    });

    return NextResponse.json({ success: true, data: created });
  } catch (err: any) {
    console.error('Error creating news:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const admin = await checkAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Akses ditolak: Hanya admin' }, { status: 403 });
  }

  try {
    const contentType = request.headers.get('content-type') || '';
    let id = '';
    const updates: any = {};

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      id = (formData.get('id') as string) || '';
      if (formData.has('title')) updates.title = formData.get('title') as string;
      if (formData.has('excerpt')) updates.excerpt = formData.get('excerpt') as string;
      if (formData.has('content')) updates.content = formData.get('content') as string;
      if (formData.has('status')) updates.status = formData.get('status') as string;

      const file = formData.get('thumbnail') as File | null;
      if (file && file.size > 0) {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const saved = await saveFile(buffer, file.name);
        if (!saved.success) {
          return NextResponse.json({ error: saved.error }, { status: 400 });
        }
        updates.thumbnail_path = saved.filePath!;
      }
    } else {
      const body = await request.json();
      id = body.id;
      if (body.title) updates.title = body.title;
      if (body.excerpt) updates.excerpt = body.excerpt;
      if (body.content) updates.content = body.content;
      if (body.status) updates.status = body.status;
      if (body.thumbnail_path) updates.thumbnail_path = body.thumbnail_path;
    }

    if (!id) {
      return NextResponse.json({ error: 'ID berita wajib diberikan' }, { status: 400 });
    }

    const updated = await db.updateNews(id, updates);
    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const admin = await checkAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Akses ditolak: Hanya admin' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID berita wajib diberikan' }, { status: 400 });
    }

    await db.deleteNews(id);
    return NextResponse.json({ success: true, message: 'Berita berhasil dihapus' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

