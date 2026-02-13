// js/auth.js

// Supabase client is already in config.js as `supabase`

// Login with email/password
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  });

  if(error) alert(error.message);
  else window.location.href = "dashboard.html";
}

// Sign up with email/password
async function signUp() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const phone = document.getElementById("phone").value;

  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
    options: {
      data: { full_name: name, phone: phone }
    }
  });

  if(error) alert(error.message);
  else alert("Check your email to confirm your account!");
}

// Login / Signup with Google
async function loginWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google"
  });

  if(error) alert(error.message);
  // Redirect is handled automatically by Supabase
}

// Sign out
async function signOut() {
  await supabase.auth.signOut();
  window.location.href = "index.html";
}