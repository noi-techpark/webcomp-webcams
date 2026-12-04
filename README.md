<!--
SPDX-FileCopyrightText: NOI Techpark <digital@noi.bz.it>

SPDX-License-Identifier: CC0-1.0
-->

# Webcomponent Opendatahub Webcams 

[![REUSE Compliance](https://github.com/noi-techpark/webcomp-webcams/actions/workflows/reuse.yml/badge.svg)](https://github.com/noi-techpark/odh-docs/wiki/REUSE#badges)
[![REUSE status](https://api.reuse.software/badge/github.com/noi-techpark/webcomp-webcams)](https://api.reuse.software/info/github.com/noi-techpark/webcomp-webcams)
[![CI/CD](https://github.com/noi-techpark/webcomp-webcams/actions/workflows/main.yml/badge.svg)](https://github.com/noi-techpark/webcomp-webcams/actions/workflows/main.yml)

This webcomponent shows all available webcams from opendatahub which are provided with a valid GPS point on a simple map.

- [Webcomponent Webcams](#webcomponent-opendatahub-webcams)
  - [Usage](#usage)
    - [Attributes](#attributes)
      - [language](#language)
      - [source](#source)
      - [centermap](#centermap)
      - [zoommap](#zoommap)
    - [Pin colors](#pin-colors)
  - [Getting started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Source code](#source-code)
    - [Dependencies](#dependencies)
    - [Environment](#environment)
    - [Build](#build)
  - [Tests and linting](#tests-and-linting)
  - [Deployment](#deployment)
  - [Run with docker](#run-with-docker)
    - [Installation](#installation)
    - [Start the docker containers](#start-the-docker-containers)
    - [Publish a new version of your webcomponent](#publish-a-new-version-of-your-webcomponent)
    - [Stop the docker containers](#stop-the-docker-containers)
    - [Delete your webcomponents from the store](#delete-your-webcomponents-from-the-store)
  - [Information](#information)
    - [Support](#support)
    - [Contributing](#contributing)
    - [Documentation](#documentation)
    - [Boilerplate](#boilerplate)
    - [License](#license)

## Usage

Include the webcomponent script file `dist/webcomp-webcams.min.js` in your HTML and define the web component like this:

```html
<webcomp-webcams language="en" source="idm,dss,panomax,panocloud,feratel,a22" centermap="46.641532,11.355583" zoommap="10"></webcomp-webcams>
<script src="webcomp-webcams.min.js"></script>
```

### Attributes

#### language

Language of the labels, the webcam names and the town search. Available values: "en", "de", "it"  
Type: string  
Default: "en"

#### source

Comma-separated list of webcam sources to show. Available values: "idm", "lts", "dss", "panomax", "panocloud", "feratel", "a22"  
Type: string (multiselect in the webcomponent store)  
Default: all sources. The webcomponent store preselects all sources except "lts".

Only webcams with a GPS position are shown. The LTS webcams currently have no position in the Open Data Hub,
so they do not appear on the map.

#### centermap

Center of the map as latitude and longitude, e.g. "46.7728692,10.7916716"  
Type: string  
Default: "46.7728692,10.7916716"

#### zoommap

Zoom level of the map, e.g. 10  
Type: number  
Default: 10

### Pin colors

The webcam pins are colored by source. A legend is shown on the map when more than one source is visible.

| Source | Color |
|---|---|
| idm | `#2f6fb3` |
| lts | `#97be0e` |
| dss | `#e67e22` |
| panomax | `#7b3fa0` |
| panocloud | `#1497a8` |
| feratel | `#c0392b` |
| a22 | `#5b6573` |

## Getting started

These instructions will get you a copy of the project up and running
on your local machine for development and testing purposes.

### Prerequisites

To build the project, the following prerequisites must be met:

- Node 20 / npm 10 (see `.nvmrc`, e.g. `nvm use`)

For a ready to use Docker environment with all prerequisites already installed and prepared, you can check out the [Run with docker](#run-with-docker) section.

### Source code

Get a copy of the repository:

```bash
git clone https://github.com/noi-techpark/webcomp-webcams.git
```

Change directory:

```bash
cd webcomp-webcams/
```

### Dependencies

Download all dependencies:

```bash
npm install
```

### Environment

Copy `.env.example` to `.env` and adjust the variables if needed:

```bash
cp .env.example .env
```

`TOURISM_BASE_PATH` is the Open Data Hub Tourism API the webcomponent reads webcams and districts from. It is the only variable needed to run the webcomponent.

### Build

Start the development server (with live reload):

```bash
npm run start
```

The application will be served and can be accessed at [http://localhost:8998](http://localhost:8998).

## Tests and linting

There are no test or lint scripts in this project. The CI pipeline (`.github/workflows/main.yml`) checks REUSE compliance, builds the webcomponent and runs the Open Data Hub webcomponent test action.

## Deployment

To create the distributable files, execute the following command:

```bash
npm run build
```

The bundle is written to `dist/webcomp-webcams.min.js`.

Pushes to `main` are deployed to the test webcomponent store, tags starting with `v` (e.g. `v1.2.0`) to production. See `.github/workflows/main.yml`.

## Run with docker

If you want to test the webcomponent on a local instance of the [webcomponent store](https://webcomponents.opendatahub.com/) to make sure that it will run correctly also on the real store.
You can also access the webcomponent running in a simple separated docker container outside of the store.

The `app` container (Node 20) runs the webpack dev server with `public/index.html` on port `APP_PORT` (default 8998). It only needs the `.env` file from the [Environment](#environment) section:

```bash
docker compose up app
```

The other containers run a local copy of the webcomponent store on port `FRONTEND_PORT` (default 8999). They need additional variables (ports, `WC_VERSION`, Keycloak and database settings) that are not part of this project's `.env.example`. Copy them into your `.env` from the [boilerplate `.env.example`](https://github.com/noi-techpark/webcomp-boilerplate/blob/main/.env.example).

### Installation

Install [Docker](https://docs.docker.com/install/) (with Docker Compose) locally on your machine.

### Start the docker containers
- Create a .env file and add the store variables from the [boilerplate `.env.example`](https://github.com/noi-techpark/webcomp-boilerplate/blob/main/.env.example): <br>
  `cp .env.example .env`
- [Optional] Adjust port numbers in .env if they have conflicts with services already running on your machine
- Build the webcomponent, so the store can pick up the `dist` folder: <br>
  `npm run build`
- Start the store with: <br>
  `docker compose up -d`
- Wait until the containers are running. You can check the current state with: <br>
  `docker compose logs --tail 500 -f`
- Access the store in your browser on: <br>
  `localhost:8999`
- Access webcomponent running in separated docker in your browser on: <br>
  `localhost:8998`

### Publish a new version of your webcomponent
- Increase version number WC_VERSION in your .env file
- Then run: `docker compose up wcstore-cli`

### Stop the docker containers
- `docker compose stop`

### Delete your webcomponents from the store
- `[sudo] rm -rf workspace`
- `docker compose rm -f -v postgres`


## Information

### Support

For support, please contact [help@opendatahub.com](mailto:help@opendatahub.com).

### Contributing

If you'd like to contribute, please follow the following instructions:

- Fork the repository.
- Checkout a topic branch from the `main` branch.
- Make sure the tests are passing.
- Create a pull request against the `main` branch.

A more detailed description have a look at our [Getting Started
Guide](https://github.com/noi-techpark/odh-docs/wiki/Contributor-Guidelines:-Getting-started).

### Documentation

More documentation can be found at [https://docs.opendatahub.com](https://docs.opendatahub.com).

### Boilerplate

The project uses this boilerplate: [https://github.com/noi-techpark/webcomp-boilerplate](https://github.com/noi-techpark/webcomp-boilerplate).

### License

The code in this project is licensed under the GNU AFFERO GENERAL PUBLIC LICENSE Version 3 license. See the [LICENSE.md](LICENSE.md) file for more information.

### REUSE

This project is [REUSE](https://reuse.software) compliant, more information about the usage of REUSE in NOI Techpark repositories can be found [here](https://github.com/noi-techpark/odh-docs/wiki/Guidelines-for-developers-and-licenses#guidelines-for-contributors-and-new-developers).

Since the CI for this project checks for REUSE compliance you might find it useful to use a pre-commit hook checking for REUSE compliance locally. The [pre-commit-config](.pre-commit-config.yaml) file in the repository root is already configured to check for REUSE compliance with help of the [pre-commit](https://pre-commit.com) tool.

Install the tool by running:
```bash
pip install pre-commit
```
Then install the pre-commit hook via the config file by running:
```bash
pre-commit install
```

