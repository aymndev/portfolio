/** @type {import('next').NextConfig} */
import path from 'path';

const nextConfig = {
  // Make turbopack.root an absolute path so Turbopack doesn't try to
  // resolve a relative directory that exits the project root.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;

