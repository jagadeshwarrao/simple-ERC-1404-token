require('dotenv').config();
const HDWalletProvider = require('@truffle/hdwallet-provider');

const privateKey = process.env.PRIVATE_KEY;
const alchemyUrl = process.env.ALCHEMY_API_URL;

module.exports = {
  networks: {
    sepolia: {
      provider: () => new HDWalletProvider(privateKey, alchemyUrl),
      network_id: 11155111,
      gas: 5500000,
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true
    }
  },
  compilers: {
    solc: {
      version: "0.4.24"
    }
  }
};
