import { simulation, atOnceUsers, global, scenario, getParameter } from "@gatling.io/core";
import { http, status } from "@gatling.io/http";

export default simulation((setUp) => {
  // HTTP Protocol
  const httpProtocol = http
    .baseUrl("https://videogamedb.uk:443/api/v2")
    .acceptHeader("application/json")
    .contentTypeHeader("application/json");

  // Scenario
  const myScenario = scenario("My Scenario").exec(
    http("Get all games").get("/videogame").check(status().is(200))
  );

  // Simulation
  // injectOpen(): Inject 1 user immediately (open model)
  // atOnceUsers: is a Gatling load injection function that tells Gatling to start a specific number of virtual users immediately at the beginning of the test.
  // protocols: Use the defined HTTP settings like base URL and headers
  setUp(myScenario.injectOpen(atOnceUsers(1)).protocols(httpProtocol));
});
