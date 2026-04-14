const earningsSchema=require("../models/CoachEacringModel")

const getAllEarnings = async (req, res) => {
  try {
    const earnings = await earningsSchema.find().populate("coachId").populate("sessionId"); 
    res.status(200).json({
        message:"get all earning",
        data: earnings
    });
  } catch (error) {
    res.status(500).json({ 
        message: "Error fetching earnings", 
        err:error 
    });
  }
};
const addEarning = async (req, res) => {
  try {
    const newEarning = await earningsSchema.create(req.body);
    res.status(201).json({
         message: "Earning added",
          data: newEarning });
  } catch (error) {
    res.status(500).json({ message: "Error adding earning", 
        err:error 
    });
  }
};
const deleteEarning = async (req, res) => {
  try {
   
    await earningsSchema.findByIdAndDelete(req.params.id);
    res.status(200).json({
      message: "Earning deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting earning",
      err: error
    });
  }
};

const updateEarning = async (req, res) => {
    try {
        const updateEarningObj = await earningsSchema.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.status(200).json({
            message: "Earning updated successfully",
            data: updateEarningObj
        });
    } catch (error) {
        res.status(500).json({
            message: "Error updating earning",
            err: error
        });
    }
};

module.exports = { getAllEarnings, addEarning, deleteEarning, updateEarning };
