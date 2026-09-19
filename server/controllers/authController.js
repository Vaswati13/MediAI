const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const supabase = require("../config/supabase");
const supabaseAdmin = require("../config/supabaseAdmin");

// =========================
// PATIENT / NORMAL SIGNUP
// =========================
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check existing user
    const { data: existingUser } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .maybeSingle();

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const { data, error } = await supabase
      .from("users")
      .insert([
        {
          name,
          email,
          password: hashedPassword,
          role: "patient",
          verification_status: "approved",
        },
      ])
      .select()
      .single();

    if (error) throw error;

    // Generate JWT
    const token = jwt.sign(
      { id: data.id },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.json({
      success: true,
      token,
      user: data,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


// =========================
// LOGIN
// =========================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data: user } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .maybeSingle();

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    // Doctor verification check
    if (
      user.role === "doctor" &&
      user.verification_status !== "approved"
    ) {
      return res.status(403).json({
        success: false,
        message:
          user.verification_status === "pending"
            ? "Your doctor account is pending verification."
            : "Your doctor account has been rejected.",
        verification_status: user.verification_status,
      });
    }

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.json({
      success: true,
      token,
      user,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


// =========================
// DOCTOR SIGNUP
// =========================
exports.doctorSignup = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      registration_number,
      qualification,
      specialization,
    } = req.body;

    // Check email
    const { data: existingUser } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Check certificates
    const qualificationFile =
      req.files?.qualification_certificate?.[0];

    const registrationFile =
      req.files?.registration_certificate?.[0];

    if (!qualificationFile || !registrationFile) {
      return res.status(400).json({
        success: false,
        message:
          "Both qualification certificate and registration certificate are required.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const { data: user, error: userError } = await supabase
      .from("users")
      .insert([
        {
          name,
          email,
          password: hashedPassword,
          role: "doctor",
          verification_status: "pending",
        },
      ])
      .select()
      .single();

    if (userError) throw userError;

    // File paths
    const qualificationPath =
      `${user.id}/qualification/${Date.now()}-${qualificationFile.originalname}`;

    const registrationPath =
      `${user.id}/registration/${Date.now()}-${registrationFile.originalname}`;

    // Upload qualification certificate
    const { error: qualificationUploadError } =
      await supabaseAdmin.storage
        .from("doctor-documents")
        .upload(
          qualificationPath,
          qualificationFile.buffer,
          {
            contentType: qualificationFile.mimetype,
            upsert: false,
          }
        );

    if (qualificationUploadError) {
      throw qualificationUploadError;
    }

    // Upload registration certificate
    const { error: registrationUploadError } =
      await supabaseAdmin.storage
        .from("doctor-documents")
        .upload(
          registrationPath,
          registrationFile.buffer,
          {
            contentType: registrationFile.mimetype,
            upsert: false,
          }
        );

    if (registrationUploadError) {
      throw registrationUploadError;
    }

    // Create doctor profile
    const {
      data: doctorProfile,
      error: profileError,
    } = await supabase
      .from("doctor_profiles")
      .insert([
        {
          user_id: user.id,
          registration_number,
          qualification,
          specialization,
          qualification_certificate_url:
            qualificationPath,
          registration_certificate_url:
            registrationPath,
          verification_status: "pending",
        },
      ])
      .select()
      .single();

    if (profileError) {
      throw profileError;
    }

    res.status(201).json({
      success: true,
      message:
        "Doctor registration submitted. Your account is pending verification.",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        verification_status: user.verification_status,
      },
      doctorProfile,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};