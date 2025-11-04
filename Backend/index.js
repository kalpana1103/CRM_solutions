const express=require("express")
const app=express();
const mongoose=require("mongoose")
const Users=require("./models/usermodel.js")
const cors=require("cors");
app.use(cors())
app.use(express.json())


// connet mongoDB
main().catch(err => console.log(err));
async function main() {
    await mongoose.connect("mongodb+srv://CRMSolution:CRMSolution@cluster0.as4bde0.mongodb.net/?appName=Cluster0")
    console.log(" Conneted Mongodb Atlas")
}

app.post("/api/users/register",async(req,res)=>{
   try {
   const newuser= await new Users(req.body).save()
    res.status(200).json(newuser)
   } catch (error) {
 console.log(error)
   } 
})


app.get("/",async(req,res)=>{
    try{ let allusers = await Users.find()
   res.json(allusers)
}
catch(error){
    console.log(error)
} 
})

//  GET one user by _id
app.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid user ID format' });
    }

    const user = await Users.findById(id).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Server error' });
  }
});
// PATCH (update) user by _id
app.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid user ID format' });
    }

    const updatedUser = await Users.findByIdAndUpdate(
      id,
      req.body,                     // fields to update
      { new: true, runValidators: true, select: '-password' } // return updated doc
    );

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(updatedUser);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Server error' });
  }
});


//  DELETE user by _id
app.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid user ID format' });
    }

    const deletedUser = await Users.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Server error' });
  }
});



app.listen(8888,()=>{
    console.log("server running at localhost:2025")
})