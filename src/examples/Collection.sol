// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract Collection is ERC721, Ownable {
    uint256 public totalSupply;

    constructor() ERC721("Collection", "COL") Ownable(msg.sender) {}

    function mint(address recipient) external onlyOwner {
        uint256 tokenId = ++totalSupply;
        _safeMint(recipient, tokenId);
    }
}
