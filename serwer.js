const express = require("express");
const app = express();
const PORT = 3000;
const path = require("path");
const fs = require("fs");

app.use(express.json());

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
		filenames = filenames.filter(f => f.includes(req.body.nazwa))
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

app.use(express.static("static"));
app.use(express.static("static/cwiczenia"));

app.listen(PORT, function () {
	console.log("start serwera na porcie " + PORT);
});
