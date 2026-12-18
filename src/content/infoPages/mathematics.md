---
title: 'Mathematics'
subtitle: 'The Security Foundation'
description: "Bitcoin's security does not rest on guards, laws or trust in a company. It rests on mathematics. Cryptographic signatures prove ownership, hash functions make the history tamper-evident, and proof-of-work makes rewriting that history prohibitively expensive."
teaser: 'Discover the cryptography, hash functions and proof-of-work that keep Bitcoin secure without anyone in charge.'
order: 3
heroImg: './images/mathematics.webp'
heroImgAlt: 'Illustration of a box labeled SHA-256 turning chaotic numbers into colorful Bitcoin symbols'
heroImgSrc: 'https://bitcoinmagazine.com/culture/what-psychedelics-bitcoin-have-in-common'
---

## Public-Key Cryptography

Every Bitcoin user holds a pair of keys. The private key stays secret and is used to sign transactions. The public key, from which a receiving address is derived, can be shared freely.

The private key is nothing more than a very large random number. The public key is calculated from it on an elliptic curve called secp256k1. That calculation is easy in one direction and practically impossible to reverse: any computer can derive the public key in milliseconds, but no computer can work backwards from the public key to the private one. This asymmetry is what makes ownership possible without a bank or registry.

When you send bitcoin, your wallet signs the transaction with your private key. Anyone on the network can check that signature against your public key and confirm that the owner really authorized the payment, without ever seeing the private key. The signature is valid only for exactly that transaction; change a single digit and it fails. Forging a signature would mean solving a mathematical problem no computer can solve in any realistic time.

## Hash Functions and SHA-256

A hash function turns data of any size into a fixed-length fingerprint. Bitcoin uses SHA-256 (Secure Hash Algorithm, 256 bit), which produces a 256-bit output, usually written as 64 hexadecimal characters. Like a fingerprint that identifies a person without containing the person, a hash identifies data without revealing it. Three properties make it useful:

- **Deterministic:** the same input always produces the same hash, so anyone can verify data by hashing it again. Thousands of nodes checking the same block always reach exactly the same result.
- **Avalanche effect:** change a single character of the input and the hash changes completely and unpredictably. About half of all output bits flip.
- **One-way:** there is no practical way to get from a hash back to the input that produced it. This is also why mining has no shortcut.

Each block in the blockchain contains the hash of the block before it. Change one transaction in an old block and its hash changes, which breaks the link to every block that follows. Within a block, all transactions are combined into a single hash as well, so even the smallest edit shows up immediately. To hide the change, an attacker would have to redo all of those blocks. The next section explains why that is so hard.

## A Ridiculous Amount of Numbers

SHA-256 has 2<sup>256</sup> possible outputs, roughly 1.16 × 10<sup>77</sup>. That comes close to the estimated number of atoms in the observable universe. Finding two inputs with the same hash (a collision) or guessing an input for a given hash is so unlikely that it can be treated as impossible.

To put it differently: if every computer on Earth did nothing but calculate hashes for billions of years, the chance of hitting a collision by accident would still be negligible. The security does not rely on keeping a method secret. The algorithm is public; the protection comes from the sheer size of the search space.

<iframe src="https://www.youtube-nocookie.com/embed/S9JGmA5_unY" title="3Blue1Brown: How secure is 256 bit security?" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Proof-of-Work

Proof-of-work is how the network agrees on which block comes next. Miners repeatedly hash a candidate block, changing a small number called the nonce each time, until the result falls below a target value. Because the output of SHA-256 is unpredictable, there is no shortcut: the only way to find a valid hash is to guess, trillions of times per second.

The elegance lies in the asymmetry. Finding a valid hash takes enormous effort, but checking it takes a single calculation. Anyone with an ordinary computer can verify the work of the largest mining operations in the world.

Who finds the next block is therefore a matter of probability, proportional to the computing power a miner contributes. A miner with 10 percent of the total computing power finds about 10 percent of the blocks, but no one knows in advance who will find the next one. The winner adds the block and earns newly created bitcoin plus the transaction fees. Every 2,016 blocks, roughly every two weeks, the network adjusts the difficulty so that a new block is found roughly every ten minutes, no matter how much computing power joins or leaves.

## Halving and Scarcity

About every four years, or every 210,000 blocks, the reward for mining a block is cut in half. This "halving" is what limits the total supply to 21 million bitcoin. The reward started at 50 bitcoin per block in 2009 and has since fallen to 25, 12.5, 6.25 and, since April 2024, 3.125.

The 21 million is not an arbitrary number, but the sum of a simple series: 210,000 blocks × (50 + 25 + 12.5 + …) = 210,000 × 100 = 21,000,000. Around the year 2140 the reward falls below the smallest unit of bitcoin, and issuance ends. The schedule is known in advance and cannot be changed by any single party, which makes Bitcoin's scarcity predictable in a way no fiat currency is.

## Conclusion

Bitcoin replaces trust in institutions with trust in mathematics. Signatures prove who owns what, hashes make the past tamper-evident, and proof-of-work makes rewriting it too expensive to attempt. None of this depends on secrecy or on anyone's good intentions, only on mathematical problems that have resisted every attempt at a solution for decades. Anyone can check all of this independently; that is what makes the system secure without anyone in charge.
