// js/dashboard.js

async function loadAgents() {
  // Get current user
  const { data: { user } } = await supabase.auth.getUser();
  
  if(!user) {
    // Redirect to login if not logged in
    window.location.href = "login.html";
    return;
  }

  // Fetch user's agents
  const { data: agents, error } = await supabase
      .from("agents")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

  if(error) {
    console.error("Error fetching agents:", error.message);
    return;
  }

  const listContainer = document.getElementById("agentsList");
  listContainer.innerHTML = "";

  if(agents.length === 0) {
    listContainer.innerHTML = "<p class='text-gray-400'>You have no agents yet. Click 'Create Agent' to get started.</p>";
    return;
  }

  // Display agents
  agents.forEach(agent => {
    const agentCard = document.createElement("div");
    agentCard.className = "bg-gray-800 p-4 rounded shadow flex justify-between items-center";
    agentCard.innerHTML = `
      <div>
        <h3 class="font-semibold">${agent.name}</h3>
        <p class="text-gray-400 text-sm">${agent.role}</p>
      </div>
      <a href="chat.html?agent=${agent.id}" class="bg-green-500 hover:bg-green-600 px-3 py-2 rounded text-sm">Chat</a>
    `;
    listContainer.appendChild(agentCard);
  });
}

// Run on page load
window.onload = loadAgents;