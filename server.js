const { createHash } = require("crypto");
const path = require("path");
const fs = require("fs");
const Handlebars = require("handlebars");

const { delay } = require("./utils");

/** start: configure fastify **/
const fastify = require("fastify")({
  logger: false,
});

fastify.register(require("@fastify/static"), {
  root: path.join(__dirname, "public"),
});

fastify.register(require("@fastify/view"), {
  engine: {
    handlebars: Handlebars,
  },
});
/** end: configure fastly **/

fastify.get("/", function (request, reply) {
  let params = {};

  if (!request.query.noPrerender) {
    params.specRules = `<script type="speculationrules">
      {
        "prerender": [
          {
            "source": "document",
            "where": {
              "and": [
                { "href_matches": "/*" }
              ]
            },
            "eagerness": "moderate"
          }
        ]
      }
  </script>`;
  }

  reply.view("/src/pages/index.hbs", params);
  reply.header("cross-origin-opener-policy", "same-origin");
  return reply;
});

fastify.get("/detail2.html", function (request, reply) {
  let params = {};

  reply.view("/src/pages/detail2.hbs", params);
  reply.header("cross-origin-opener-policy", "same-origin");
  return reply;
});

fastify.get("/detail.html", function (request, reply) {
  let params = {};

  reply.view("/src/pages/detail.hbs", params);
  reply.header("cross-origin-opener-policy", "same-origin");
  return reply;
});

// start the fastify server
fastify.listen(
  { port: process.env.PORT, host: "0.0.0.0" },
  function (err, address) {
    if (err) {
      fastify.log.error(err);
      process.exit(1);
    }
    console.log(`Your app is listening on ${address}`);
    fastify.log.info(`server listening on ${address}`);
  }
);
