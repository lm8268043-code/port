import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
 
export const alt = 'Bhumika Tewari - Full-Stack & AI Engineer'
export const size = {
  width: 1200,
  height: 630,
}
 
export const contentType = 'image/png'
 
export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(to bottom right, #0a0a0a, #1a1a1a)',
          padding: '40px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
          }}
        >
          <div
            style={{
              fontSize: 80,
              fontWeight: 'bold',
              background: 'linear-gradient(to right, #3b82f6, #8b5cf6, #ec4899)',
              backgroundClip: 'text',
              color: 'transparent',
              display: 'flex',
            }}
          >
            Bhumika Tewari
          </div>
          <div
            style={{
              fontSize: 48,
              color: '#9ca3af',
              display: 'flex',
            }}
          >
            Full-Stack & AI Engineer
          </div>
          <div
            style={{
              fontSize: 24,
              color: '#6b7280',
              maxWidth: '800px',
              textAlign: 'center',
              display: 'flex',
            }}
          >
            Building intelligent solutions at the intersection of AI, data engineering, and cybersecurity
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
