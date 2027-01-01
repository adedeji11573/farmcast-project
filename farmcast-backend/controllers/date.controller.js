const SavedDateModel = require("../models/savedDate.model");
const UserModel = require("../models/user.model");

const getDates = async (req, res) => {
  try {
    const dates = await SavedDateModel.find({ user: req.user }).sort({
      date: 1,
    });

    res.status(200).send({
      message: "saved dates fetched successfully",
      data: dates,
    });
  } catch (error) {
    console.log(error);

    res.status(400).send({
      message: "Saved dates cannot be fetched at this time",
    });
  }
};

const saveDate = async (req, res) => {
  const { date, note, weather } = req.body;
  try {
    const user = await UserModel.findById(req.user);

    const savedDate = await SavedDateModel.create({
      user: req.user,
      date,
      note,
      weather,
      location: user.location ? user.location.name : "",
    });

    res.status(201).send({
      message: "date saved to your calendar",
      data: savedDate,
    });
  } catch (error) {
    console.log(error);

    if (error.code === 11000) {
      res.status(409).send({
        message: "You already saved this date",
      });
    } else {
      res.status(400).send({
        message: "Date cannot be saved at this time",
      });
    }
  }
};

const updateNote = async (req, res) => {
  const { id } = req.params;
  const { note } = req.body;
  try {
    const savedDate = await SavedDateModel.findOneAndUpdate(
      { _id: id, user: req.user },
      { note },
      { new: true },
    );

    if (!savedDate) {
      res.status(404).send({
        message: "Saved date not found",
      });

      return;
    }

    res.status(200).send({
      message: "note updated",
      data: savedDate,
    });
  } catch (error) {
    console.log(error);

    if (error.name === "CastError") {
      res.status(400).send({
        message: "Invalid date id",
      });
    } else {
      res.status(400).send({
        message: "Note cannot be updated at this time",
      });
    }
  }
};

const deleteDate = async (req, res) => {
  const { id } = req.params;
  try {
    const savedDate = await SavedDateModel.findOneAndDelete({
      _id: id,
      user: req.user,
    });

    if (!savedDate) {
      res.status(404).send({
        message: "Saved date not found",
      });

      return;
    }

    res.status(200).send({
      message: "saved date deleted",
      data: savedDate,
    });
  } catch (error) {
    console.log(error);

    if (error.name === "CastError") {
      res.status(400).send({
        message: "Invalid date id",
      });
    } else {
      res.status(400).send({
        message: "Saved date cannot be deleted at this time",
      });
    }
  }
};

module.exports = {
  getDates,
  saveDate,
  updateNote,
  deleteDate,
};
