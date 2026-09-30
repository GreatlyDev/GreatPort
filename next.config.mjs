/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/resume/download',
        headers: [
          { key: 'Content-Type', value: 'application/pdf' },
          { key: 'Content-Disposition', value: 'attachment; filename="Great-Anthony_Umukoro_Resume.pdf"' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/resume/download',
        destination: '/assets/Great-Anthony_Umukoro_Resume.pdf',
      },
    ]
  },
}

export default nextConfig
