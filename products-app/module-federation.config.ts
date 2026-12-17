import { createModuleFederationConfig } from '@module-federation/vite';

export default createModuleFederationConfig({
  name: 'products',
  filename: 'remoteEntry.js',

  exposes: {
    './ProductList': './src/components/ProductList.tsx',
  },

  shared: ['react', 'react-dom'],

   dts: false,
});