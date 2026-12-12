const User = require('../models/user')
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

const createToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

//create user(register)
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, gender } = req.body;
    //check user if exist
    const checkUser = await User.findOne({ email });
    if (checkUser) {
      return res.status(400).json({
        message: "User allready exists with this email",
      });
    }

    const newUser = await User.create({
      name,
      email,
      password,
      gender,
      role: "user",
    });
    const token = createToken(newUser);

    res.status(201).json({
      message: "User Created Successfully",
      data: {
        token,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create user",
      error: error.message,
    });
  }
};

//get all user(admin side)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({
      message: "Users Fetch Successfully",
      data: users,
    });
  } catch (error) {
    console.log("GET ALL USERS ERROR:", error);

    res.status(500).json({
      message: "Users Fetch Failed",
      error: error.message,
    });
  }
};

//get userbyid(user side)
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    res.status(200).json({
      message: "User Fetch Successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "User Fetch Failed",
      error: error.message,
    });
  }
};

//user updatebyid (user side)
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, gender } = req.body;
    const user = await User.findByIdAndUpdate(
      id,
      { name, email, gender },
      { returnDocument: "after" },
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    res.status(200).json({ message: "User Updated Successfully", data: user });

  } catch (error) {
    res.status(500).json({
      message: "Failed to user update",
      error: error.message,
    });
  }
};

// Delete user (Admin only)
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    res.status(200).json({ message: "User Deleted Successfully", data: user });
  } catch (err) {
    res.status(500).json({ message: "User Delete Failed", error: err.message });
  }
};

// login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = createToken(user);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        token,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};


// admin seed  ( psostmen thi create thase )
// exports.adminSeed = async (req, res) => {
//   try {
//     const admin = await User.findOne({ role: "admin" });
//     if (admin) {
//       return res.status(200).json({
//         message: "Admin already exists",
//         data: { email: admin.email, role: admin.role },
//       });
//     }

//     const newAdmin = await User.create({
//       name: "Admin",
//       email: "admin@gmail.com",
//       password: "Admin@123",
//       role: "admin",
//     });

//     res.status(201).json({
//       message: "Admin Created Successfully",
//       data: { email: newAdmin.email, role: newAdmin.role },
//     });
//   } catch (err) {
//     res.status(500).json({
//       message: "Admin Creation Failed",
//       error: err.message,
//     });
//   }
// };


// direct server ni sathe create thase

exports.createAdminIfNotExists = async () => {
  try {
    const admin = await User.findOne({ role: "admin" });

    if (!admin) {
      await User.create({
        name: "Admin",
        email: "admin@gmail.com",
        password: "admin@456",
        gender: "male",
        role: "admin",
      });

      console.log(":white_check_mark: Admin Created Successfully");
    } else {
      console.log(":white_check_mark: Admin Already Exists");
    }
  } catch (err) {
    console.log(":x: Admin Creation Failed:", err.message);
  }
};

exports.searchUsers = async (req, res) => {
try {
    
    const {search, name, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
      ];
    }
    
    if (name) {
      filter.name = name;
    }
    
    const user = await User.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

res.status(200).json(user);
console.log(req.query);


} catch (error) {
    res.status(500).json({message:"get error", error:error.message})
}   
}

exports.forgotPassword = async (req, res) => {
  try {
    const {email} = req.body;

    const user= await User.findOne({email})

    if(!user){
      return res.status(404).json({
      message:"User not found"
})
}
    const resetToken = jwt.sign({ id: user._id } , process.env.JWT_SECRET,
      { expiresIn: "10m" }
);

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

    await user.save();

    //reset url
    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;

    const message = `
      Click the link below to reset your password:
      ${resetUrl} 
      This link will expire in 10 minutes.
      `;

      //email send
      await sendEmail({
            email: user.email,
            subject: "Password Reset",
            message,
        });

        res.status(200).json({
            success: true,
            message: "Password reset link sent successfully"
        });

  } catch (error) {
    console.log(error);
    res.status(500).json({
            success: false,
            message: error.message
            
        });
  }
}

exports.resetPassword = async (req, res) => {

    try {
        // URL se token lena
        const { token } = req.params;

        //Password lena
        const { password } = req.body;

        // Token check
        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid or Expired Token"
            });
        }

        // Update password
        user.password = password;

        // Token remove
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        // Save
        await user.save();

        // Response
        res.status(200).json({
            success: true,
            message: "Password Reset Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};