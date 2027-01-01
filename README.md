# Monsoon Ghimire — Portfolio

Personal website of Monsoon Ghimire, a science student and aspiring developer in Nepal. It presents my skills, certificates and projects.

[Visit portfolio](https://monsoonghimire.com.np/) · [GitHub profile](https://github.com/monsoonghimire)

## Featured project

[**GPA Nepal**](https://gpa.monsoonghimire.com.np/) — an unofficial GPA calculator for BLE, SEE and NEB Class 12 students.

[![GPA Nepal calculator preview](assets/projects/gpa-nepal.webp)](https://gpa.monsoonghimire.com.np/)

[View site](https://gpa.monsoonghimire.com.np/) · [Source code](https://github.com/monsoonghimire/gpa-nepal)

## Development

Built with HTML, CSS and JavaScript. Node.js generates the static pages; there are no runtime framework dependencies.

```sh
git clone --branch redesign/portfolio-v2 https://github.com/monsoonghimire/Monsoon.git
cd Monsoon
python3 -m http.server 8000 --bind 127.0.0.1
```

Open the local preview at port 8000. After editing the source, rebuild with Node.js 20+:

```sh
node scripts/build.js
node scripts/build.js --check
```

Before sharing changes, check responsive layouts, keyboard navigation, no-JavaScript behavior, browser errors and `git diff --check`.

See [maintenance guide](docs/maintenance.md), [security notes](docs/security.md) and [repository instructions](AGENTS.md). GitHub Pages serves `main`; development uses `redesign/portfolio-v2`. Production releases require explicit approval.

