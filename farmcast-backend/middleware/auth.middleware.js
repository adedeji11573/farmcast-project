const jwt = require("jsonwebtoken")

const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers["authorization"].split(" ")[1]
      ? req.headers["authorization"].split(" ")[1]
      : req.headers["authorization"].split(" ")[0];

    const user = await jwt.verify(
      token,
      process.env.JWT_SECRET,
      function (err, decoded) {
        if (err) {
          res.status(401).send({
            message: "User unauthorized",
          });

          return;
        }

        console.log(decoded);

        req.user = decoded.id;

        next();
      },
    );
  } catch (error) {
    console.log(error);
    res.status(401).send({
      message: "User unauthorized",
    });
  }
};

module.exports=verifyToken
