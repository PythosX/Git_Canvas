# ⚡ GitCanvas

<p align="center">
  <b>Build Your Identity. Showcase Your Code.</b>
  <br/>
  A creative GitHub profile builder designed for developers who want their work to stand out.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-Powered-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />
</p>

---

[Customize your own Profile](https://git-canvas-pythosx.vercel.app)<br>
[live Demo](https://github.com/PythosX/Test_GitCanvas)

## 🚀 About GitCanvas

Your GitHub profile is more than just a README. It's your developer identity.

**GitCanvas** is a visual GitHub profile README generator that helps developers create expressive, personalized and professional GitHub profiles without manually writing complex Markdown or SVG code.

Customize your profile, explore developer-inspired themes, organize your projects and showcase your coding journey through a live visual editor.

## ✨ Features

- **Live Profile Editor** — Customize your GitHub profile with an interactive preview.
- **Developer Themes** — Explore five carefully designed developer-inspired colour themes.
- **Custom Colours** — Create your own palette using custom colours or image-based colour extraction.
- **Drag & Drop Editor** — Rearrange, hide and customize profile sections.
- **Project Showcase** — Highlight your repositories and projects.
- **GitHub Statistics** — Display coding activity, contributions and repository statistics.
- **Expressive Components** — Add social links, technology stacks, buttons and more.
- **Multiple Shapes** — Customize avatars, project cards and social icons.
- **Animations** — Add subtle motion and typing effects.
- **Templates** — Start with existing profile layouts.
- **Share & Remix** — Share your configuration and remix other profiles.
- **Automatic Updates** — Refresh profile statistics through GitHub Actions.
- **ZIP Export** — Download your complete generated profile setup.
- **GitHub Installation** — Install your generated profile directly into GitHub.

## 🎨 GitCanvas Themes

Give your developer profile its own personality.

| Theme | Style |
|---|---|
| 🟢 Cyber Terminal | Neon cyan, violet and lime |
| 💚 Hacker Workstation | Terminal-inspired green |
| 🟣 Quantum Fusion | Purple, cyan and pink |
| 💗 Synthwave Developer | Neon pink and futuristic purple |
| 🔵 Arctic Developer | Ice blue and professional steel |

Every theme supports carefully designed light and dark variants.

You can also create your own custom colour palette.

## 🖥️ How It Works

1. Enter your GitHub username.
2. Connect your GitHub account or use the available download workflow.
3. Customize your profile sections.
4. Select a theme and personalize your colours.
5. Preview your profile in real time.
6. Download your generated ZIP or install it into GitHub.
7. Let the GitHub Actions workflow refresh your profile statistics.

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- Material Color Utilities
- Motion
- Material Symbols
- Simple Icons
- GitHub API
- GitHub Actions

## 📂 Project Structure

```text
GitCanvas/
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── editors.tsx
│   │   ├── styles.css
│   │   ├── presets.ts
│   │   └── i18n.ts
│   ├── render/
│   │   ├── palette.ts
│   │   ├── themes.ts
│   │   ├── blocks.ts
│   │   ├── types.ts
│   │   └── index.ts
│   └── main.tsx
├── action/
├── proxy/
├── scripts/
├── docs/
├── fonts/
├── .github/
├── package.json
└── README.md
```

## ⚙️ Local Development

**Requirements:** Node.js 20 or newer.

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd GitCanvas
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## 🔄 Automated Profile Updates

GitCanvas includes a GitHub Actions workflow for refreshing profile statistics automatically.

The generated workflow can:

- Refresh GitHub statistics.
- Update repository information.
- Regenerate profile SVG assets.
- Commit changes when generated data changes.

The generated workflow currently uses the upstream `metawka/expressive-profile@v1` action. Deploying your own action requires updating that reference to your published action.

## 🌟 Project Vision

GitCanvas aims to make GitHub profiles more expressive, creative and personal.

Whether you're a student, beginner, open-source contributor or experienced developer, your profile should reflect your work and personality.

**Your code tells a story. Let your profile tell it better.**

## 🤝 Contributing

Contributions, ideas and improvements are welcome.

You can contribute by:

- Suggesting new themes.
- Improving existing components.
- Reporting bugs.
- Enhancing documentation.
- Submitting feature requests.

## 📜 License

This project is distributed under the MIT License.

See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <b>GitCanvas</b>
  <br/>
  Build Your Identity. Showcase Your Code. ⚡
</p>
