
export async function POST(req) {
  try {
    const body = await req.json();
    // TODO: Integrate email/CRM here. For now, just validate minimally.
    if(!body.name || !body.email || !body.phone){
      return new Response(JSON.stringify({error:'Missing fields'}), { status:400 });
    }
    // Mimic persistence (in production, store to DB or forward to email)
    console.log('New lead', body);
    return new Response(JSON.stringify({ ok:true }), { status:200 });
  } catch (e) {
    return new Response(JSON.stringify({error:'Server error'}), { status:500 });
  }
}
