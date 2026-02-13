// js/agent.js

async function createAgent() {
  const name = document.getElementById("name").value.trim();
  const role = document.getElementById("role").value.trim();
  const personality = document.getElementById("personality").value.trim();
  const rules = document.getElementById("rules").value.trim();

  if(!name || !role) {
    alert("Please enter at least a name and role for your agent.");
    return;
  }

  // Get current user
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) {
    window.location.href = "login.html";
    return;
  }

  // Insert agent into Supabase
  const { data, error } = await supabase.from("agents").insert([{
    user_id: user.id,
    name,
    role,
    personality,
    rules
  }]);

  if(error) {
    console.error("Error creating agent:", error.message);
    alert("Failed to create agent.");
  } else {
    alert("Agent created successfully!");
    window.location.href = "dashboard.html";
  }
}