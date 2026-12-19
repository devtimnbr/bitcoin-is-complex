---
title: 'Physics'
subtitle: 'Bitcoin as a Black Hole'
description: "Bitcoin mining uses a lot of energy. That is not a bug but the source of its security. This chapter looks at the physics behind mining: why the energy is spent, where it comes from, and how the laws of thermodynamics protect Bitcoin's history."
teaser: 'Understand why Bitcoin needs energy, where that energy comes from, and how physics makes the network expensive to attack.'
order: 5
heroImg: './images/physics.webp'
heroImgAlt: 'Illustration of a glowing black hole with a Bitcoin symbol at its center, surrounded by orbiting golden coins'
heroImgSrc: 'https://blog.lopp.net/how-to-run-bitcoin-as-a-tor-hidden-service-on-ubuntu'
---

## The Energy-Intensive Mining Process

Mining is a race: miners compute trillions of hashes per second, hoping to be the first to find a valid block and collect the reward. Each of those computations takes electricity. The more miners compete, the higher the difficulty and the more energy the network uses as a whole.

Today this work is done by specialized machines that can do nothing except calculate SHA-256, around the clock. Miners keep adding machines as long as the reward is worth more than the electricity. The network's energy use is therefore not a design flaw but a direct consequence of the value it protects: the more Bitcoin is worth, the more energy goes into securing it.

![An Antminer S9 Bitcoin miner on a metal shelf, with its large fan at the front, glowing green status lights and a separate Bitmain power supply next to it](./images/antminer-s9.jpg)
*An Antminer S9, a machine built for one task only: calculating SHA-256 hashes. Photo: Steve Rainwater, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Antminer_ASIC_Miner.jpeg)*

## The Black Hole Analogy

This energy use is often criticized as waste. But it has a purpose. Like a black hole drawing in everything around it, Bitcoin absorbs energy and turns it into something else: security. The energy spent on each block is what makes that block expensive to replace. It is not lost; it is embedded in the history of the chain.

The analogy goes further. A black hole grows with everything it absorbs, and the closer something gets, the harder it is to escape. Every new block adds to the energy buried beneath the older ones. The deeper a transaction lies in the chain, the more energy it would take to pull it back out, until reversing it becomes practically impossible.

## Renewable and Stranded Energy

Critics argue that mining harms the environment. Two points are often missing from that debate. First, miners are price-sensitive and mobile. They seek out the cheapest power available, which is often renewable: hydro, solar and wind in places where it cannot be used otherwise. A mine needs nothing but electricity and an internet connection, so it can be built next to a remote dam or wind farm that has no other buyer. That demand can make new renewable projects profitable before other customers arrive.

Second, mining can use energy that would otherwise go to waste. Some miners run on gas that oil fields would flare into the atmosphere, others on surplus power that grids cannot absorb at peak production. Burning that gas for electricity instead of venting it also cuts emissions, because unburned methane is a far stronger greenhouse gas than CO₂. Because a mine can be switched off within seconds, it can also act as a flexible buyer that stabilizes grids with a high share of renewables.

![A large flame of burning natural gas rising from an oil field into a dark evening sky](./images/gas-flare-bakken.jpg)
*Natural gas being flared in the Bakken oil region. Energy like this can power mining instead. Photo: Joshua Doubek, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bakken_Flaring_Gas_at_night.JPG)*

## Thermodynamics and the Cost of Attack

Energy cannot be faked. Copying digital data costs almost nothing, which is exactly why earlier attempts at digital money failed. Proof-of-work ties every block to a physical cost that cannot be copied. To rewrite Bitcoin's history, an attacker would have to redo the proof-of-work of every block they want to change and then outpace the honest network. That requires more computing power than all other miners combined, and with it, a matching amount of hardware and electricity.

The laws of thermodynamics mean there is no shortcut around this cost. Such an attack would take millions of specialized machines that cannot simply be bought on the market, and a power supply on the scale of a whole country. Even if it succeeded, the attacker could not steal other people's coins, only reverse their own recent payments, and the attack would wreck the value of the very bitcoin they were after. The bigger the network, the more expensive an attack becomes, and the more an honest miner earns by simply following the rules instead.

## A Trustless and Secure Network

The result is a system in which you do not have to trust anyone. "Trustless" does not mean that nothing is trustworthy, but that you do not need to rely on any person or institution. You can verify for yourself that the chain you see carries the most accumulated work, and you know that changing it would require an enormous, physically real amount of energy.

In traditional finance, security rests on laws, courts and the integrity of institutions, all of which can change. Physics applies equally to everyone and cannot be overruled by any government. No central authority guarantees Bitcoin's history; physics does.

## Conclusion

Bitcoin's energy consumption is the price of its security, not a side effect. The real question is not whether it uses energy, but whether that security is worth it, and where the energy comes from. Every financial system uses energy, for bank branches, data centers and armored transport; Bitcoin simply makes its cost visible. Miners' growing use of renewable and stranded power suggests the two goals can go together.
