# Node.js Backend Examples

This repository contains small examples of Node.js core modules, HTTP servers,
and GraphQL.

## Requirements

- Node.js 18 or later
- npm

Install dependencies with:

```sh
npm install
```

## Main API server

Start the JSON API server with:

```sh
npm start
```

It listens on port `3000` by default. Set `PORT` to use another port. For
example, in PowerShell:

```powershell
$env:PORT = "3002"
npm start
```

The `GET /` route returns the laptop JSON object. Unknown paths return `404`,
and methods other than `GET` return `405`.

Run the automated HTTP tests with:

```sh
npm test
```

## Examples

These scripts are standalone learning examples. Run them individually; some
listen on the same port.

| File | Topic | Port |
| --- | --- | --- |
| `Asyncronous.js` | Asynchronous execution with `setTimeout` | — |
| `EventEmitter.js` | Node.js events and listeners | — |
| `FS.js` | Basic HTTP server | 3001 |
| `GetMethod.js` | GET-only JSON HTTP endpoint | 3000 |
| `GraphQL/Graphql_server.js` | GraphQL user query | 4000 |
| `GraphQL/Graphql_User.js` | GraphQL user query | 4000 |
| `http.js` | Basic GET HTTP server | 8000 |
| `math.js` | Arithmetic and event-loop examples | — |
| `Promise.js` | Promise rejection handling | — |
| `Server.js` | HTTP routes for home and about pages | 8000 |
| `Syncronous.js` | Synchronous execution | — |
| `index.js` | Operating system information | — |

For example, start a GraphQL server with `node GraphQL/Graphql_server.js` and
open `http://localhost:4000/graphql`. Run only one server using a given port
at a time.
