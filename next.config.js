const path = require('path')

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    // Use this app directory as the project root so module resolution (e.g. tailwindcss)
    // does not use the parent workspace folder where dependencies are not installed.
    root: __dirname,
  },
}

module.exports = nextConfig
