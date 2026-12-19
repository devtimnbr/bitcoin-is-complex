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

The reference to the previous block is not a simple page number but the cryptographic hash of that block's entire content. Each new block therefore confirms everything that came before it. Change anything in the past and every later reference stops matching.

![Diagram of three linked blocks. Each block holds the hash of the previous block, a timestamp, a nonce and a Tx_Root, which combines the hashes of all transactions in a tree](./images/bitcoin-block-data.png)
*Each block stores the hash of its predecessor (Prev_Hash) and a single hash over all its transactions (Tx_Root). Graphic: Matthäus Wander, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bitcoin_Block_Data.png)*

## Decentralization and the Role of Nodes

In a traditional system, a central authority keeps the ledger and decides which transactions are valid. A bank, for example, holds the only authoritative record of its customers' balances, and everyone has to trust that it is correct.

Bitcoin has no such authority. Instead, anyone can run a node: a computer that stores a full copy of the blockchain and checks every transaction and block against the rules on its own. A node takes nothing on faith; it rejects whatever breaks the rules, no matter who sent it. Because nodes are run by individuals, companies and organizations in many countries, there is no single point of failure, and no one has to trust anyone else's copy.

## Transaction Verification and Consensus

When you send a transaction, it is broadcast to the network. Nodes check it (is the signature valid, are the coins unspent?) and pass it on. Miners collect valid transactions into a candidate block and compete through proof-of-work to add it to the chain. Nodes accept the valid chain with the most accumulated work, and that rule is what prevents the same coins from being spent twice.

This solves a problem computer scientists had worked on for decades, known as the Byzantine Generals Problem: how can participants who do not know or trust each other agree on one version of the truth, even if some of them lie? Bitcoin's answer is to tie agreement to work. Since work costs real resources, rewriting history would cost more than the honest majority has invested.

## Transparency and Immutability

Every block is public. Anyone can audit the entire history and verify the total supply for themselves, something no one can do with the balance sheet of a central bank. And because each block is cryptographically linked to the previous one, history cannot be quietly edited.

The older a transaction is, the more blocks sit on top of it and the more work an attacker would have to redo. That is why recipients of large payments often wait for several confirmations, usually six blocks, before they treat a payment as final.

This is the key difference from a traditional database, where an administrator can change or delete records at will. In Bitcoin there is no administrator. Changing the past would mean outcompeting the rest of the network. The price is efficiency: a database maintained in one place is much faster. A blockchain only makes sense where no central party can or should be trusted, and money is exactly such a case.

## Programmability

Bitcoin transactions are small programs written in a language called Script. It is deliberately limited, which keeps it predictable and secure, but it still allows conditions such as multi-signature wallets, time locks and payment channels.

In practice, a payment can require two of three signatures, so that losing one key does not mean losing the funds. It can be locked until a certain date, or released only when a secret is revealed. These rules execute without intermediaries, and they are the building blocks for everything built on top of Bitcoin, including the Lightning Network.

## Scalability and Technical Challenges

Every node checks every transaction, and a new block arrives only every ten minutes or so. That makes the base layer secure but slow, with limited capacity: only a handful of transactions per second, compared with thousands in card networks.

This limit is intentional. Bigger or faster blocks would make the blockchain grow faster, and running a node would become too expensive for ordinary users. Fewer nodes would mean less independent verification, and decentralization would erode. Rather than giving up decentralization for speed, Bitcoin scales in layers. The Lightning Network, built on top of the blockchain, lets users make fast, cheap payments off-chain and only settle the final result on-chain.

## Bitcoin's Layered Architecture

The OSI model describes computer networks as seven layers, from physical cables at the bottom to the applications people use at the top. Each layer relies on the one below and adds what it lacks. The internet works this way, and Bitcoin follows the same idea.

![The seven layers of the OSI model, from Physical to Application](./images/osi-layer.png)

Layer 1, the blockchain, is the foundation: slow, conservative and extremely secure, comparable to the physical layer. Layer 2, the Lightning Network, adds speed and usability on top, like the higher OSI layers. Two parties open a payment channel secured on the blockchain and can then exchange any number of payments almost instantly. Only opening and closing the channel are recorded on Layer 1.

Nobody expects a fiber optic cable to display websites; it only has to carry bits reliably. In the same way, Bitcoin's base layer does not have to be fast, as long as it is secure. Separating concerns this way lets each layer stay good at one thing, an approach that made the internet scale and may do the same for Bitcoin.

## Conclusion

Bitcoin combines well-known pieces of computer science (cryptography, peer-to-peer networking, distributed consensus) into something new: a shared ledger nobody owns and nobody can rewrite. None of these pieces was invented for Bitcoin; the breakthrough was combining them so that strangers can agree without trusting each other. Its layered design keeps the foundation simple and secure while leaving room to build on top.
