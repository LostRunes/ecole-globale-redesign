"""Copy the school's media into our own Cloudinary account and record the results.

Reads CLOUDINARY_URL from .env (cloudinary://KEY:SECRET@CLOUD_NAME), uploads every
entry of scripts/assets.json by remote URL (Cloudinary fetches it server-side), and
writes src/data/media.json with each asset's public_id, width, height and format.
The build then requests sized, auto-format versions (f_auto,q_auto,w_...) of them.

Usage:  python scripts/upload_to_cloudinary.py
"""
import hashlib
import json
import os
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read_env():
    env = dict(os.environ)
    path = os.path.join(ROOT, '.env')
    if os.path.exists(path):
        for line in open(path, encoding='utf-8'):
            line = line.strip()
            if line and not line.startswith('#') and '=' in line:
                k, v = line.split('=', 1)
                env.setdefault(k.strip(), v.strip())
    url = env.get('CLOUDINARY_URL')
    if not url:
        sys.exit('CLOUDINARY_URL is not set (put it in .env)')
    p = urllib.parse.urlparse(url)
    return p.username, p.password, p.hostname


def upload(cloud, key, secret, resource, src, public_id):
    params = {
        'public_id': public_id,
        'overwrite': 'true',
        'timestamp': str(int(time.time())),
    }
    to_sign = '&'.join(f'{k}={params[k]}' for k in sorted(params)) + secret
    params['signature'] = hashlib.sha1(to_sign.encode()).hexdigest()
    params['api_key'] = key
    params['file'] = src
    data = urllib.parse.urlencode(params).encode()
    req = urllib.request.Request(
        f'https://api.cloudinary.com/v1_1/{cloud}/{resource}/upload', data=data)
    with urllib.request.urlopen(req, timeout=180) as r:
        return json.load(r)


def main():
    key, secret, cloud = read_env()
    assets = json.load(open(os.path.join(ROOT, 'scripts', 'assets.json')))
    out_path = os.path.join(ROOT, 'src', 'data', 'media.json')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    media = json.load(open(out_path)) if os.path.exists(out_path) else {}
    for name, src in assets.items():
        if name in media:
            continue
        resource = 'video' if '/video/' in src else 'image'
        try:
            r = upload(cloud, key, secret, resource, src, f'ecole/{name}')
        except Exception as e:  # keep going, report at the end
            print('FAILED', name, e)
            continue
        media[name] = {
            'id': r['public_id'], 'v': r['version'], 'type': resource,
            'w': r.get('width'), 'h': r.get('height'), 'fmt': r.get('format'),
            'bytes': r.get('bytes'),
        }
        print(f"ok  {name:45} {r.get('width')}x{r.get('height')} {r.get('bytes', 0) // 1024} KB")
        json.dump(media, open(out_path, 'w'), indent=1)
    print('cloud:', cloud, '| assets:', len(media), '/', len(assets))


if __name__ == '__main__':
    main()
