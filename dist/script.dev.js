"use strict";

function getWeather() {
  var city, apiKey, url, response, data;
  return regeneratorRuntime.async(function getWeather$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          city = document.getElementById("city").value;
          apiKey = "36b83ddf42b129146b5c15171b7c7925";
          url = "https://api.openweathermap.org/data/2.5/weather?q=".concat(city, "&appid=").concat(apiKey, "&units=metric");
          result.innerHTML = "LOADING . ..";
          _context.prev = 4;
          _context.next = 7;
          return regeneratorRuntime.awrap(fetch(url));

        case 7:
          response = _context.sent;
          _context.next = 10;
          return regeneratorRuntime.awrap(response.json());

        case 10:
          data = _context.sent;

          if (!(data.cod === "404")) {
            _context.next = 14;
            break;
          }

          result.innerHTML = "City not found";
          return _context.abrupt("return");

        case 14:
          result.innerHTML = "Temperature in ".concat(city, ": ").concat(data.main.temp, "\xB0C \n  Weather: ").concat(data.weather[0].main, "\n  ");
          _context.next = 20;
          break;

        case 17:
          _context.prev = 17;
          _context.t0 = _context["catch"](4);
          result.innerHTML = "Somrthing went wrong . Try again.";

        case 20:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[4, 17]]);
}
//# sourceMappingURL=script.dev.js.map
