const UserModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const {
  welcomeTemplate,
  welcomeText,
  loginTemplate,
  loginText,
  logoAttachment,
} = require("../utils/mail.template");
const dotenv = require("dotenv");
dotenv.config();

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.APP_EMAIL,
    pass: process.env.APP_PASSWORD,
  },
});

const registerUser = async (req, res) => {
  const { firstname, lastname, email, password } = req.body;

  try {
    const saltRound = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, saltRound);
    const user = await UserModel.create({
      firstname,
      lastname,
      email,
      password: hashedPassword,
    });

    const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "5h",
    });

    let mailOptions = {
      from: `"FarmCast" <${process.env.APP_EMAIL}>`,
      to: user.email,
      subject: `Welcome to FarmCast, ${firstname} - your account is ready`,
      text: welcomeText(firstname),
      html: welcomeTemplate(firstname),
      attachments: [logoAttachment],
    };

    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
      } else {
        console.log("Email sent: " + info.response);
      }
    });
    res.status(201).send({
      message: "user registered successfully",
      data: {
        firstname,
        lastname,
        email: user.email,
        token,
      },
    });
  } catch (error) {
    console.log(error);

    if (error.code === 11000) {
      res.status(409).send({
        message: "User already registered",
      });
    } else {
      res.status(400).send({
        message: "cannot create user at this time",
      });
    }
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await UserModel.findOne({
      email: email.toLowerCase(),
      deleted: false,
    }).select("+password");
    console.log(user);
    if (!user) {
      res.status(400).send({
        message: "Account does not exist",
      });

      return;
    }
    console.log(req.body);

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      res.status(400).send({
        message: "Invalid credentials",
      });

      return;
    }
    const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "5h",
    });

    let mailOptions = {
      from: `"FarmCast" <${process.env.APP_EMAIL}>`,
      to: user.email,
      subject: `New sign-in to your FarmCast account`,
      text: loginText(user.firstname),
      html: loginTemplate(user.firstname),
      attachments: [logoAttachment],
    };

    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
      } else {
        console.log("Login email sent: " + info.response);
      }
    });

    res.status(200).send({
      message: "User log in successful",
      data: {
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        token,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(400).send({
      message: "User cannot login at this time",
    });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await UserModel.findOne({ _id: req.user, deleted: false });

    if (!user) {
      res.status(401).send({
        message: "User unauthorized",
      });

      return;
    }

    res.status(200).send({
      message: "profile fetched successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);

    res.status(400).send({
      message: "Profile cannot be fetched at this time",
    });
  }
};

const updateProfile = async (req, res) => {
  const { farmname, location } = req.body;
  try {
    const user = await UserModel.findOneAndUpdate(
      { _id: req.user, deleted: false },
      { farmname, location },
      { new: true },
    );

    if (!user) {
      res.status(401).send({
        message: "User unauthorized",
      });

      return;
    }

    res.status(200).send({
      message: "farm details updated",
      data: user,
    });
  } catch (error) {
    console.log(error);

    res.status(400).send({
      message: "Profile cannot be updated at this time",
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
};
