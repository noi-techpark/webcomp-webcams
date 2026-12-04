// SPDX-FileCopyrightText: NOI Techpark <digital@noi.bz.it>
//
// SPDX-License-Identifier: AGPL-3.0-or-later

export const LANGUAGES = ['en', 'de', 'it'];

const texts = {
    en: {
        searchPlaceholder: 'Search a town or area…',
        noName: 'no name',
        provider: 'Provider',
        source: 'Source',
        openWebcam: 'Open webcam',
        legend: 'Sources'
    },
    de: {
        searchPlaceholder: 'Ort oder Gebiet suchen…',
        noName: 'ohne Namen',
        provider: 'Anbieter',
        source: 'Quelle',
        openWebcam: 'Webcam öffnen',
        legend: 'Quellen'
    },
    it: {
        searchPlaceholder: 'Cerca un comune o una zona…',
        noName: 'senza nome',
        provider: 'Fornitore',
        source: 'Fonte',
        openWebcam: 'Apri webcam',
        legend: 'Fonti'
    }
};

export function translate(language, key) {
    return (texts[language] || texts.en)[key] ?? texts.en[key] ?? key;
}
