import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import validator from "validator";
import { genToken } from "../Config/token.js";


// signup
export const SignUp = async (req, res) => {
  try {
    let { name, age, gender, email, password } = req.body;

    // ✅ Validation
    if (!name || !age || !gender || !email || !password) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }

    // ✅ Type safety
    age = Number(age);

    // ✅ Clean values
    const firstLetter = name.charAt(0).toLowerCase();
    const genderValue = gender.toLowerCase();
    const lowerName = name.trim().toLowerCase();

    let message = "";
    let bgColor = "#f3f4f6"

    // ✅ Combined logic (fixed order + clean)
    if (lowerName === "keshav" && age < 25 && genderValue === "male") {
      message = "kaisa hai bhai, kaisa chl raha hai tera uske saath (M) 👀 ?";
      bgColor = "#c7e5fa";
    } 
    else if (
      lowerName === "kuhelika" &&
      age <= 22 &&
      genderValue === "female"
    ) {
      message = "kya ghatiya shakal hai tumhari, pata nahi  kya dekh liya chee 🤢🤮";
      bgColor = "#000000";
    } 

    else if (
      lowerName === "riddhi" &&
      age <= 22 &&
      genderValue === "female"
    ) {
      message = "kya guh  shakal hai tumhari, pata nahi  kya dekh liya chee 🤢🤮";
      bgColor = "#000000";
    } 

    else if (
      lowerName === "aaliya" &&
      age < 20 &&
      genderValue === "female"
    ) {
      message = "kaisa chal raha hai UI/UX design?";
      bgColor = "#FCE7F3";
    } 

    else if (
      lowerName === "kanchan" &&
      age < 20 &&
      genderValue === "female"
    ) {
      message = " bhool gai mujhe 😑 ? naraz hai kya mujhse kaccha 🥺 ?";
      bgColor = "#e9463e"

    } 


     else if( lowerName === "himanshi" && age > 20 && genderValue === "female" ){
        message = "kaise ho aap mam, aap bade cute ho 😍"
        bgColor = "#f5cae2";
    }
    
    else if( lowerName === "kahksha" && age > 20 && genderValue === "female" ){
        message = " hello mam kaise ho aap "
        bgColor = "#a447fa";
    }


     else if(lowerName === "gagandeep" && age < 23 && genderValue === "male" ){
        message = "kaise ho bhai, aapka kaisa chl raha hai junior ke saath relation 😜";
        bgColor = "#c7f5d7";
    }

     else if(lowerName === "aman" && age < 23 && genderValue === "male" ){
        message = " kaisa hai bhai , bhabhi kaisi hai ? 😜 ";
        bgColor = "#49fc70";
    }
     else if(lowerName === "krishna" && age < 23 && genderValue === "male" ){
        message = " kaisa hai chhinaar aadmi , bhabhi kaisi hai ? 😜 ";
        bgColor = "#49fc70";
    }

     else if(lowerName === "krish" && age < 23 && genderValue === "male" ){
        message = " kaisa hai bhai ? , tera breakup kyon hua ?";
        bgColor = "#49fc70";
    }

    else if(lowerName === "aayush" && age < 23 && genderValue === "male" ){
        message = " kaisa hai bhai ? koi gf bani 👀";
        bgColor = "#49fc70";
    }

     else if(lowerName === "vanshika chauhan" && age < 23 && genderValue === "female" ){
        message = "  kaisa hai mela babu 😚😚😚😚😚😚😚😚😚 ";
        bgColor = "#dd15ab";
    }

     else if(lowerName === "roshni" && age < 23 && genderValue === "female" ){
        message = " tum acchi ladki ho , jitna abhi tak dekha hai maine , baaki to tumhare dost hi jaante honge ki tum kaisi ho 🙂 ";
        bgColor = "#15dd68";
    }

     else if(lowerName === "muskan" && age < 23 && genderValue === "female" ){
        message = " kaisa chl raha hai tera relation (k) ke saath ? 😜";
        bgColor = "#b82941";
    }

     else if(lowerName === "shaquib" && age < 23 && genderValue === "male" ){
        message = " assalamualaikum bhai , kaise ho ? 😎 ";
        bgColor = "#14b84e";

    }

    else if(lowerName === "shazan" && age < 23 && genderValue === "male" ){
        message = " assalamualaikum bhai , kaise ho ? 😎 bhoomi kaisi hai ? 😜 ";
        bgColor = "#14b84e";
    }

     else if(lowerName === "farhaan" && age < 23 && genderValue === "male" ){
        message = " Fuck you 😒 ";
        bgColor = "#14b84e";
    }


    else if (
      lowerName === "manshika" &&
      age < 25 &&
      genderValue === "female"
    ) {
      message = " kaisi hai chudail , kaisa hai tere shreyaansh ? 😜 ";
      bgColor = "#14adb8";
    } 
   
     else if (
      ["m","t"].includes(firstLetter) &&
      age < 25 &&
      genderValue === "male" || genderValue === "female" 
    ) {
      message = " kaisa chl raha hai tumhara relation ? 😜";
      bgColor = "#d621be";
    }

     else if (
      ["s","r","l","d","h","b","j","g"].includes(firstLetter) &&
      age < 60 &&
      genderValue === "male" || genderValue === "female" 
    ) {
      message = " sathiya gaye ho aap  😜";
      bgColor = "#000000";
    }
    
    else if(lowerName === "arsalan" && age < 35 && genderValue === "male" ){
        message = " hello sir , kaise ho  aap ? "
        bgColor = "#872fda";

    }

    else if(lowerName === "anas" && age < 40 && genderValue === "male" ){
        message = " hello sir , kaise ho  aap ? "
        bgColor = "#872fda";
    }


    else if(lowerName === "anus" && age < 40 && genderValue === "male" ){
        message = " hello sir , kaise ho  aap ? "
        bgColor = "#872fda";
    }

    else if(lowerName === "ankit" && age < 40 && genderValue === "male" ){
        message = " hello sir , kaise ho  aap ? , shazan se aap  door raha karo , wo aapka BP badha dega 😜 "
        bgColor = "#db1499";
    }

     else if(lowerName === "daksh" && age < 23 && genderValue === "male" ){
        message = " Our theory waale , kaisa hai ?"
        bgColor = "#d8db14";
    }

    else {
      message = `Visit akrne ke liye shukriya iske alawa kuch nahi wapas chle jao, jaane se pehle feedback dete jaana 👀 ${name}!`;
    }

    // ✅ Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // ✅ Email validation
    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid email" });
    }

    // ✅ Password validation
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    // ✅ Hash password
    const hashPass = await bcrypt.hash(password, 10);

    // ✅ Save user
    const user = new User({
      name,
      age,
      gender,
      email,
      password: hashPass,
    });

    await user.save();
    let token = await genToken(user._id);
    res.cookie("token" , token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge : 7 * 24 * 60 * 60 * 1000
    });

    // ✅ FINAL RESPONSE (MOST IMPORTANT 🔥)
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      message2: message,
      bgColor: bgColor,
      user: {
        name: user.name,
        email: user.email,
      },
      token
    });

    

    

  } catch (error) {
    console.log("SignUp Error")
    res.status(500).json({ message:`SignUp Error:  ${error.message}`});
  }
};


// login 

export const Login = async (req, res) =>{
  try {
    let {email , password} = req.body
    
    let user = await User.findOne({email})

    if(!user){
        return res.status(400).json({message: "User not found"})
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch){
        return res.status(400).json({message: "Invalid credentials"})
    }

     let token = await genToken(user._id);
    res.cookie("token" , token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge : 7 * 24 * 60 * 60 * 1000
    });

    res.status(201).json({
      success: true,
      message: "User login successfully",
      user: {
        name: user.name,
        email: user.email,
      },
      token
    });

  } catch (error) {
    console.log("Login error")
    res.status(500).json({ message:`Login Error:  ${error.message}`});
  }
}


// logout

export const Logout = async (req,res) =>{
  try {
    res.clearCookie("token")
    return res.status(200).json({message: "User logged out successfully", success: true})
  } catch (error) {
    return res.status(500).json({ message:`Logout Error:  ${error.message}`});
  }
}



