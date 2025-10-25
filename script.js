import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const supabaseURL = 'https://dopvrtxkdmnxiometwkl.supabase.co'
const supabaseKEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvcHZydHhrZG1ueGlvbWV0d2tsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExMTgzNTAsImV4cCI6MjA3NjY5NDM1MH0.PH8YokFbxS9qzz2OysiEfGA1B0BDtjgzMIuIo1RoxoQ'

const supabase = createClient(supabaseURL,supabaseKEY)


export default supabase;