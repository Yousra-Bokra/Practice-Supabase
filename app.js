import { supabase } from './script.js';




const form = document.getElementById("signupForm")

form.addEventListener("submit", async (e) => {
  e.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const password = document.getElementById("password").value

 
  const { data, error } = await supabase
    .from("User")
    .insert([{ name: name, email: email, password: password }])

  if (error) {
    alert('data mahfuz karne mein gahalte howi:' + error.message)
  } else {
    alert('data kamyab seh mahfuz hogah ya')
    form.reset()
  }
})
