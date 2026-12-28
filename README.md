# Portfolio site

A static site: no build step. Open `index.html` through any web server.

- `index.html`: the home page. Projects are a list near the bottom of the file.
- `lab/`: one page per experiment, running A-Frame 1.8.0 from `vendor/`, so nothing depends on another site staying up.
- `img/`: project stills and lab thumbnails.
- `clips/`: short silent clips for the project cards.

To add an experiment, copy a page in `lab/`, put its media in `lab/media/`, and add a line to the `lab` list in `index.html`.

To publish: Settings, Pages, Deploy from a branch, `main`, `/ (root)`. A custom domain goes in the same screen.
