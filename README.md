# Bitcoin Is Complex

## Introduction

**Bitcoin Is Complex** is a comprehensive educational resource that delves deep into the intricate world of Bitcoin. This project is a part of the CS50 Harvard course and offers a captivating exploration of the science, mathematics, economics, informatics, physics, biology, and monetary history behind Bitcoin. It aims to help you gain a holistic understanding of this groundbreaking digital currency.

## Getting Started

Visit the [Bitcoin Is Complex Website](https://bitcoin-is-complex.com) to begin your exploration. The website offers dedicated subpages for various aspects of Bitcoin, allowing you to choose your path:

- **Money History:** Explore Bitcoin's place in the history of money.
- **Economics:** Understand the economic principles shaping Bitcoin's value and potential.
- **Mathematics:** Dive into the mathematical algorithms securing Bitcoin's network.
- **Informatics:** Learn about the technical aspects of blockchain technology.
- **Physics:** Examine the energy consumption and environmental impact of Bitcoin mining.
- **Biology:** Discover the decentralized nature of Bitcoin's network and its parallels with biological systems.

## Contributing

I welcome contributions! If you have insights, resources, or improvements to share, please feel free to contribute to this project. Fork the repository, make your changes, and submit a pull request.

## Creator

This project was created by Tim Neubauer as a part of the CS50 Harvard course.

## Acknowledgments

I would like to acknowledge the inspiration and knowledge derived from the CS50 Harvard course and all the contributors who have helped make this project possible.

I'd like to extend my heartfelt thanks to derHelper ([x](https://twitter.com/derHelper), [YouTube](https://www.youtube.com/@derHelper)) for inspiring me and planting the seed of this project in my mind. The idea to create this website was born after watching one of his enlightening videos.

Thank you for joining us on this exploration of the complexity of Bitcoin!

## Development

Requires Node.js 22.23.4 or newer (see `.node-version`).

```sh
npm install
npm run dev     # local dev server
npm run build   # static build into dist/
npm run check   # type check
```

Built with Astro 7 and Tailwind CSS 4. The chapters live as Markdown in `src/content/infoPages/`; their order, teaser and hero image are set in the frontmatter (schema in `src/content.config.ts`).
