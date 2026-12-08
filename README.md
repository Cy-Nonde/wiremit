# wiremit

Transaction Processing System

```

\# Download Repository:

@: `https:github.com/Cy-Nonde/GGS-Tracker`



\# Install dependencies:

//extract the zip file and open the Repository

//open a terminal or command line

//install node {Linux: `apt install nodejs npm` || `apk add nodejs npm`}

//run the command below

npm ci



\# Start the server

//within the same terminal/command line, run the command below

npm start



```

\---



Server runs at `http://localhost:8080`



\---



Open the homepage:

&#x20;   

&#x09;`http://localhost:8080/index.html`



&#x20;    //The public folder is being served so,

&#x09;`http://localhost:8080`

&#x09;	\_\_as well//



\---



API Endpoints:



&#x09;POST `/api/druguse`



&#x09;	success: true

&#x09;	id: this.lastId



&#x09;	---------------



&#x09;	success: false

&#x09;	error: err.message



&#x09;GET `/api/druguse`



&#x09;	id:

&#x09;	drug\_name:

&#x20;       status:

&#x09;	comments:

&#x09;	created\_at:



&#x09;GET `/api/checklist`



&#x09;	eligible: false

&#x09;	daysRemaining: 30

&#x09;	message: No drug use records found



&#x09;	-------------------------------



&#x09;	eligible: true

&#x09;	`currentMonth`

&#x09;	records: rows



\---



Tag link: https://github.com/Cy-Nonde/GGS-Tracker/releases/tag/v1.0.2

Commit SHA: cd5ec9c4f391812658a8d4bf882d95c72a491991



