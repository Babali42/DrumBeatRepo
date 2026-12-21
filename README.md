# 🥁 Drum Beat Repository

[![CI](https://github.com/Babali42/DrumBeatRepo/actions/workflows/angular-deploy-github-pages.yml/badge.svg)](https://github.com/Babali42/DrumBeatRepo/actions/workflows/angular-deploy-github-pages.yml)
[![License](https://img.shields.io/github/license/Babali42/DrumBeatRepo)](LICENSE)
[![Good First Issues](https://img.shields.io/github/issues/Babali42/DrumBeatRepo/good%20first%20issue)](https://github.com/Babali42/DrumBeatRepo/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)
[![Last Commit](https://img.shields.io/github/last-commit/Babali42/DrumBeatRepo)](https://github.com/Babali42/DrumBeatRepo/commits/main)
[![All Contributors](https://img.shields.io/github/all-contributors/babali42/drumbeatrepo?color=ee8449&style=flat-square)](#contributors)

*A library of drum patterns for music lovers / Une bibliothèque rythmique pour les mélomanes 🎵*

Welcome to **Drum Beat Repository**, a web-based project for musicians to explore and create drum patterns. Built with **Angular** and the **Web Audio API**, this interactive tool delivers a smooth, in-browser drum sequencing experience.

👉 **Try it now:** [www.drumbeatrepo.com](https://www.drumbeatrepo.com/#/)

<img width="1166" height="591" alt="App Screenshot" src="https://github.com/user-attachments/assets/f205e3a2-d259-44c4-b86b-01c5a5e784e3" />


## Requirements

1. Scala Engine `./engine` : [Scala](https://www.scala-lang.org/) and its build tool [sbt](https://www.scala-sbt.org/)
2. Angular Application `./frontend`: [Node.js](https://nodejs.org/fr)


```bash
git clone https://github.com/Babali42/DrumBeatRepo.git

cd DrumBeatRepo/

cd engine/
sbt fastLinkJS

cd ../frontend/
npm run start
```

## Open in codespace (see [wiki](https://github.com/Babali42/DrumBeatRepo/wiki/Open-repository-in-GitHub-Codespace) for more details)

1. On the repo page, click the **Code** button → **Codespaces** tab → **Create codespace on main**.
2. A Codespace starts automatically. First creation takes a few minutes.
3. A setup exists also for the scala engine code (see [the same wiki page](https://github.com/Babali42/DrumBeatRepo/wiki/Open-repository-in-GitHub-Codespace))

## 🚀 Quick Start

### 1. Engine (Scala)

#### Why ?

This scala engine is the core of the application, with the command/state modelling in a functional programming way.

> It's my first scala project, I'm open to feedbacks, and PR !

#### Go into directory

Open a terminal in folder : `cd engine/`

#### How to test it

- Run all tests : `sbt testFull`
- Continously run tests : `sbt "~test"`

#### How to link it to Angular

- Build a js file in the frontend project directory :
`sbt fastLinkJS` or `sbt fullLinkJS` 

### 2. Frontend (Angular)

#### Go into directory

Open a terminal in folder : `cd frontend/`

#### How to test it

- Run (angular) karma tests : `npm run test`
- Run vitest tests : `npm run test-vitest`
- Vitest specs (*.spec.vite.ts) can use Angular TestBed; the test environment is set up in src/test-setup.vite.ts (example: src/app/ui/services/space-bar-behaviour/player.events.service.spec.vite.ts)

➡️ App runs at: `http://localhost:4200`

## Contributing

Everyone is welcome — devs, musicians, designers.

### 🔍 Find something to work on

* Browse issues: <https://github.com/Babali42/DrumBeatRepo/issues>
* Start with: `good first issue`

### 🥁 Add a drum beat

* Pick a missing genre
* Either:
    * Comment on <https://github.com/Babali42/DrumBeatRepo/issues/270>
    * Or implement it directly and open a PR

## Contribution Workflow

1. Fork + create branch from `main`
2. Make changes
3. ✅ Pass all tests
4. Open a Pull Request

## Contributors

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/GiaHuy0031"><img src="https://avatars.githubusercontent.com/u/118426220?v=4&size=100" width="100px" height="100px" alt="GiaHuy0031"/><br /><sub><b>GiaHuy0031</b></sub></a><br /><a href="#code-GiaHuy0031" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/khg051203"><img src="https://avatars.githubusercontent.com/u/163498317?v=4&size=100" width="100px" height="100px" alt="Kireo"/><br /><sub><b>Kireo</b></sub></a><br /><a href="#code-khg051203" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Konscept440"><img src="https://avatars.githubusercontent.com/u/26309656?v=4&size=100" width="100px" height="100px" alt="Konscept440"/><br /><sub><b>Konscept440</b></sub></a><br /><a href="#audio-Konscept440" title="Audio">🔊</a> <a href="#design-Konscept440" title="Design">🎨</a> <a href="#example-Konscept440" title="Examples">💡</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Linasti"><img src="https://avatars.githubusercontent.com/u/6755695?v=4&size=100" width="100px" height="100px" alt="Linasti"/><br /><sub><b>Linasti</b></sub></a><br /><a href="#ideas-Linasti" title="Ideas, Planning, & Feedback">🤔</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/jpeg729"><img src="https://avatars.githubusercontent.com/u/3158606?v=4&size=100" width="100px" height="100px" alt="jpeg729"/><br /><sub><b>jpeg729</b></sub></a><br /><a href="#ideas-jpeg729" title="Ideas, Planning, & Feedback">🤔</a> <a href="#code-jpeg729" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/bLeclercDev"><img src="https://avatars.githubusercontent.com/u/22742559?v=4&size=100" width="100px" height="100px" alt="bLeclercDev"/><br /><sub><b>bLeclercDev</b></sub></a><br /><a href="#code-bLeclercDev" title="Code">💻</a> <a href="#design-bLeclercDev" title="Design">🎨</a> <a href="#ideas-bLeclercDev" title="Ideas, Planning, & Feedback">🤔</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/PelinEnginDuran"><img src="https://avatars.githubusercontent.com/u/143960111?v=4&size=100" width="100px" height="100px" alt="Pelin Engin Duran"/><br /><sub><b>Pelin Engin Duran</b></sub></a><br /><a href="#code-PelinEnginDuran" title="Code">💻</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><img src="" width="100px" height="100px" alt="Slaiker"/><br /><sub><b>Slaiker</b></sub><br /><a href="#ideas-Slaiker" title="Ideas, Planning, & Feedback">🤔</a> <a href="#audio-Slaiker" title="Audio">🔊</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/thomasbarbier1"><img src="https://avatars.githubusercontent.com/u/119683525?v=4&size=100" width="100px" height="100px" alt="Thomas Barbier"/><br /><sub><b>Thomas Barbier</b></sub></a><br /><a href="#example-thomasbarbier1" title="Examples">💡</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/ambitiouss22"><img src="https://avatars.githubusercontent.com/u/172111320?v=4&size=100" width="100px" height="100px" alt="Avnee Dadhich"/><br /><sub><b>Avnee Dadhich</b></sub></a><br /><a href="#code-ambitiouss22" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://portfolio-omega-beige-50.vercel.app/"><img src="https://avatars.githubusercontent.com/u/266044395?v=4&size=100" width="100px" height="100px" alt="Draoui Haroun"/><br /><sub><b>Draoui Haroun</b></sub></a><br /><a href="#code-Draoui-Haroun" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/proindra"><img src="https://avatars.githubusercontent.com/u/197482947?v=4&size=100" width="100px" height="100px" alt="Prajwal"/><br /><sub><b>Prajwal</b></sub></a><br /><a href="#code-proindra" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/harshvardhan-kurade"><img src="https://avatars.githubusercontent.com/u/223208897?v=4&size=100" width="100px" height="100px" alt="Harshvardhan Kurade"/><br /><sub><b>Harshvardhan Kurade</b></sub></a><br /><a href="#code-harshvardhan-kurade" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/luisaromero"><img src="https://avatars.githubusercontent.com/u/48934446?v=4&size=100" width="100px" height="100px" alt="luisaromero"/><br /><sub><b>luisaromero</b></sub></a><br /><a href="#code-luisaromero" title="Code">💻</a> <a href="#design-luisaromero" title="Design">🎨</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/DivyaMhatre6"><img src="https://avatars.githubusercontent.com/u/222040082?v=4&size=100" width="100px" height="100px" alt="Divya Dattaram Mhatre"/><br /><sub><b>Divya Dattaram Mhatre</b></sub></a><br /><a href="#code-DivyaMhatre6" title="Code">💻</a> <a href="#design-DivyaMhatre6" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/kirti7617"><img src="https://avatars.githubusercontent.com/u/220924927?v=4&size=100" width="100px" height="100px" alt="kirti7617"/><br /><sub><b>kirti7617</b></sub></a><br /><a href="#code-kirti7617" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/fraydo23"><img src="https://avatars.githubusercontent.com/u/107651442?v=4&size=100" width="100px" height="100px" alt="fraydo23"/><br /><sub><b>fraydo23</b></sub></a><br /><a href="#code-fraydo23" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/devwez"><img src="https://avatars.githubusercontent.com/u/108820288?v=4&size=100" width="100px" height="100px" alt="Weza Mwiwa"/><br /><sub><b>Weza Mwiwa</b></sub></a><br /><a href="#code-devwez" title="Code">💻</a> <a href="#design-devwez" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/maevainnocent"><img src="https://avatars.githubusercontent.com/u/115999764?v=4&size=100" width="100px" height="100px" alt="Maeva Innocent"/><br /><sub><b>Maeva Innocent</b></sub></a><br /><a href="#code-maevainnocent" title="Code">💻</a> <a href="#audio-maevainnocent" title="Audio">🔊</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/akshay-sarkar"><img src="https://avatars.githubusercontent.com/u/4909128?v=4&size=100" width="100px" height="100px" alt="Akshay Sarkar"/><br /><sub><b>Akshay Sarkar</b></sub></a><br /><a href="#code-akshay-sarkar" title="Code">💻</a> <a href="#test-akshay-sarkar" title="Tests">⚠️</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://vzan2012.github.io/"><img src="https://avatars.githubusercontent.com/u/13725828?v=4&size=100" width="100px" height="100px" alt="Deepak Guptha"/><br /><sub><b>Deepak Guptha</b></sub></a><br /><a href="#code-vzan2012" title="Code">💻</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/CarlosSac"><img src="https://avatars.githubusercontent.com/u/98776390?v=4&size=100" width="100px" height="100px" alt="Carlos Sac"/><br /><sub><b>Carlos Sac</b></sub></a><br /><a href="#code-CarlosSac" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/rafiatasafi"><img src="https://avatars.githubusercontent.com/u/150696765?v=4&size=100" width="100px" height="100px" alt="Rafia Tasafi"/><br /><sub><b>Rafia Tasafi</b></sub></a><br /><a href="#audio-rafiatasafi" title="Audio">🔊</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://portfolio.zamijah-shakeurtomp.workers.dev/"><img src="https://avatars.githubusercontent.com/u/73080423?v=4&size=100" width="100px" height="100px" alt="Zamijah Shakeur-Tompkins"/><br /><sub><b>Zamijah Shakeur-Tompkins</b></sub></a><br /><a href="#audio-zami116" title="Audio">🔊</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/wadgaonkarrutuja43-bot"><img src="https://avatars.githubusercontent.com/u/229452980?v=4&size=100" width="100px" height="100px" alt="wadgaonkarrutuja43-bot"/><br /><sub><b>wadgaonkarrutuja43-bot</b></sub></a><br /><a href="#code-wadgaonkarrutuja43-bot" title="Code">💻</a> <a href="#test-wadgaonkarrutuja43-bot" title="Tests">⚠️</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

- **Louison** for the ideation of the very first version of this app
- **Etienne** for the testing and the dub beat pattern
- **[Damien Musy](https://Damien-musy.fr)** for the blazing fast mobile ui sketch !

## License

- **Code**: Licensed under the [GNU General Public License](./LICENSE).  
- **Non-code content** (UI concepts, beats, etc.): Licensed under a [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/) license.
