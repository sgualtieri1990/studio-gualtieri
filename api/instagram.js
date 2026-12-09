module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return res.status(503).json({ error: 'Instagram unavailable' });

  try {
    const url = new URL('https://graph.instagram.com/v24.0/me/media');
    url.searchParams.set('fields', 'id,media_type,media_url,thumbnail_url,permalink,caption');
    url.searchParams.set('limit', '24');
    const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) throw new Error('Instagram request failed');
    const body = await response.json();
    if (!Array.isArray(body.data)) throw new Error('Invalid Instagram response');
    const posts = body.data.flatMap((post) => {
      if (post.media_type !== 'IMAGE' && post.media_type !== 'VIDEO') return [];
      const imageUrl = post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url;
      if (!post.id || !imageUrl || !post.permalink) return [];
      try {
        const permalink = new URL(post.permalink);
        if (new URL(imageUrl).protocol !== 'https:' || permalink.protocol !== 'https:' || permalink.hostname !== 'www.instagram.com') return [];
      } catch {
        return [];
      }
      return [{ id: post.id, imageUrl, permalink: post.permalink, caption: post.caption || '' }];
    }).slice(0, 9);
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=300');
    return res.status(200).json(posts);
  } catch {
    return res.status(502).json({ error: 'Instagram unavailable' });
  }
};