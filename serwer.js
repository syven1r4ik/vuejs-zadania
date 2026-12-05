const express = require("express");
const app = express();
const PORT = 3000;
const path = require("path");
const fs = require("fs");

app.use(express.json());

const shopData = {
	products: [
		{ name: "Myszka", checked: "nie" },
		{ name: "Laptop", checked: "tak" },
		{ name: "Komputer", checked: "tak" },
		{ name: "Monitor", checked: "tak" },
		{ name: "Głośniki", checked: "nie" },
		{ name: "Laptop", checked: "nie" },
	],
	deliveryOptions: [
		{ option: "Kurier DPD", icon: "dpd.png" },
		{ option: "InPOST", icon: "inpost.png" },
		{ option: "Paczkomaty", icon: "store.png" },
		{ option: "Poczta Polska", icon: "pocztex.png" },
		{ option: "Osobiście", icon: "store.png" },
	],
	paymentOptions: [
		{ option: "blik", icon: "blik.png" },
		{ option: "paypal", icon: "paypal.png" },
		{ option: "google pay", icon: "google pay.png" },
		{ option: "płatność kartą", icon: "visa.png" },
		{ option: "szybki przelew", icon: "p24.png" },
	],
};

const energyData = {
	stationName: "Alpha-9",
	sections: [
		{
			sectionTitle: "Zarządzanie energią",
			subsections: [
				{
					subTitle: "Generatory główne",
					items: [
						{
							id: "g1",
							name: "Moduł zasilania awaryjnego",
							checked: "nie",
							price: 450,
							currency: "PLN",
						},
						{
							id: "g2",
							name: "Turbina S-100",
							checked: "nie",
							price: 850,
							currency: "GBP",
						},
					],
				},
				{
					subTitle: "Przetworniki i stabilizatory",
					items: [
						{
							id: "s1",
							name: "Stabilizator pola kwantowego",
							checked: "nie",
							price: 200,
							currency: "USD",
						},
					],
				},
			],
		},
		{
			sectionTitle: "Jednostki obliczeniowe i łączność",
			subsections: [
				{
					subTitle: "Procesory centralne",
					items: [
						{
							id: "c1",
							name: "Jednostka obliczeniowa CPU",
							checked: "nie",
							price: 500,
							currency: "GBP",
						},
						{
							id: "c2",
							name: "Procesor kryptograficzny",
							checked: "nie",
							price: 350,
							currency: "PLN",
						},
					],
				},
				{
					subTitle: "Moduły transmisji",
					items: [
						{
							id: "t1",
							name: "Optyczny moduł łączności",
							checked: "nie",
							price: 300,
							currency: "USD",
						},
					],
				},
			],
		},
	],
	transferOptions: [
		{ option: "Bezpieczne połączenie szyfrowane (VPN)" },
		{ option: "Bezpośrednia synchronizacja z serwerem" },
		{ option: "Transmisja P2P (Peer-to-Peer)" },
		{ option: "Lokalna kopia zapasowa (Offline Backup)" },
	],
};

app.get("/", function (req, res) {
	res.sendFile(path.join(__dirname, "static", "index.html"));
});

app.post("/test", function (req, res) {
	const foldernames = fs.readdirSync(__dirname + "/static/cwiczenia");
	let currentFolder = req.body.folder || foldernames[0];
	let filenames = fs.readdirSync(
		__dirname + `/static/cwiczenia/${currentFolder}`,
	);
	if (req.body.nazwa) {
		filenames = filenames.filter((f) => f.includes(req.body.nazwa));
	}
	res.send(
		JSON.stringify(
			{
				filenames: filenames,
				foldernames: foldernames,
				selectedFolder: currentFolder,
			},
			null,
			5,
		),
	);
});

app.get("/sklep", (req, res) => {
	res.json(shopData);
});

app.get("/energy", (req, res) => {
	res.json(energyData);
});

app.post("/placeOrder", (req, res)=>{
	const data = req.body
	const response = {status: 'ZATWIERDZONO', timestamp: new Date().toISOString(), selectedTransfer: data.delivery, selectedItems: data.selectedItems}
	res.json(response)
})

app.use(express.static("static"));
app.use(express.static("static/cwiczenia"));

app.listen(PORT, function () {
	console.log("start serwera na porcie " + PORT);
});
