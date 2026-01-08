const figlet = require("figlet");
const colors = require("colors");

figlet("Hello world!!", function (err, data) {
  if (err) {
    console.log("Something went wrong...");
    console.dir(data);
    return;
  }
  console.log(data.green);
});
