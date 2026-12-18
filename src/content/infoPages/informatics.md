---
title: 'Informatics'
subtitle: 'The Technical Foundation'
description: "Under the hood, Bitcoin is a distributed system: thousands of computers that don't know or trust each other, yet agree on one shared history. This chapter looks at how the blockchain, nodes and consensus make that possible, and how Bitcoin scales in layers."
teaser: 'Learn how blockchain, nodes and consensus let strangers agree on one shared history, and how Bitcoin scales in layers.'
order: 4
heroImg: './images/informatics.webp'
heroImgAlt: 'The raw hexadecimal data of the Bitcoin genesis block, including the headline "The Times 03/Jan/2009 Chancellor on brink of second bailout for banks"'
heroImgSrc: 'https://commons.wikimedia.org/wiki/File:Bitcoin-Genesis-block.svg'
---

## Understanding Blockchain Technology

A blockchain is a ledger that only ever grows. Transactions are grouped into blocks, and every block references the one before it, back to the very first block, the genesis block of January 2009. The result is an unbroken, ordered history of every transaction ever made.

## Decentralization and the Role of Nodes

In a traditional system, a central authority keeps the ledger and decides which transactions are valid. Bitcoin has no such authority. Instead, anyone can run a node: a computer that stores a full copy of the blockchain and checks every transaction and block against the rules on its own. There is no single point of failure, and no one has to trust anyone else's copy.

## Transaction Verification and Consensus

When you send a transaction, it is broadcast to the network. Nodes check it (is the signature valid, are the coins unspent?) and pass it on. Miners collect valid transactions into a candidate block and compete through proof-of-work to add it to the chain. Nodes accept the valid chain with the most accumulated work, and that rule is what prevents the same coins from being spent twice.

## Transparency and Immutability

Every block is public. Anyone can audit the entire history and verify the total supply for themselves. And because each block is cryptographically linked to the previous one, history cannot be quietly edited.

This is the key difference from a traditional database, where an administrator can change or delete records at will. In Bitcoin there is no administrator. Changing the past would mean outcompeting the rest of the network.

## Programmability

Bitcoin transactions are small programs written in a language called Script. It is deliberately limited, which keeps it predictable and secure, but it still allows conditions such as multi-signature wallets, time locks and payment channels. These rules execute without intermediaries, and they are the building blocks for everything built on top of Bitcoin.

## Scalability and Technical Challenges

Every node checks every transaction, and a new block arrives only every ten minutes or so. That makes the base layer secure but slow, with limited capacity. Rather than giving up decentralization for speed, Bitcoin scales in layers. The Lightning Network, built on top of the blockchain, lets users make fast, cheap payments off-chain and only settle the final result on-chain.

## Bitcoin's Layered Architecture

The OSI model describes computer networks as seven layers, from physical cables at the bottom to the applications people use at the top. Each layer relies on the one below and adds what it lacks. The internet works this way, and Bitcoin follows the same idea.

![The seven layers of the OSI model, from Physical to Application](./images/osi-layer.png)

Layer 1, the blockchain, is the foundation: slow, conservative and extremely secure, comparable to the physical layer. Layer 2, the Lightning Network, adds speed and usability on top, like the higher OSI layers. Separating concerns this way lets each layer stay good at one thing, an approach that made the internet scale and may do the same for Bitcoin.

## Conclusion

Bitcoin combines well-known pieces of computer science (cryptography, peer-to-peer networking, distributed consensus) into something new: a shared ledger nobody owns and nobody can rewrite. Its layered design keeps the foundation simple and secure while leaving room to build on top.
