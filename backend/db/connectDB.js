const mongoose = require("mongoose");
console.log(process.env.DATABASE);
// connect to db
mongoose
  .connect(process.env.DATABASE, {})
  .then(() => console.log("DB Connected..."))
  .catch((err) => console.log(`DB Connection Error : ${err}`));
