import { request } from "express";
import { Contact } from "../Models/Contact.js";

//Get All Contact

export const getAllContact = async (req, res) => {
  const userContact = await Contact.find();
  if (!userContact)
    return res.json({ message: "No Contact exist", success: false });

  res.json({ message: "All Contact Fetched", userContact });
};

//Create New Contact

export const newContact = async (req, res) => {
  const { name, email, phone, type } = req.body;
  if ((name == "" || email == "" || phone == "", type == ""))
    return res.json({ message: "All feilds are required", success: false });

  let saveContact = await Contact.create({
    name,
    email,
    phone,
    type,
    user:req.user,
  });
  res.json({
    message: "contact saved successfully...!",
    saveContact,
    success: true,
  });
};

//Update contact by id

export const updateContactById = async(req,res)=>{
    const id =req.params.id;
    const {name, email, phone, type} =req.body;

    let updatedContact = await Contact.findByIdAndUpdate(id,{
        name,
        email,
        phone,
        type,
    },{new:true});
    if(!updatedContact) return res.json({message:"No Contact exist ",success:false});

    res.json({message:"Contact Updated successfully ....!",success:true})
}

//Delete Contact by id

export const deleteContactById = async (req,res)=>{
    const id = req.params.id;

    let deletedContact = await Contact.findByIdAndDelete(id);

    if(!deletedContact) return res.json({message:"No Contact Exist",success:false});

    res.json({message:"Contact Deleted Successfully.....!!",success:true})
}

//Get Contact by ID

export const getContactById = async (req, res) => {
  const id = req.params.id;
  const userContact = await Contact.findById(id);
  if (!userContact)
    return res.json({ message: "No Contact find", success: false });

  res.json({ message: "Contact Fetched ", userContact, success: true });
};

// Get Contact By userID

export const getContactByUserId = async (req,res)=>{
    const id = req.params.id;

    const userContact = await Contact.find({user:id});
    if(!userContact) return res.json({message:"No Contact Found ", success:false});

    res.json({message:"User Specific Contact fetched ",userContact, success:true})
}
