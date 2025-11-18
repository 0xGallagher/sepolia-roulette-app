import pkg from "hardhat";
const { ethers } = pkg;

async function main() {
  const Contract = await ethers.getContractFactory("Roulette");
  const contract = await Contract.deploy();
  await contract.deployed();
  console.log("Roulette deployed to:", contract.address);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});