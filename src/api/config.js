// SPDX-FileCopyrightText: NOI Techpark <digital@noi.bz.it>
//
// SPDX-License-Identifier: AGPL-3.0-or-later

// Webcam sources with their pin color, the order is also the order of the map legend
export const SOURCES = [
	{ key: 'idm', label: 'IDM', color: '#2f6fb3' },
	{ key: 'lts', label: 'LTS', color: '#97be0e' },
	{ key: 'dss', label: 'DSS', color: '#e67e22' },
	{ key: 'panomax', label: 'Panomax', color: '#7b3fa0' },
	{ key: 'panocloud', label: 'Panocloud', color: '#1497a8' },
	{ key: 'feratel', label: 'Feratel', color: '#c0392b' },
	{ key: 'a22', label: 'A22', color: '#5b6573' }
];

export default {
	API_BASE_URL: process.env.TOURISM_BASE_PATH,
	ORIGIN: 'webcomp-webcams'
};
