const userData = require('../models/DBStructure');

exports.getData = async (req, res) => {
    try {
        const data = await userData.find();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" })
    }
}

exports.postData = async (req, res) => {
    const { title, amount } = req.body;
    try {
        const newData = new userData({title, amount});
        await newData.save();
        res.status(201).json(newData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" })
    }
}

exports.deleteData = async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await userData.findByIdAndDelete(id);
        if(!deleted){
            return res.status(404).json("Page Not Found");
        }
        res.status(204).json({message: 'Person Deleted Successfully'});
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" })
    }
}

exports.UpdateData = async (req, res) => {
    const id = req.params.id;
    const { title, amount } = req.body;
    try {
        const updated = await userData.findByIdAndUpdate(id, {title, amount}, {new: true});
        if(!updated){
            return res.status(404).json("Page Not Found");
        }
        res.status(204).json("Data Updated Successfully");
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" })
    }
}   