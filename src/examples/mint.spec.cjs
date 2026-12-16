const { expect } = require("chai")
const { ethers } = require("hardhat")

describe("Collection", function () {
  it("restricts minting to the owner", async function () {
    const [, buyer] = await ethers.getSigners()
    const nft = await ethers.deployContract("Collection")
    await nft.waitForDeployment()

    await expect(nft.connect(buyer).mint(buyer.address))
      .to.be.revertedWithCustomError(nft, "OwnableUnauthorizedAccount")
      .withArgs(buyer.address)
    expect(await nft.totalSupply()).to.equal(0n)

    await (await nft.mint(buyer.address)).wait()
    expect(await nft.ownerOf(1n)).to.equal(buyer.address)
    expect(await nft.totalSupply()).to.equal(1n)
  })
})
